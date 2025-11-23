# Portfolio + Blog CMS (Headless)

A modern, production-ready portfolio website with a built-in headless CMS, blog system, SEO optimization, and AI-powered content generation.

## Features

### Core Functionality
- 🎨 **Modern Portfolio** - Beautiful homepage with hero section, skills showcase, and featured projects
- 📝 **Blog System** - Full-featured blog with markdown support and syntax highlighting
- 🎯 **Headless CMS** - Powerful dashboard for managing posts, projects, and categories
- 🖼️ **Media Management** - Image upload and management with Supabase Storage
- 🔐 **Authentication** - Secure login system with Supabase Auth
- 🤖 **AI Content Generation** - AI-powered blog writing, SEO optimization, and content rewriting

### Technical Features
- ⚡ **Performance** - Built with Next.js 14 App Router for optimal performance
- 🎨 **Beautiful UI** - Shadcn UI components with Tailwind CSS
- 🌓 **Dark Mode** - Seamless light/dark theme switching
- 📱 **Responsive** - Mobile-first design that works on all devices
- 🔍 **SEO Optimized** - Automatic sitemap, robots.txt, and OpenGraph metadata
- 🛡️ **Security** - Row Level Security (RLS), input validation, and security headers
- 📊 **TypeScript** - Fully typed for better developer experience
- ✅ **Validation** - Zod schemas for data validation

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Shadcn UI** - High-quality component library
- **Framer Motion** - Smooth animations
- **React Markdown** - Markdown rendering

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Supabase** - Database, authentication, and storage
- **PostgreSQL** - Relational database
- **Python FastAPI** - AI microservice

### DevOps
- **Vercel** - Frontend and API deployment
- **Railway/Render** - AI microservice deployment
- **Supabase** - Database and storage hosting

## Project Structure

```
├── app/                      # Next.js app directory
│   ├── (routes)/
│   │   ├── page.tsx         # Homepage
│   │   ├── blog/            # Blog pages
│   │   ├── projects/        # Project pages
│   │   ├── login/           # Login page
│   │   └── dashboard/       # CMS dashboard
│   ├── api/                 # API routes
│   │   ├── posts/
│   │   ├── projects/
│   │   ├── upload/
│   │   └── ai/
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Global styles
│   ├── sitemap.ts           # Dynamic sitemap
│   └── robots.ts            # Robots.txt
├── components/              # React components
│   ├── ui/                  # Shadcn UI components
│   ├── dashboard/           # Dashboard components
│   ├── navbar.tsx
│   ├── footer.tsx
│   └── theme-provider.tsx
├── lib/                     # Utilities
│   ├── supabase/           # Supabase clients
│   ├── utils.ts            # Helper functions
│   └── validations.ts      # Zod schemas
├── types/                   # TypeScript types
│   └── index.ts
├── ai-service/              # Python FastAPI service
│   ├── main.py
│   ├── requirements.txt
│   └── Dockerfile
├── supabase/
│   └── schema.sql          # Database schema
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Supabase account
- Python 3.11+ (for AI service)

### 1. Clone and Install

```bash
git clone <repository-url>
cd Portfolio-Blog-CMS-Headless-
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the schema from `supabase/schema.sql`
3. Create a storage bucket named `media` and make it public
4. Copy your project URL and keys

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

AI_API_URL=http://localhost:8000
AI_API_KEY=your-secret-key

NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000`

### 5. Set Up AI Service (Optional)

```bash
cd ai-service
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```

### 6. Create Admin User

1. Visit `http://localhost:3000/login`
2. Sign up through Supabase (or create via Supabase dashboard)
3. Update the user's role in Supabase:

```sql
UPDATE public.users
SET role = 'admin'
WHERE email = 'your-email@example.com';
```

## Database Schema

The application uses the following tables:

- **users** - User profiles and roles
- **posts** - Blog posts
- **projects** - Portfolio projects
- **categories** - Content categories
- **media** - Uploaded files metadata

See `supabase/schema.sql` for the complete schema with RLS policies.

## API Endpoints

### Posts
- `GET /api/posts` - List all posts
- `POST /api/posts` - Create a post
- `GET /api/posts/[id]` - Get single post
- `PUT /api/posts/[id]` - Update a post
- `DELETE /api/posts/[id]` - Delete a post

### Projects
- `GET /api/projects` - List all projects
- `POST /api/projects` - Create a project

### Media
- `POST /api/upload` - Upload an image

### AI
- `POST /api/ai` - Generate AI content

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

```bash
vercel --prod
```

### Deploy AI Service

#### Railway

```bash
railway login
railway init
railway up
```

#### Render

1. Create new Web Service
2. Connect your repository
3. Select `ai-service` directory
4. Add environment variables
5. Deploy

#### Docker

```bash
cd ai-service
docker build -t portfolio-ai-service .
docker run -p 8000:8000 -e AI_API_KEY=your-key portfolio-ai-service
```

## Security

### Implemented Security Features

- ✅ Row Level Security (RLS) policies
- ✅ Authentication with Supabase
- ✅ Input validation with Zod
- ✅ Security headers (HSTS, CSP, etc.)
- ✅ API key authentication for AI service
- ✅ File upload validation
- ✅ Protected API routes

### Best Practices

1. Never commit `.env` files
2. Use strong passwords
3. Rotate API keys regularly
4. Enable 2FA on Supabase
5. Review RLS policies regularly

## Customization

### Styling

Edit `app/globals.css` and `tailwind.config.ts` to customize colors and themes.

### Homepage Content

Edit `app/page.tsx` to update:
- Hero section text
- Skills showcase
- Featured projects

### SEO

Update `app/layout.tsx` metadata:
- Site title and description
- OpenGraph images
- Twitter card settings

### Navigation

Edit `components/navbar.tsx` and `components/footer.tsx` to modify navigation links.

## Performance Optimization

- ✅ Image optimization with Next.js Image
- ✅ Code splitting with dynamic imports
- ✅ Static generation for blog posts
- ✅ Server components by default
- ✅ Optimized fonts with next/font

## Roadmap

- [ ] Comments system
- [ ] Newsletter integration
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] Enhanced AI features with actual LLM integration
- [ ] Advanced SEO analytics
- [ ] Content scheduling
- [ ] Version history for posts

## Troubleshooting

### Common Issues

**Build errors:**
- Make sure all environment variables are set
- Check Node.js version (18+)
- Clear `.next` folder and rebuild

**Supabase errors:**
- Verify RLS policies are applied
- Check API keys are correct
- Ensure database schema is up to date

**AI service not working:**
- Check if service is running
- Verify API_KEY matches in both services
- Check CORS settings

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own portfolio!

## Support

For issues and questions:
- Create an issue in the GitHub repository
- Check existing documentation
- Review Supabase and Next.js docs

## Acknowledgments

- [Next.js](https://nextjs.org/)
- [Supabase](https://supabase.com/)
- [Shadcn UI](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [FastAPI](https://fastapi.tiangolo.com/)

---

Built with ❤️ using modern web technologies
