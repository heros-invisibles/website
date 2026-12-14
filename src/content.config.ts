import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One entry per yearly edition of the race (e.g. 2027.md).
 * Optional fields are still unknown; pages show a "to be completed" marker when missing.
 */
const editions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/editions' }),
  schema: z.object({
    year: z.number().int(),
    date: z.coerce.date(),
    city: z.string(),
    department: z.string(),
    startLocation: z.string().optional(),
    registrationOpen: z.boolean().default(false),
    distances: z
      .array(
        z.object({
          label: z.string(),
          km: z.number().positive(),
          startTime: z.string().optional(),
          price: z.string().optional(),
          elevation: z.string().optional(),
          minAge: z.string().optional(),
          gpx: z.string().optional(),
        }),
      )
      .min(1),
  }),
});

/** News articles, written by the editors through the CMS. */
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        date: z.coerce.date(),
        description: z.string(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        draft: z.boolean().default(false),
      })
      // Accessibility: a cover image must come with its alternative text
      .refine((data) => !data.cover || !!data.coverAlt, {
        message: 'coverAlt is required when a cover image is set',
        path: ['coverAlt'],
      }),
});

export const collections = { editions, news };
