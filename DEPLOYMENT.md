# Deployment Guide

Complete guide for deploying your Portfolio + Blog CMS to production.

## Table of Contents

1. [Supabase Setup](#supabase-setup)
2. [Vercel Deployment](#vercel-deployment)
3. [AI Service Deployment](#ai-service-deployment)
4. [Post-Deployment Configuration](#post-deployment-configuration)
5. [Custom Domain Setup](#custom-domain-setup)

## Supabase Setup

### 1. Create Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in project details:
   - Name: `portfolio-blog-cms`
   - Database Password: (generate strong password)
   - Region: Choose closest to your users

### 2. Run Database Schema

1. Navigate to SQL Editor in Supabase dashboard
2. Copy contents from `supabase/schema.sql`
3. Click "Run" to execute

### 3. Configure Storage

1. Go to Storage section
2. Create new bucket: `media`
3. Make bucket public:
   - Click on bucket
   - Settings → Public bucket: ON

### 4. Get API Keys

1. Go to Settings → API
2. Copy these values:
   - Project URL
   - `anon` public key
   - `service_role` secret key

### 5. Enable Email Auth (Optional)

1. Go to Authentication → Providers
2. Enable Email provider
3. Configure email templates if desired

## Vercel Deployment

### Option 1: Via GitHub (Recommended)

1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. Import to Vercel:
   - Visit [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Connect GitHub repository
   - Select your repository

3. Configure:
   - Framework Preset: Next.js
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`

4. Add Environment Variables:
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
AI_API_URL=your-ai-service-url
AI_API_KEY=your-ai-api-key
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

5. Click "Deploy"

### Option 2: Via Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

Follow the prompts and add environment variables when asked.

## AI Service Deployment

### Option 1: Railway

1. Install Railway CLI:
```bash
npm i -g @railway/cli
```

2. Login:
```bash
railway login
```

3. Deploy:
```bash
cd ai-service
railway init
railway up
```

4. Add environment variables:
```bash
railway variables set AI_API_KEY=your-secret-key
```

5. Copy the deployment URL for your Next.js app

### Option 2: Render

1. Visit [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect GitHub repository
4. Configure:
   - Name: `portfolio-ai-service`
   - Environment: Python 3
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - Root Directory: `ai-service`

5. Add environment variables:
   - `AI_API_KEY`: your-secret-key

6. Click "Create Web Service"

### Option 3: Fly.io

1. Install Fly CLI:
```bash
curl -L https://fly.io/install.sh | sh
```

2. Login:
```bash
fly auth login
```

3. Deploy:
```bash
cd ai-service
fly launch
fly secrets set AI_API_KEY=your-secret-key
fly deploy
```

### Option 4: Docker (Self-Hosted)

```bash
cd ai-service
docker build -t portfolio-ai-service .
docker run -d \
  -p 8000:8000 \
  -e AI_API_KEY=your-secret-key \
  --name ai-service \
  portfolio-ai-service
```

## Post-Deployment Configuration

### 1. Update Environment Variables

After deploying AI service, update Vercel env:

```bash
vercel env add AI_API_URL
# Enter: https://your-ai-service-url.com

vercel env add AI_API_KEY
# Enter: your-ai-api-key
```

Redeploy:
```bash
vercel --prod
```

### 2. Create Admin User

1. Visit your deployed site's login page
2. Create account via Supabase Auth
3. Go to Supabase dashboard
4. Navigate to Authentication → Users
5. Find your user and copy the ID
6. Go to SQL Editor and run:

```sql
UPDATE public.users
SET role = 'admin'
WHERE id = 'your-user-id';
```

### 3. Test Everything

- ✅ Homepage loads
- ✅ Blog posts display
- ✅ Projects display
- ✅ Login works
- ✅ Dashboard accessible
- ✅ Image upload works
- ✅ AI features work (if enabled)

### 4. Configure CORS (if needed)

If AI service has CORS issues:

**Railway/Render:**
Update `ai-service/main.py`:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-domain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

Redeploy the service.

## Custom Domain Setup

### Vercel Domain

1. Go to Vercel project settings
2. Navigate to "Domains"
3. Add your domain
4. Follow DNS configuration instructions

### SSL Certificate

Vercel automatically provisions SSL certificates via Let's Encrypt.

## Performance Optimization

### Enable Caching

Vercel automatically caches:
- Static assets
- API routes (with proper headers)
- Server-rendered pages

### CDN Configuration

Add to `next.config.js`:

```js
images: {
  domains: ['your-domain.com'],
  formats: ['image/avif', 'image/webp'],
},
```

### Database Optimization

1. Enable connection pooling in Supabase
2. Add indexes for frequently queried fields
3. Use prepared statements

## Monitoring

### Vercel Analytics

1. Go to project settings
2. Enable "Analytics"
3. Add monitoring script if needed

### Sentry (Optional)

```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

### Uptime Monitoring

Use services like:
- UptimeRobot
- Pingdom
- Better Uptime

## Backup Strategy

### Database Backups

Supabase provides:
- Daily automatic backups
- Point-in-time recovery
- Manual backup option

### Code Backups

- GitHub repository
- Vercel deployment history

## Scaling

### Vercel

- Automatically scales based on traffic
- No configuration needed
- Pay-as-you-go pricing

### Supabase

- Free tier: 500MB database, 1GB storage
- Pro tier: Increased limits
- Scale as needed

### AI Service

**Railway/Render:**
- Upgrade instance size
- Enable autoscaling

**Docker:**
- Use container orchestration (Kubernetes)
- Load balancer setup

## Security Checklist

- [x] Environment variables secured
- [x] HTTPS enabled
- [x] RLS policies active
- [x] API keys rotated
- [x] Rate limiting configured
- [x] CORS properly set
- [x] Security headers enabled

## Troubleshooting

### Build Fails

1. Check build logs in Vercel
2. Verify all dependencies installed
3. Check TypeScript errors
4. Ensure environment variables set

### Database Connection Issues

1. Verify Supabase URL and keys
2. Check RLS policies
3. Review network settings
4. Test connection locally

### AI Service Not Responding

1. Check service logs
2. Verify deployment successful
3. Test endpoint directly
4. Check API key configuration

## Cost Estimation

### Vercel
- Hobby: Free (personal projects)
- Pro: $20/month (production apps)

### Supabase
- Free: Good for development
- Pro: $25/month (production)

### AI Service
- Railway: ~$5-20/month
- Render: Free tier available, $7+/month
- Fly.io: Pay-as-you-go

**Total Estimate:** $0-65/month depending on tier and usage

## Maintenance

### Regular Tasks

- Update dependencies monthly
- Review security advisories
- Monitor error logs
- Backup database
- Review analytics

### Updates

```bash
# Update dependencies
npm update
npm audit fix

# Deploy
vercel --prod
```

## Support Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Railway Documentation](https://docs.railway.app)
- [Render Documentation](https://render.com/docs)

---

Congratulations! Your Portfolio + Blog CMS is now live! 🎉
