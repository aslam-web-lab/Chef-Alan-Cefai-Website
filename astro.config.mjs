import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL in .env when the domain is ready. Netlify, Vercel and
// Cloudflare Pages give us the live address on their own.
const env = process.env;
const site =
  env.SITE_URL ||
  env.URL ||
  (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  env.CF_PAGES_URL ||
  'https://chef-alan.example';

export default defineConfig({
  site,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: { server: { allowedHosts: true }, preview: { allowedHosts: true } },
});
