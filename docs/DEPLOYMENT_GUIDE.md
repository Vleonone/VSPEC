# VSPEC Deployment Guide

> Step-by-step guide to deploy VSPEC to production

## 🚀 Quick Deployment

### Prerequisites

- Node.js 18+ installed
- Git repository
- Vercel account (or similar hosting)

### 1. Build the Project

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Preview build locally
npm run preview
```

### 2. Deploy to Vercel

#### Option A: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

#### Option B: Deploy via GitHub Integration

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Configure build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click "Deploy"

### 3. Environment Variables

Create `.env` file for local development:

```bash
# API Configuration (if needed)
VITE_API_URL=https://api.vspec.app

# VDID Configuration
VITE_VDID_CLIENT_ID=your_client_id
VITE_VDID_REDIRECT_URI=https://vspec.app/callback

# Analytics (optional)
VITE_ANALYTICS_ID=your_analytics_id
```

Add these in Vercel dashboard under "Environment Variables".

---

## 🔧 Build Configuration

### Vite Configuration

The project uses Vite as the build tool. Configuration is in `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
  }
})
```

### Tailwind CSS v4

Tailwind CSS v4 uses a new CSS-first approach. No `tailwind.config.js` needed.

Configuration is in `/src/styles/theme.css`.

---

## 🌐 Custom Domain

### Add Custom Domain in Vercel

1. Go to Project Settings → Domains
2. Add your domain (e.g., `vspec.app`)
3. Configure DNS records:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

4. Wait for DNS propagation (5-10 minutes)
5. Vercel automatically provisions SSL certificate

---

## 📊 Performance Optimization

### Build Optimizations

1. **Code Splitting** - Automatic via Vite
2. **Tree Shaking** - Removes unused code
3. **Minification** - Terser minification
4. **Compression** - Gzip/Brotli compression

### CDN Configuration

Vercel automatically configures:
- Global CDN distribution
- Edge caching
- HTTP/2
- Auto HTTPS

---

## 🔍 Monitoring

### Vercel Analytics

Enable in Vercel dashboard:
- Web Vitals monitoring
- Real User Monitoring (RUM)
- Performance insights

### Error Tracking (Optional)

Add Sentry for error tracking:

```bash
npm install @sentry/react
```

Configure in `src/main.tsx`:

```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: import.meta.env.MODE,
});
```

---

## 🔐 Security Checklist

- ✅ HTTPS enforced (automatic with Vercel)
- ✅ Environment variables configured
- ✅ API keys not in source code
- ✅ Content Security Policy headers
- ✅ CORS configured properly

---

## 🚨 Troubleshooting

### Build Fails

```bash
# Clear cache
rm -rf node_modules dist
npm install
npm run build
```

### Blank Page After Deploy

Check:
1. Console for JavaScript errors
2. Environment variables are set
3. Base URL is correct in router
4. Build output includes `index.html`

### Slow Loading

1. Check bundle size: `npm run build`
2. Enable code splitting
3. Lazy load heavy components
4. Optimize images

---

## 📚 Additional Resources

- [Vite Deployment](https://vitejs.dev/guide/static-deploy.html)
- [Vercel Documentation](https://vercel.com/docs)
- [React Router Deployment](https://reactrouter.com/en/main/guides/deploying)

---

**Deployment Checklist:**
- ✅ Build passes locally
- ✅ Environment variables configured
- ✅ Custom domain added
- ✅ SSL certificate active
- ✅ Analytics enabled
- ✅ Error tracking configured (optional)
