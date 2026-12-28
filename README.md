# blueronyhazard.github.io

Personal site of Pritam Ghosh, live at **https://blueronyhazard.github.io**.

Built with [Astro](https://astro.build). Pages are rendered to plain HTML at
build time and ship almost no JavaScript (only the terminal, the copy-email
button and the reading-page filters).

## Editing content

Everything you'd normally change lives in **`src/data/data.js`**:
profile, links, projects, experience (with metric bullets), skills and
achievements. Empty experience bullets show as dashed placeholders in
`npm run dev` and are never published.

Project previews go in `public/images/`; point a project's `preview` at them.

## Running locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run news       # refresh src/data/news.json from the feeds
```

## How it deploys

`.github/workflows/deploy.yml` runs on every push to `main` and every three
hours. It fetches headlines (`scripts/fetch_news.py`: Hacker News, engineering
blogs and the tech press; titles and links only), builds the site and
publishes it with GitHub Pages. Repository settings → Pages → Source must be
**GitHub Actions**.

```
src/
  data/data.js        site content
  data/news.json      headline snapshot (fallback if a feed is down)
  layouts/Base.astro  head, sharing tags, header, footer
  components/         ProjectCard, Experience, Skills, NewsList, Terminal, CopyEmail, Icon
  pages/              index, about, projects, news, 404
  styles/global.css   design tokens and shared styles
public/               favicon, og.png, project images
```
