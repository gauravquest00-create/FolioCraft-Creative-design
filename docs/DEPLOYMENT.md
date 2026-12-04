FolioCraft — Deployment Guide

This guide walks you through verifying your production build locally and deploying FolioCraft — Creative Edition to Vercel, Netlify, or your own Node.js VPS.

1. Pre-Deployment Checklist

Before pushing to production, complete these checks:

Test the production build locally:

npm install
npm run build
npm run start


Confirm npm run build finishes with zero errors and preview http://localhost:3000.

Verify your content & branding:

All demo text in src/data/*.js is replaced with your real profile, projects, and experience.

Your favicon/logo exists at public/logo.png and your personal/project visuals are inside public/images/.

Set your live domain for SEO & link previews (src/app/layout.js):
Add metadataBase inside export const metadata:

export const metadata = {
  metadataBase: new URL('https://yourdomain.com'),
  // ...existing title, description, icons, openGraph, twitter
};


Verify live external links & Contact Form:

External links (Socials, Resume PDF, Project Live/Source links, mailto:) are enabled (see docs/CUSTOMIZATION.md).

PORTFOLIO.googleSheetWebAppUrl in src/data/portfolio.js points to your deployed Apps Script /exec URL (see docs/CONTACT-FORM-SETUP.md).

2. Option A: Deploy to Vercel (Recommended)

Vercel is built by the creators of Next.js and requires zero custom configuration.

Step 1: Push Your Project to GitHub

Initialize Git in your project root and push to a new GitHub repository:

git init
git add .
git commit -m "Initial FolioCraft portfolio build"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main


Step 2: Import into Vercel

Go to vercel.com/new and sign in with GitHub.

Select your portfolio repository and click Import.

Keep the auto-detected settings:

Framework Preset: Next.js

Root Directory: ./ (if your repo has a subfolder, select the folder containing package.json)

Build Command: npm run build

Output Directory: .next (default)

Click Deploy. Your site will be live on a *.vercel.app URL in ~1 minute.

Step 3: Connect a Custom Domain (Optional)

In your Vercel project dashboard, open Settings → Domains.

Add your domain (e.g., yourdomain.com) and follow the DNS A / CNAME instructions provided by Vercel.

SSL/HTTPS is provisioned automatically. Every future git push to main automatically rebuilds and redeploys your site.

3. Option B: Deploy to Netlify

Push your project to GitHub, GitLab, or Bitbucket.

Log in to app.netlify.com and click Add new site → Import an existing project.

Select your repository and confirm the build settings:

Build command: npm run build

Publish directory: .next (Netlify automatically enables the official Next.js Runtime)

Click Deploy site.

Under Domain management, connect your custom domain and enable automatic HTTPS.

4. Option C: Self-Hosted Node.js Server / VPS

Use this option if you are deploying to DigitalOcean, Hostinger VPS, AWS EC2, or a custom Linux server.

Requirements

Node.js 18.17+ installed on the server

PM2 (process manager) installed globally: npm install -g pm2

Build & Start

git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO
npm install
npm run build
pm2 start npm --name "foliocraft" -- start
pm2 save
pm2 startup


The Next.js production server runs on port 3000 by default (override with PORT=8080). Point your Nginx or Caddy reverse proxy to http://127.0.0.1:3000 with HTTPS enabled (e.g., via Certbot).

5. Post-Deployment Verification

After your site is live, run a quick 2-minute check:

[ ] All 7 routes load cleanly: /, /about, /projects, /projects/<slug>, /experience, /contact, and /any-invalid-url (custom 404).

[ ] Theme toggle works: Switch Light/Dark in the Navbar and reload the page to confirm localStorage persistence with no color flash.

[ ] Projects filter & search work: Test category tabs and keyword search on /projects.

[ ] Favicon & social previews: Confirm logo.png appears in the browser tab next to the page title.

[ ] Live contact form test: Submit a test inquiry on /contact and confirm the new row appears in your Google Sheet Inquiries tab.

6. Deployment Troubleshooting

Build fails with Node.js version error: Ensure your hosting provider is configured to use Node.js 18.x or 20.x (set in Vercel under Settings → General → Node.js Version).

Build fails with PostCSS configuration must export a plugins key: Confirm postcss.config.js is committed in the project root with module.exports = { plugins: {} };.

404 on images after deploy: Remember Linux servers (Vercel/Netlify) are case-sensitive. Make sure filenames in public/images/ match the exact casing in src/data/portfolio.js and src/data/projects.js (e.g., logo.png vs Logo.PNG).