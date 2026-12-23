import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const videoChapterSchema = z.object({
  startOffset: z.number().nonnegative(),
  endOffset: z.number().positive(),
  label: z.string()
});

const blogVideoSchema = z.object({
  src: z.string(),
  poster: z.string(),
  title: z.string(),
  description: z.string(),
  badge: z.string().default('Interactive Walkthrough'),
  caption: z.string(),
  ariaLabel: z.string(),
  uploadDate: z.string(),
  durationSeconds: z.number().positive(),
  durationIso: z.string(),
  width: z.number().positive(),
  height: z.number().positive(),
  posterWidth: z.number().positive().default(1600),
  posterHeight: z.number().positive().default(1041),
  chapters: z.array(videoChapterSchema).default([])
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    keywords: z.string().optional(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    canonicalUrl: z.string().url().optional(),
    draft: z.boolean().default(false),
    video: blogVideoSchema.optional()
  })
});

export const collections = { blog };
