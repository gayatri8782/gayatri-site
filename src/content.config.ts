import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const topics = ['understanding', 'routines', 'wellbeing', 'relationships', 'family'] as const;

const blog = defineCollection({
  loader: glob({ pattern: '{en,ta}/**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().default(''),
    topic: z.enum(topics).default('understanding'),
    cover: z.string().optional().nullable(),
    coverAlt: z.string().optional().nullable(),
    url: z.string().optional().nullable(),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    intro: z.string().default(''),
  }),
});

export const collections = { blog, pages };
