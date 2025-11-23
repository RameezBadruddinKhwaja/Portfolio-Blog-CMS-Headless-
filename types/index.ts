export interface Post {
  id: string
  title: string
  slug: string
  content: string
  excerpt?: string
  featured_image?: string
  category_id?: string
  category?: Category
  author_id: string
  author?: User
  published: boolean
  seo_title?: string
  seo_description?: string
  seo_keywords?: string
  created_at: string
  updated_at: string
  published_at?: string
}

export interface Project {
  id: string
  title: string
  slug: string
  description: string
  content?: string
  featured_image?: string
  gallery_images?: string[]
  technologies?: string[]
  demo_url?: string
  github_url?: string
  category?: string
  order?: number
  published: boolean
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  created_at: string
}

export interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  role: 'admin' | 'editor' | 'viewer'
  created_at: string
}

export interface Media {
  id: string
  url: string
  filename: string
  mimetype: string
  size: number
  user_id: string
  created_at: string
}

export interface AIGenerateRequest {
  prompt: string
  type: 'blog' | 'seo' | 'rewrite'
  options?: {
    tone?: string
    length?: string
    keywords?: string[]
  }
}

export interface AIGenerateResponse {
  content: string
  metadata?: {
    title?: string
    description?: string
    keywords?: string[]
  }
}

export interface SEOMetadata {
  title: string
  description: string
  keywords?: string
  ogImage?: string
  ogType?: string
  canonical?: string
}
