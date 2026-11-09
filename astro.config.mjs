import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://www.ttech.bond',
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});

