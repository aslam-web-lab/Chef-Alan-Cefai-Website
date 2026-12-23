import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
/* Every .md file in src/content/journal becomes an article.
   Set draft: true at the top of a file to hide it. */
export const collections = {
  journal: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
    schema: z.object({
      title: z.string(), seoTitle: z.string(), description: z.string(), date: z.coerce.date(), updated: z.coerce.date().optional(),
      photo: z.string(), photoAlt: z.string(), topic: z.string(), short: z.string(), service: z.string(), draft: z.boolean().default(false),
      faqs: z.array(z.object({ q: z.string(), a: z.string() })),
    }),
  }),
};
