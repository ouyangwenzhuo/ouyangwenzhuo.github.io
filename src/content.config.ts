import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { areas } from './site';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One sentence shown on the home page. */
      summary: z.string(),
      /** One or more of the areas listed in site.ts, e.g. [Embedded, Control]. */
      areas: z.array(z.enum(areas)).min(1),
      year: z.string(),
      tags: z.array(z.string()).default([]),
      /** Lower numbers come first. */
      order: z.number(),
      status: z.enum(['done', 'in-progress']).default('done'),
      /** Featured projects come first in the large tiles at the top of the home page. */
      featured: z.boolean().default(false),
      /** Image next to the Markdown file, e.g. ./self-balancing-robot/cover.jpg */
      cover: image().optional(),
      coverAlt: z.string().default(''),
      /** Which part of the cover stays visible when cards crop it, e.g. "50% 70%" (CSS object-position). */
      coverPosition: z.string().default('center'),
      /** Short label for the home-page thumbnail; defaults to the title. */
      short: z.string().optional(),
      repo: z.string().url().optional(),
      /** Hidden from the built site, still visible in `npm run dev`. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
