# Selinova Tech · NexusMarket

> Professioneller Marktplatz zum Kaufen und Mieten von Webseiten, SaaS-Produkten, Apps und digitalen Assets

**📍 Live:** https://selinova-tech-at-s-projects.vercel.app  
**🚀 Vercel Project:** [project-smeqz](https://vercel.com/selinova-tech-at-s-projects/project-smeqz)

---

## 🎯 Key Features

✅ **React Mainboard** – Dynamic listings with filters and campaigns  
✅ **18 Interactive Demos** – AETHER Music Studio, Dönero App, Fitness, Real Estate, and more  
✅ **Complete Contracts** – Offer sheets, purchase agreements, rental agreements, NDAs  
✅ **Admin Panel** – Protected dashboard for inquiries & contract generation  
✅ **Business Cards** – 90x55mm with QR codes to all subpages (print-ready)  
✅ **Multi-Domain Support** – All subpages with future domain titles  
✅ **Konami Code** – Secret admin access (↑↑↓↓←→←→BA)  
✅ **DSGVO Compliant** – Privacy policy on every page  

---

## 🚀 Quick Start

### Local Development
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # Production build
npm run lint       # Run ESLint
npm run preview    # Preview production build
```

### Deployment (Automatic)
Every push to `main` automatically deploys to Vercel:
1. GitHub triggers Vercel webhook
2. `npm run build` executes
3. App deployed to CDN
4. Live within seconds

---

## 📦 Tech Stack

| Component | Technology |
|-----------|------------|
| **Framework** | React 19 + TypeScript |
| **Build Tool** | Vite 6 |
| **Styling** | Tailwind CSS 3 |
| **Routing** | React Router 7 |
| **PDF Generation** | jsPDF |
| **Icons** | Lucide React |
| **QR Code** | QRCode.js |
| **Hosting** | Vercel (Free Hobby Plan) |

---

## 📁 Project Structure

```
.
├── src/                      # React App (components, pages, types)
├── public/
│   ├── demos/               # 18 interactive HTML demos
│   └── images/              # Product images
├── designs/                 # Static HTML files (sovereign versions)
│   ├── unterseite*.html     # Subpages (1-16)
│   ├── admin-login.html
│   ├── admin-panel.html
│   ├── visitenkarte.html    # Business cards
│   └── logos/               # SVG logos (16 designs)
├── index.html               # Vite SPA entry point
├── package.json             # Build script with designs/ copy
├── vercel.json              # Deployment config
├── .vercelignore            # Build ignore rules
├── README_DEPLOYMENT.md     # Deployment guide
├── BUILD_OPTIMIZATION.md    # Performance & security
└── vite.config.ts           # Vite configuration
```

---

## 🔐 Security & Performance

### Security Headers ✅
```
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
Strict-Transport-Security: max-age=31536000
```

### Caching Strategy ✅
| Resource | Duration |
|----------|----------|
| HTML | No cache (always fresh) |
| JS/CSS | 1 year (content-hashed) |
| Images | 7 days |
| Demos/Designs | 1 hour |

### Performance ✅
- Global CDN (Vercel Edge Network)
- Automatic HTTP/2
- Gzip compression enabled
- ~150KB bundle size (gzipped)

---

## 📋 Admin Access

### Static Version
- URL: `/designs/admin-login.html`

### React Version
- URL: `/admin` (login required)

**Credentials** (Base64-obfuscated in HTML):
- Username: `fero1160?!`
- Password: `selina192338`

---

## 💼 Contract Generation

All contracts generated client-side with **jsPDF** include:
- ✅ Exact total price for asset
- ✅ 50% on contract + 50% on handover
- ✅ Asset-specific descriptions
- ✅ Domain transfer clauses
- ✅ Company logo & compliance data
- ✅ DSGVO compliant

---

## 🔄 Automatic Deployment

**Workflow:**
```
Git push to main
    ↓
GitHub webhook triggers Vercel
    ↓
Vercel runs: npm install && npm run build
    ↓
Build copies designs/ to dist/
    ↓
Deploy to global CDN
    ↓
Live at: https://selinova-tech-at-s-projects.vercel.app
    ↓
GitHub shows deployment status ✅
```

---

## ⚙️ Build Process

The build script in `package.json`:
1. **TypeScript Compilation:** `tsc -b` (type checking)
2. **Vite Build:** `vite build` (bundle & minify)
3. **Copy Assets:** `designs/` → `dist/designs/`

**Key Files:**
- `vercel.json` – SPA routing + security headers
- `.vercelignore` – Preserves all media assets
- `package.json` – Build script with asset copy

---

## 🆘 Troubleshooting

### Build Fails
```bash
# 1. Check Vercel logs: Dashboard → Deployments → Failed build
# 2. Test locally:
npm install
npm run build
```

### Images Not Showing
- ✅ Verify `.vercelignore` doesn't block `*.png`, `*.svg`, `*.jpg`, `*.webp`
- ✅ Ensure `designs/` folder is committed to git
- ✅ Check Vercel build log for warnings

### Env Variables Not Working
1. Add in Vercel Dashboard: **Settings** → **Environment Variables**
2. Variables must start with `VITE_` to expose to client
3. Redeploy the project

### Local Dev Issues
```bash
# Kill existing process & restart
npx lsof -i :5173
kill -9 <PID>

npm run dev
```

---

## 📚 Documentation

- **[Deployment Guide](./README_DEPLOYMENT.md)** – Detailed deployment instructions
- **[Build Optimization](./BUILD_OPTIMIZATION.md)** – Performance & security checklist
- **[Vercel Docs](https://vercel.com/docs)** – Official Vercel documentation
- **[Vite Docs](https://vitejs.dev)** – Official Vite documentation
- **[React Docs](https://react.dev)** – Official React documentation

---

## 📊 Project Status

| Aspect | Status |
|--------|--------|
| **GitHub Repo** | ✅ Fully configured |
| **Vercel Deployment** | ✅ Live & auto-deploying |
| **Security Headers** | ✅ All implemented |
| **Performance** | ✅ Optimized |
| **Documentation** | ✅ Complete |
| **Admin Access** | ✅ Available |
| **Contract System** | ✅ Production-ready |

---

## 🤝 Development Workflow

### Making Changes
```bash
git checkout -b feature/your-feature
# Make changes
npm run lint    # Check code
npm run build   # Test build
git add .
git commit -m "feat: your feature"
git push origin feature/your-feature
# Open Pull Request
```

### Monitoring Deployments
1. Push to `main`
2. Check GitHub Actions / Vercel status
3. Visit live URL to verify
4. Check Vercel Analytics for performance

---

## 📄 License

MIT © Selinova Tech 2026

---

**Status:** ✅ Production Ready  
**Vercel Project:** [project-smeqz](https://vercel.com/selinova-tech-at-s-projects/project-smeqz)  
**Last Updated:** 2026-06-06  
**Support:** [GitHub Issues](https://github.com/harthmannjosef-sketch/SELINOVA-TECH-AT/issues)
