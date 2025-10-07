import { z } from 'zod';

export const blogSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(200, 'Title cannot exceed 200 characters'),
  slug: z
    .string()
    .optional(), 
  content: z
    .string()
    .min(1, 'Content is required'),
  excerpt: z
    .string()
    .max(300, 'Excerpt cannot exceed 300 characters')
    .optional(),
  author: z
    .string()
    .min(1, 'Author is required')
    .default('Admin'),
  category: z.enum(['Spotlight', 'Thinking', 'News', 'Insights'], {
    message: 'Category must be one of Spotlight, Thinking, News, or Insights',
  }),
  tags: z.array(z.string().trim()).optional().default([]),
  image: z.string().url('Invalid image URL').optional(),
  published: z.boolean().optional().default(false)
});
