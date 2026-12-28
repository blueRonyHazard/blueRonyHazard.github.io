#!/usr/bin/env python3
"""Fetch tech headlines from Hacker News and RSS/Atom feeds into data/news.json.

Runs on a schedule in GitHub Actions (.github/workflows/news.yml).
Standard library only. Stores headlines and links, never article text.
A source that fails is skipped; its previous items are kept so the page
never goes blank because one feed is down.
"""

from __future__ import annotations

import json
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html import unescape
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "news.json"
PER_SOURCE = 12
UA = "blueronyhazard.github.io news fetcher (+https://blueronyhazard.github.io)"

HN_URL = "https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=30"

# (source name, category, feed url)
FEEDS = [
    ("AWS", "engineering", "https://aws.amazon.com/blogs/aws/feed/"),
    ("Netflix", "engineering", "https://netflixtechblog.com/feed"),
    ("Cloudflare", "engineering", "https://blog.cloudflare.com/rss/"),
    ("Meta", "engineering", "https://engineering.fb.com/feed/"),
    ("GitHub", "engineering", "https://github.blog/engineering/feed/"),
    ("Stripe", "engineering", "https://stripe.com/blog/feed.rss"),
    ("The Verge", "press", "https://www.theverge.com/rss/index.xml"),
    ("Ars Technica", "press", "https://feeds.arstechnica.com/arstechnica/technology-lab"),
    ("TechCrunch", "press", "https://techcrunch.com/feed/"),
]

ATOM = "{http://www.w3.org/2005/Atom}"


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read()


def iso(dt: datetime | None) -> str | None:
    if dt is None:
        return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def parse_date(text: str | None) -> str | None:
    if not text:
        return None
    text = text.strip()
    try:
        return iso(parsedate_to_datetime(text))  # RSS: RFC 822
    except (TypeError, ValueError):
        pass
    try:
        return iso(datetime.fromisoformat(text.replace("Z", "+00:00")))  # Atom: RFC 3339
    except ValueError:
        return None


def clean(text: str | None) -> str:
    return " ".join(unescape(text or "").split())


def parse_feed(xml: bytes, source: str, category: str) -> list[dict]:
    root = ET.fromstring(xml)
    items = []
    if root.tag == f"{ATOM}feed":
        for e in root.findall(f"{ATOM}entry"):
            link = ""
            for l in e.findall(f"{ATOM}link"):
                if l.get("rel", "alternate") == "alternate":
                    link = l.get("href", "")
                    break
            items.append({
                "title": clean(e.findtext(f"{ATOM}title")),
                "url": link,
                "published": parse_date(e.findtext(f"{ATOM}published") or e.findtext(f"{ATOM}updated")),
            })
    else:
        for it in root.iter("item"):
            items.append({
                "title": clean(it.findtext("title")),
                "url": (it.findtext("link") or "").strip(),
                "published": parse_date(it.findtext("pubDate") or it.findtext("{http://purl.org/dc/elements/1.1/}date")),
            })
    out = []
    for it in items:
        if it["title"] and it["url"].startswith(("https://", "http://")):
            out.append({**it, "source": source, "category": category})
    out.sort(key=lambda i: i["published"] or "", reverse=True)
    return out[:PER_SOURCE]


def parse_hn(raw: bytes) -> list[dict]:
    out = []
    for h in json.loads(raw).get("hits", []):
        discuss = f"https://news.ycombinator.com/item?id={h['objectID']}"
        title = clean(h.get("title"))
        if not title:
            continue
        out.append({
            "title": title,
            "url": h.get("url") or discuss,
            "discuss": discuss,
            "points": h.get("points") or 0,
            "comments": h.get("num_comments") or 0,
            "published": parse_date(h.get("created_at")),
            "source": "Hacker News",
            "category": "hn",
        })
    return out


def main() -> int:
    old = {}
    if OUT.exists():
        try:
            for it in json.loads(OUT.read_text()).get("items", []):
                old.setdefault(it["source"], []).append(it)
        except (ValueError, KeyError):
            pass

    jobs = [("Hacker News", lambda: parse_hn(get(HN_URL)))]
    jobs += [(s, (lambda s=s, c=c, u=u: parse_feed(get(u), s, c))) for s, c, u in FEEDS]

    items, failed = [], []
    for source, job in jobs:
        try:
            got = job()
            if not got:
                raise ValueError("no items")
            items += got
            print(f"ok   {source}: {len(got)}")
        except Exception as e:  # one bad feed must not break the rest
            failed.append(source)
            items += old.get(source, [])
            print(f"fail {source}: {e}", file=sys.stderr)

    if not items:
        print("nothing fetched; keeping existing file", file=sys.stderr)
        return 1

    # Skip the write (and so the commit) when no headline changed.
    if OUT.exists():
        try:
            if json.loads(OUT.read_text()).get("items") == items:
                print("no headline changes")
                return 0
        except ValueError:
            pass

    payload = {
        "updated": iso(datetime.now(timezone.utc)),
        "failed": failed,
        "items": items,
    }
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=1) + "\n")
    print(f"wrote {len(items)} items, {len(failed)} sources failed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
