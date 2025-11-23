export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      posts: {
        Row: {
          id: string
          title: string
          slug: string
          content: string
          excerpt: string | null
          featured_image: string | null
          category_id: string | null
          author_id: string
          published: boolean
          seo_title: string | null
          seo_description: string | null
          seo_keywords: string | null
          created_at: string
          updated_at: string
          published_at: string | null
        }
        Insert: {
          id?: string
          title: string
          slug: string
          content: string
          excerpt?: string | null
          featured_image?: string | null
          category_id?: string | null
          author_id: string
          published?: boolean
          seo_title?: string | null
          seo_description?: string | null
          seo_keywords?: string | null
          created_at?: string
          updated_at?: string
          published_at?: string | null
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          content?: string
          excerpt?: string | null
          featured_image?: string | null
          category_id?: string | null
          author_id?: string
          published?: boolean
          seo_title?: string | null
          seo_description?: string | null
          seo_keywords?: string | null
          created_at?: string
          updated_at?: string
          published_at?: string | null
        }
      }
      projects: {
        Row: {
          id: string
          title: string
          slug: string
          description: string
          content: string | null
          featured_image: string | null
          gallery_images: string[] | null
          technologies: string[] | null
          demo_url: string | null
          github_url: string | null
          category: string | null
          order: number | null
          published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          description: string
          content?: string | null
          featured_image?: string | null
          gallery_images?: string[] | null
          technologies?: string[] | null
          demo_url?: string | null
          github_url?: string | null
          category?: string | null
          order?: number | null
          published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          description?: string
          content?: string | null
          featured_image?: string | null
          gallery_images?: string[] | null
          technologies?: string[] | null
          demo_url?: string | null
          github_url?: string | null
          category?: string | null
          order?: number | null
          published?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          description?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          description?: string | null
          created_at?: string
        }
      }
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: 'admin' | 'editor' | 'viewer'
          created_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'admin' | 'editor' | 'viewer'
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'admin' | 'editor' | 'viewer'
          created_at?: string
        }
      }
      media: {
        Row: {
          id: string
          url: string
          filename: string
          mimetype: string
          size: number
          user_id: string
          created_at: string
        }
        Insert: {
          id?: string
          url: string
          filename: string
          mimetype: string
          size: number
          user_id: string
          created_at?: string
        }
        Update: {
          id?: string
          url?: string
          filename?: string
          mimetype?: string
          size?: number
          user_id?: string
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
