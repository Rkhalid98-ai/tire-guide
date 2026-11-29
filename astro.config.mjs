// @ts-check
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { site } from './src/data/site.ts';
import rehypeStackTables from './src/lib/rehype-stack-tables.mjs';

// https://astro.build/config
export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      // Draft and utility pages carry noindex and stay out of the sitemap.
      filter: (page) => ![...site.noindexPaths, ...site.draftPages].includes(new URL(page).pathname),
    }),
  ],
  markdown: {
    // Astro 7 defaults to the Sätteri processor; the unified one runs our rehype plugin.
    // Guide tables stack into labeled blocks on phones (checklist 04).
    processor: unified({ rehypePlugins: [rehypeStackTables] }),
  },
  // Self-hosted, Latin-only variable fonts (README design system). Astro preloads them
  // and generates metric-matched fallbacks to avoid layout shift.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Atkinson Hyperlegible Next',
      cssVariable: '--font-sans',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2'],
            weight: '200 800',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Atkinson Hyperlegible Mono',
      cssVariable: '--font-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/atkinson-hyperlegible-mono-latin-wght-normal.woff2'],
            weight: '200 800',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
  ],
});
