/* Renders headlines from data/news.json (refreshed by a GitHub Action).
   Used by the home page (short list) and /news (full page with filters). */
(() => {
  'use strict';
  const box = document.getElementById('news-list');
  if (!box) return;
  const src = box.dataset.src;
  const limit = +box.dataset.limit || 0;
  const full = !limit;

  const LABEL = { hn: 'hacker news', engineering: 'engineering', press: 'tech press' };
  const ago = (iso) => {
    if (!iso) return '';
    const s = (Date.now() - new Date(iso)) / 1000;
    if (s < 3600) return Math.max(1, Math.round(s / 60)) + 'm ago';
    if (s < 86400) return Math.round(s / 3600) + 'h ago';
    const d = Math.round(s / 86400);
    return d < 30 ? d + 'd ago' : new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  };
  const safe = (u) => (/^https?:\/\//.test(u || '') ? u : null);
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };

  const card = (it) => {
    const li = el('li', 'news-item');
    const meta = el('div', 'news-meta mono');
    meta.append(el('span', 'news-src cat-' + it.category, it.source));
    if (it.published) meta.append(el('span', null, ago(it.published)));
    if (it.category === 'hn') meta.append(el('span', null, `▲ ${it.points} · ${it.comments} comment${it.comments === 1 ? "" : "s"}`));
    const a = el('a', 'news-title', it.title);
    a.href = safe(it.url) || '#';
    a.target = '_blank'; a.rel = 'noopener';
    li.append(meta, a);
    const h = host(it.url);
    if (full && h) li.append(el('span', 'news-host mono', h));
    if (full && it.discuss && it.discuss !== it.url && safe(it.discuss)) {
      const d = el('a', 'news-discuss mono', 'discuss ↗');
      d.href = it.discuss; d.target = '_blank'; d.rel = 'noopener';
      li.append(d);
    }
    return li;
  };

  const empty = (msg) => { box.replaceChildren(el('li', 'news-empty mono', msg)); };

  fetch(src, { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((data) => {
      const seen = new Set();
      const items = (data.items || [])
        .filter((it) => it.title && safe(it.url) && !seen.has(it.url) && seen.add(it.url))
        .sort((a, b) => (b.published || '').localeCompare(a.published || ''));
      const upd = document.getElementById('news-updated');
      if (upd && data.updated) upd.textContent = 'updated ' + ago(data.updated);

      if (!full) {
        // Home page: newest across sources, at most two per source so one feed can't fill the list.
        const per = {}, pick = [];
        for (const it of items) {
          if ((per[it.source] = (per[it.source] || 0) + 1) > 2) continue;
          pick.push(it);
          if (pick.length === limit) break;
        }
        return pick.length ? box.replaceChildren(...pick.map(card)) : empty('no headlines yet');
      }

      let cat = new URLSearchParams(location.search).get('c') || 'all';
      let q = '';
      const chips = document.getElementById('news-filters');
      const search = document.getElementById('news-search');
      const count = document.getElementById('news-count');
      const cats = ['all', 'hn', 'engineering', 'press'];
      if (!cats.includes(cat)) cat = 'all';

      const draw = () => {
        const list = items.filter((it) => (cat === 'all' || it.category === cat) &&
          (!q || (it.title + ' ' + it.source).toLowerCase().includes(q)));
        chips.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === cat));
        count.textContent = `${list.length} stories`;
        list.length ? box.replaceChildren(...list.map(card)) : empty('nothing matches');
      };
      cats.forEach((c) => {
        const b = el('button', null, c === 'all' ? 'all' : LABEL[c]);
        b.dataset.c = c;
        b.addEventListener('click', () => {
          cat = c;
          history.replaceState(null, '', c === 'all' ? location.pathname : '?c=' + c);
          draw();
        });
        chips.append(b);
      });
      search.addEventListener('input', () => { q = search.value.trim().toLowerCase(); draw(); });
      draw();
    })
    .catch(() => empty('headlines are on their way, check back soon'));
})();
