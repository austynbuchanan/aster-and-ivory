// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

// Astro does not load `.env` files inside this config, so read SITE_URL here.
const fileEnv = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const site = (
  process.env.SITE_URL ||
  fileEnv.SITE_URL ||
  'https://asterandivorytravel.com'
).replace(/\/$/, '');

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !path.includes('/thank-you') && !path.includes('/404') && !path.includes('/palette');
      },
    }),
  ],
});
