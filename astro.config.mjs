import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://blueronyhazard.github.io',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/blog-search') })],
  // The News page briefly lived at /blog-search/; keep that link working.
  redirects: { '/blog-search': '/news' },
  build: { format: 'directory' },
});
