// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // DEMO: peger på demo-URL'en. Skift til det rigtige domæne ved lancering
  // (https://www.byg-nordsjælland.dk) – husk også `url` i src/data/site.ts.
  site: 'https://demo-ts-byg.vercel.app',
  output: 'static',
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
