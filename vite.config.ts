import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Facebook i Messenger wymagają pełnego adresu w og:image. Vercel sam podaje domenę.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = domain ? `https://${domain}` : '';

export default defineConfig({
  plugins: [
    react(),
    { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl) },
  ],
});
