import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: ({ image }) => z.object({
    title: z.string().min(1).max(120),
    description: z.string().min(1).max(240),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
    coverImage: z.string().startsWith('/images/').or(image()).optional(),
    coverImageAlt: z.string().trim().min(1).max(240).optional(),
    coverImageCaption: z.string().trim().min(1).max(240).optional(),
  }).refine(({ coverImage, coverImageAlt }) => !coverImage || coverImageAlt, {
    path: ['coverImageAlt'],
    message: 'Describe the cover image.',
  }),
});

export const collections = { posts };
