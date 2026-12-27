# blueRonyHazard.github.io

Personal site of Pritam Ghosh, live at **https://blueronyhazard.github.io**.

Plain HTML, CSS and JavaScript with no build step, so GitHub Pages serves it as-is.

- Hero with an interactive terminal (try `help`, `whoami`, `projects`, `theme`, Tab to complete, ↑/↓ for history)
- Animated constellation background that reacts to the mouse
- Dark and light themes, remembered per browser
- Respects `prefers-reduced-motion`

```
index.html      page markup and content
css/style.css   styles and themes
js/main.js      terminal, background, theme, scroll effects
favicon.svg
```

Run locally: `python3 -m http.server` then open http://localhost:8000.

## Tech news

`/news` and the home page's "latest reads" show headlines from Hacker News,
engineering blogs and the tech press. A scheduled GitHub Action
(`.github/workflows/news.yml`) runs `scripts/fetch_news.py` every three hours
and commits `data/news.json` when headlines change. Only titles and links are
stored; every headline links to its original publisher. Edit `FEEDS` in the
script to change sources.
