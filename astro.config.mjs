// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.limarvin.com',
  vite: { plugins: [tailwindcss()] },
});
