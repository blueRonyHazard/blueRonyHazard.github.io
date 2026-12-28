import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://blueronyhazard.github.io',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/news') })],
  // The page was renamed from Reading (/news/) to Blog Search; keep old links working.
  redirects: { '/news': '/blog-search' },
  build: { format: 'directory' },
});
