import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Pages puede anunciar HTTP mientras se activa HTTPS en un dominio nuevo.
const origin = process.env.PAGES_SITE || 'https://www.laperlacambrils.com';

export default defineConfig({
  site: origin.replace(/^http:/, 'https:'),
  base: process.env.PAGES_BASE || '/',
  trailingSlash: 'always',
  publicDir: 'images',
  build: { assets: 'assets' },
  vite: { plugins: [tailwindcss()] },
});
