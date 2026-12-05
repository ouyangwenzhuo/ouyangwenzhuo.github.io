import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryKeys } from './site';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One sentence shown on the home page. */
      summary: z.string(),
      category: z.enum(categoryKeys),
      /** Free text for the All projects list, e.g. "Embedded · Control". */
      type: z.string(),
      year: z.string(),
      tags: z.array(z.string()).default([]),
      /** Lower numbers come first. */
      order: z.number(),
      status: z.enum(['done', 'in-progress']).default('done'),
      featured: z.boolean().default(false),
      /** Image next to the Markdown file, e.g. ./stm32-car/cover.jpg */
      cover: image().optional(),
      coverAlt: z.string().default(''),
      /** Short label for the home-page thumbnail; defaults to the title. */
      short: z.string().optional(),
      repo: z.string().url().optional(),
      /** Hidden from the built site, still visible in `npm run dev`. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
