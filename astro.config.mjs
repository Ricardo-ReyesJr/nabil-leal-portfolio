import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: update `site` to the real production URL once the domain is chosen.
// It is used for the sitemap and absolute Open Graph URLs.
export default defineConfig({
  site: 'https://nabil-leal.netlify.app',
  integrations: [sitemap()],
});
