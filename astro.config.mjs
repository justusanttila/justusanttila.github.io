import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://justusanttila.fi',
  output: 'static',
  // /tyot instead of /tyot/: pages are built as tyot.html, which GitHub Pages serves without a redirect
  trailingSlash: 'never',
  build: { format: 'file' },
});
