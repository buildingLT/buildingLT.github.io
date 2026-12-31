// @ts-check
import { readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Leave Writing out of the sitemap until a post is published (matches the nav)
const hasWriting = readdirSync('./src/content/writing').some((f) => f.endsWith('.md') && !f.startsWith('_'));

export default defineConfig({
  site: 'https://lakshyatiwari.com',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/') && (hasWriting || !page.includes('/writing/')),
    }),
  ],
});
