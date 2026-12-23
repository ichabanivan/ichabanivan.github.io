import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import react from '@astrojs/react';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { SITE } from './site.mjs';
import { contentModifiedDate } from './src/lib/content-date.ts';

const withoutClientRenderer = (integration) => ({
  ...integration,
  hooks: {
    ...integration.hooks,
    'astro:config:setup': (options) =>
      integration.hooks['astro:config:setup']({
        ...options,
        addRenderer: ({ clientEntrypoint: _, ...renderer }) => options.addRenderer(renderer),
      }),
  },
});

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  compressHTML: false,
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({ serialize: (item) => ({ ...item, lastmod: contentModifiedDate() }) }),
    withoutClientRenderer(react()),
  ],
  vite: { plugins: [vanillaExtractPlugin()] },
});
