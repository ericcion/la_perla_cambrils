import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages proporciona el origen y la ruta de cada despliegue.
export default defineConfig({
  site: process.env.PAGES_SITE || 'https://www.laperlacambrils.com',
  base: process.env.PAGES_BASE || '/',
  trailingSlash: 'always',
  publicDir: 'images',
  build: { assets: 'assets' },
  vite: { plugins: [tailwindcss()] },
});
