# Aiqify Landing Page

Premium public landing page for Aiqify, built with Next.js App Router + TypeScript + Tailwind.

## Correct Vercel Hosting Setup

### 1) Push to GitHub
Push this repository to GitHub/GitLab/Bitbucket.

### 2) Create project in Vercel
1. Go to **Vercel Dashboard** → **Add New Project**.
2. Import this repository.
3. Keep framework preset as **Next.js**.

### 3) Build settings (recommended)
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** leave empty (default Next.js output)
- **Node.js Version:** `20.x` (or newer)

### 4) Environment variables
No required environment variables for this landing page currently.
If you add APIs later, configure them in **Project Settings → Environment Variables**.

### 5) Deploy
Click **Deploy**. Vercel will run:
1. `npm install`
2. `npm run build`
3. serve the Next.js app automatically.

## Local development
```bash
npm install
npm run dev
```

## Production check before deploying
```bash
npm run build
npm run start
```

## Common Vercel issues
- **Install fails (403/registry policy):** this is usually a network/security restriction in the current environment, not a project code issue.
- **Node mismatch:** ensure Vercel uses Node 20+.
- **Wrong output directory:** do not set one manually for standard Next.js apps.
