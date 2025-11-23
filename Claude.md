# Portfolio + Blog CMS (Headless)

## Overview

Modern, minimal personal portfolio with a built‑in headless CMS, blog system, SEO‑optimized pages, and AI‑powered content generation.

## Stack

* Next.js (App Router) + TypeScript
* Shadcn UI + Tailwind CSS
* Express.js backend (Vercel-compatible)
* Supabase (Auth, Postgres, Storage)
* Python FastAPI for AI blog writing, summaries, SEO metadata

## Theme & UI

* Clean minimal portfolio layout
* Smooth transitions and professional typography
* Light/Dark mode with Shadcn primitives
* Masonry or grid project showcase

## Core Features

* Portfolio homepage (hero, skills, projects)
* Blog with markdown editor
* CMS dashboard for posts, categories, projects
* Image uploads via Supabase Storage
* SEO meta for posts + sitemap + OpenGraph
* AI: generate blog drafts, rewrite posts, SEO keywords, meta descriptions

## Pages / Routes

* `/` — Portfolio homepage
* `/projects` — Projects gallery
* `/project/[slug]` — Individual project
* `/blog` — Blog list
* `/blog/[slug]` — Blog post
* `/dashboard` — CMS

## Database Schema (Supabase)

* `posts`
* `projects`
* `categories`
* `users`
* `media`

## Backend Structure (Vercel Compatible)

```
/api
  index.ts
  posts.ts
  projects.ts
  upload.ts
  ai.ts
```

### Express Example

```
import express from 'express'
import serverless from 'serverless-http'

const app = express()
app.use(express.json())

app.post('/posts', async (req, res) => {})

export const handler = serverless(app)
```

## AI Integration

### Python FastAPI

* `/generate-blog` → full blog draft
* `/seo-meta` → SEO titles, descriptions, keywords
* `/rewrite` → rewrite content for tone, clarity

## Deployment

* Next.js → Vercel
* Express → Vercel Serverless
* AI microservice → Render/Railway
* Supabase → DB, storage, auth

## Environment Variables

* SUPABASE_URL
* SUPABASE_ANON_KEY
* SUPABASE_SERVICE_ROLE
* AI_API_URL
* AI_API_KEY

## Claude Tasks

* Generate homepage sections
* Scaffold CMS panel (posts + projects)
* Produce SEO templates
* Create initial blog seed data

## Production Checklist

* Metadata generator
* Sitemap generator
* RLS for CMS
* Input validation with zod

---

Portfolio + CMS file ready.
