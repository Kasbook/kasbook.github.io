// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Default: GitHub Pages (https://nurhanifshiddiqagustian-ux.github.io/kasbook-landing/).
// Kalau pindah ke domain sendiri, set SITE_URL=https://domainmu.com dan BASE_PATH=/
const SITE_URL = process.env.SITE_URL ?? 'https://nurhanifshiddiqagustian-ux.github.io';
const BASE_PATH = process.env.BASE_PATH ?? '/kasbook-landing';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  output: 'static',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
