import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Thest AI Team'),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    category: z.enum(['AI Strategy', 'Machine Learning', 'NLP', 'Computer Vision', 'Industry News', 'Tutorial']),
  }),
});

export const collections = { blog };
