import { z } from "zod"

export const postSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title is too long"),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid slug format"),
  content: z.string().min(1, "Content is required"),
  excerpt: z.string().max(500).optional(),
  featured_image: z.string().url().optional().or(z.literal("")),
  category_id: z.string().uuid().optional(),
  published: z.boolean().default(false),
  seo_title: z.string().max(60).optional(),
  seo_description: z.string().max(160).optional(),
  seo_keywords: z.string().max(255).optional(),
})

export const projectSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid slug format"),
  description: z.string().min(1, "Description is required").max(500),
  content: z.string().optional(),
  featured_image: z.string().url().optional().or(z.literal("")),
  gallery_images: z.array(z.string().url()).optional(),
  technologies: z.array(z.string()).optional(),
  demo_url: z.string().url().optional().or(z.literal("")),
  github_url: z.string().url().optional().or(z.literal("")),
  category: z.string().max(100).optional(),
  order: z.number().int().min(0).optional(),
  published: z.boolean().default(false),
})

export const categorySchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid slug format"),
  description: z.string().max(500).optional(),
})

export const aiGenerateSchema = z.object({
  prompt: z.string().min(10, "Prompt must be at least 10 characters"),
  type: z.enum(['blog', 'seo', 'rewrite']),
  options: z.object({
    tone: z.string().optional(),
    length: z.string().optional(),
    keywords: z.array(z.string()).optional(),
  }).optional(),
})

export type PostFormData = z.infer<typeof postSchema>
export type ProjectFormData = z.infer<typeof projectSchema>
export type CategoryFormData = z.infer<typeof categorySchema>
export type AIGenerateFormData = z.infer<typeof aiGenerateSchema>
