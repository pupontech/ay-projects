import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://pupontech.github.io',
  base: '/ay-projects',
  output: 'static',
  vite: { plugins: [tailwindcss()] },
});
