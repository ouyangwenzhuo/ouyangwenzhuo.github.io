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
      year: z.string().default(''),
      tags: z.array(z.string()).default([]),
      /** Large headline on the project page: the point of the project in a few words. */
      headline: z.string().optional(),
      /** Two or three claims shown right under the demo. */
      highlights: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
      /** Interactive demo to show on the page. */
      demo: z.enum(['balance']).optional(),
      /** "How it works" diagram: each path is a row of steps; `loop` closes it back to the start. */
      flow: z.array(z.object({ title: z.string(), steps: z.array(z.string()), loop: z.string().optional() })).default([]),
      /** Firmware facts shown as a small table, e.g. { label: MCU, value: STM32F103 }. */
      specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      /** One measured before/after result, drawn as two bars against a limit (same unit). */
      proof: z.object({
        title: z.string(),
        unit: z.string(),
        before: z.number().positive(),
        after: z.number().positive(),
        limit: z.number().positive(),
        limitLabel: z.string(),
        how: z.string(),
      }).optional(),
      /** Lower numbers come first. */
      order: z.number(),
      status: z.enum(['in-progress', 'prototype', 'bench-tested', 'field-tested', 'complete']).optional(),
      /** The featured project leads the home page. */
      featured: z.boolean().default(false),
      /** Image next to the Markdown file, e.g. ./self-balancing-robot/cover.jpg */
      cover: image().optional(),
      coverAlt: z.string().default(''),
      /** Line drawing shown until there is a cover photo. */
      sketch: z.enum(['quadrotor', 'balance', 'foc', 'can', 'pcb', 'accel']).optional(),
      /** false = shown on the cards by name and one sentence, without a page of its own yet. */
      page: z.boolean().default(true),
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
