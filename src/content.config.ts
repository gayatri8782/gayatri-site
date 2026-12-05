import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const topics = ['understanding', 'routines', 'wellbeing', 'relationships', 'family'] as const;

// The editor can leave a field out or save it as empty. Treat both as "not filled in",
// so that one unfinished post cannot stop the whole site from publishing.
const blank = <T extends z.ZodType>(schema: T) =>
  z.preprocess((v) => (v === '' || v === null ? undefined : v), schema);

const blog = defineCollection({
  loader: glob({ pattern: '{en,ta}/**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: blank(z.coerce.date().optional()), // filled in by src/posts.ts if missing
    description: blank(z.string().default('')),
    topic: blank(z.enum(topics).default('understanding')),
    cover: z.string().optional().nullable(),
    coverAlt: z.string().optional().nullable(),
    url: z.string().optional().nullable(),
    draft: blank(z.boolean().default(false)),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    intro: blank(z.string().default('')),
  }),
});

export const collections = { blog, pages };
