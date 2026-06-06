# 🚀 Vercel Deployment Guide

## Quick Start

### Prerequisites
- GitHub Account
- Vercel Account (free tier supported)
- This repository connected to Vercel

### Step-by-Step Deployment

#### 1. Connect GitHub Repository to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New"** → **"Project"**
3. Click **"Import Git Repository"**
4. Select **GitHub** and authenticate
5. Search for `SELINOVA-TECH-AT`
6. Click **"Import"**

#### 2. Configure Project Settings

**Framework:** Vite (auto-detected)
**Build Command:** `npm run build`
**Output Directory:** `dist`
**Install Command:** `npm install`

#### 3. Environment Variables (Optional)

In Vercel Dashboard:
1. Go to **Settings** → **Environment Variables**
2. Add the following:

```
VITE_API_URL = https://api.selinova-tech-at-s-projects.vercel.app
```

See `.env.example` for more options.

#### 4. Deploy

Click **"Deploy"** button. Vercel will:
- Install dependencies (`npm install`)
- Build project (`npm run build`)
- Deploy to CDN
- Generate URL: `https://selinova-tech-at-s-projects.vercel.app`

---

## 📋 What's Configured

### Build Configuration (`vercel.json`)
✅ Vite framework detected
✅ SPA routing (all paths → `/index.html`)
✅ Static asset caching
✅ Security headers enabled

### Security Headers
- `X-Content-Type-Options: nosniff` - Prevents MIME type sniffing
- `X-Frame-Options: SAMEORIGIN` - Clickjacking protection
- `X-XSS-Protection: 1; mode=block` - XSS protection
- `Referrer-Policy: strict-origin-when-cross-origin` - Referrer control
- `Permissions-Policy: geolocation=(), microphone=(), camera=()` - Disable unnecessary APIs

### Ignored Files (`.vercelignore`)
✅ Node modules (reinstalled)
✅ Build artifacts (rebuilt)
✅ Development files
❌ NOT ignored: `/designs`, `/public`, `/src`, all HTML/images

### Asset Caching
- `/public/images/*` → 7 days cache
- `/designs/*` → 1 hour cache
- `/demos/*` → 1 hour cache

---

## 🔄 Automatic Deployments

Every time you push to `main`:
1. Vercel triggers build
2. GitHub shows status check
3. Auto-preview URL generated
4. Deployment to production (if all checks pass)

## 🎯 Pricing (Hobby Plan - FREE)

✅ Unlimited deployments
✅ Automatic SSL/HTTPS
✅ Global CDN
✅ Custom domains
✅ Built-in analytics
❌ No paid features needed

---

## 🆘 Troubleshooting

### Build Fails
1. Check **Deployments** tab in Vercel
2. Click failing deployment
3. View **Build Logs**
4. Common issues:
   - Missing dependencies → Run `npm install` locally
   - Build errors → Run `npm run build` locally to test

### Page Shows 404
1. Vercel deployed correctly but routing issue
2. Solution: `vercel.json` has SPA rewrite already configured
3. Clear browser cache (Ctrl+Shift+Delete)

### Environment Variables Not Working
1. Redeploy after adding variables
2. Check variable names match `VITE_*` format
3. Restart local dev (`npm run dev`)

---

## 📞 Support

- **Vercel Docs:** https://vercel.com/docs
- **Vite Docs:** https://vitejs.dev
- **GitHub Issues:** https://github.com/harthmannjosef-sketch/SELINOVA-TECH-AT/issues

---

## 🔐 Security Checklist

- [x] HTTPS enabled by default
- [x] Security headers configured
- [x] SPA routing protected
- [x] No sensitive data in environment
- [x] `.env` files ignored from git

🎉 **Ready to deploy!**
