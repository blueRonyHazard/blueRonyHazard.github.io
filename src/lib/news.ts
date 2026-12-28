// Headlines are fetched by scripts/fetch_news.py before each build and baked
// into the HTML, so the page never depends on a client-side request.
import raw from '../data/news.json';

export type NewsItem = {
  title: string;
  url: string;
  source: string;
  category: 'hn' | 'engineering' | 'press';
  published: string | null;
  discuss?: string;
  points?: number;
  comments?: number;
};

export const CATEGORY_LABEL: Record<NewsItem['category'], string> = {
  hn: 'Hacker News',
  engineering: 'Engineering blogs',
  press: 'Tech press',
};

const isHttp = (u?: string) => !!u && /^https?:\/\//.test(u);

export function allNews(): NewsItem[] {
  const seen = new Set<string>();
  return ((raw as { items: NewsItem[] }).items ?? [])
    .filter((it) => it.title && isHttp(it.url) && !seen.has(it.url) && !!seen.add(it.url))
    .sort((a, b) => (b.published ?? '').localeCompare(a.published ?? ''));
}

/** Newest items, at most `perSource` from any one source so a busy feed can't fill the list. */
export function latestNews(limit: number, perSource = 2): NewsItem[] {
  const count: Record<string, number> = {};
  const out: NewsItem[] = [];
  for (const it of allNews()) {
    count[it.source] = (count[it.source] ?? 0) + 1;
    if (count[it.source] > perSource) continue;
    out.push(it);
    if (out.length === limit) break;
  }
  return out;
}

export const newsUpdated = (raw as { updated?: string }).updated ?? null;

export const fmtDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }) : '';

export const host = (u: string) => {
  try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; }
};
