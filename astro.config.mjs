import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production URL. Used for canonical links, Open Graph tags and the sitemap.
export default defineConfig({
  site: 'https://www.miifoundation.com',
  integrations: [sitemap()],
  // Keep links to the old site's URLs working.
  redirects: { '/partner-and-mentor': '/mentors/' },
});
