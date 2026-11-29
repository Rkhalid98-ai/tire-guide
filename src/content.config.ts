import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { merchants } from './data/merchants.ts';
import { stageIds } from './data/stages.ts';

// Guide frontmatter (checklist 05). The file name is the URL: src/content/guides/<slug>.mdx -> /guides/<slug>/
const destinationKeys = Object.keys(merchants.tirerack.destinations) as [string, ...string[]];

const guides = defineCollection({
  loader: glob({ base: './src/content/guides', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(50).max(170),
    /** The Short answer: 2-3 sentences, using only facts the guide itself states. */
    answer: z.string().min(80),
    /** The line beside the end-of-guide shop button, matched to the guide. */
    nextStep: z.string(),
    /** "When ..., I want to ..., so I can ..." */
    job: z.string(),
    stage: z.enum(stageIds),
    targetQuery: z.string(),
    /** Destination key in merchants.ts for this guide's shop buttons. */
    cta: z.enum(destinationKeys).default('size-search'),
    /** Every number links to a primary source no more than five years old (checklist 05). */
    sources: z
      .array(
        z.object({
          label: z.string(),
          url: z.url().optional(),
          accessed: z.coerce.date(),
        }),
      )
      .min(1),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    author: z.string().default('owner'),
    /** Reading order within a stage: the guide's number in checklist 05's launch list. */
    order: z.number().int().optional(),
    draft: z.boolean().default(true),
  }),
});

export const collections = { guides };
