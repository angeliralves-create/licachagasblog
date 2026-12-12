import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['financas', 'produtividade', 'bem-estar']).default('produtividade'),
    lang: z.enum(['pt', 'en', 'es']),
    date: z.coerce.date(),
    image: z.string().optional(),
  }),
});

export const collections = { blog };
