import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { fromToronto } from './dates.js';

const posts = defineCollection({
  // the file name is the id, exactly as written, because it becomes part of the address
  loader: glob({ pattern: '*.md', base: './src/content/posts', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().transform(fromToronto),
    draft: z.boolean().default(false),
    categories: z.coerce.string().optional(),
    // only the 2016 posts have one. Everything else follows from the file name
    address: z.string().regex(/^\/.+\.html$/).optional(),
  }),
});

export const collections = { posts };
