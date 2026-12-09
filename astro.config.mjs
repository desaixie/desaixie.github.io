import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://desaixie.github.io',
  output: 'static',
  build: {
    assets: 'assets',
  },
});
