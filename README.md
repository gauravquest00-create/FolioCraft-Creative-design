FolioCraft — Creative Edition

FolioCraft — Creative Edition is a commercial Swiss-editorial developer portfolio template crafted by TavoGrid. Built with Next.js 14+ (App Router), JavaScript (ES Modules), and plain modular CSS, it pairs modernist typographic discipline with a clean, buyer-friendly architecture where all content lives in src/data/.

Key Features

Swiss-Editorial Design System: Warm paper light theme (#F4F3EF) and deep obsidian dark theme (#111111) with vermilion accents (#D9381E / #E84A2F), 1px hairline borders, a 97% wide editorial grid, and zero generic gradients or glassmorphism.

Zero CSS Framework Overhead: Pure modular CSS (variables.css, reset.css, typography.css, global.css, animations.css, responsive.css) — no Tailwind CSS, no Bootstrap, and no third-party UI libraries.

Refined Fluid Typography: Syne display headings, Plus Jakarta Sans body text, and JetBrains Mono labels/metadata loaded via next/font/google with fluid clamp() scales and safe descender clearance.

SSR-Safe Theme Switching: Clean Light/Dark toggle in the Navbar persisted in localStorage via useTheme with a pre-paint initialization script to prevent color flash on load.

Editorial Scroll Choreography: Custom useScrollReveal (IntersectionObserver + initial viewport detection) and <Reveal> variants (up, left, right, scale, clip, line, immediate), a fixed 2px top scroll-progress bar (useScrollProgress), and full prefers-reduced-motion support.

7 Complete App Router Routes: Home (/), About (/about), Projects (/projects), Dynamic Case Studies (/projects/[slug]), Experience (/experience), Contact (/contact), and Custom Editorial 404 (not-found.js).

Real-Time Project Filtering & Search: Automatic category tabs derived from src/data/projects.js, instant search by project title or tech stack, and a clean empty state with one-click filter reset.

Zero-Backend Google Sheets Contact Form: Client-side validation, autofill-safe spam honeypot, wrong-URL guard, honest unconfigured warning state, and a ready-to-deploy Apps Script webhook (scripts/google-sheets-apps-script.js).

Preview-Safe External Links: Demo links stay inert with a minimal monospace toast ("Demo link — disabled in preview") until replaced with live URLs.

SEO & Branding Ready: Per-route Next.js Metadata API, public/logo.png browser favicon + Apple touch icon + OpenGraph/Twitter share cards, and automatic hiding of the Testimonials section when testimonials.js is empty.

Tech Stack

Layer

Technology

Framework

Next.js 14.2.18 (App Router)

Language

JavaScript (ES Modules — No TypeScript)

Styling

Plain Modular CSS + CSS Custom Properties

Icons

lucide-react

Fonts

Syne, Plus Jakarta Sans, JetBrains Mono (next/font/google)

Contact Backend

Google Sheets + Google Apps Script (doPost(e))

Pages & Routes Overview

Route

Purpose

/

Asymmetric editorial Hero, Selected Work (4-card Swiss grid), About preview + metrics, Categorized Skills, Experience timeline, Services, auto-hiding Testimonials, Contact CTA, and Footer

/about

Full editorial bio, portrait, resume CTA, career journey timeline, education, skills & tools, and contact CTA

/projects

Full project archive with data-driven category filter tabs, live title/tech search, and empty state

/projects/[slug]

Dynamic case study page with metadata strip, hero visual, overview, problem & solution, objectives, key features, stack, gallery, live/source buttons, and Previous/Next navigation (falls back to 404 for invalid slugs)

/experience

Full career timeline with highlights, education history, certifications, skills & tools, and resume CTA

/contact

Validated inquiry form connected to Google Sheets + sidebar with availability, email, location, and social profiles

not-found.js

Custom editorial 404 page with navigation back to Home and Projects

Folder Architecture

foliocraft-creative-edition/
├── public/
│   ├── logo.png                          # Browser tab favicon & OpenGraph icon
│   └── images/                           # Profile photo & project cover/gallery visuals
├── scripts/
│   └── google-sheets-apps-script.js      # Ready-to-deploy Google Apps Script webhook
├── docs/
│   ├── INSTALLATION.md                   # Prerequisites, unzip, local run & troubleshooting
│   ├── CUSTOMIZATION.md                  # Editing data, images, theme & enabling live links
│   ├── CONTACT-FORM-SETUP.md             # Google Sheets + Apps Script setup guide
│   └── DEPLOYMENT.md                     # Vercel, Netlify & Node.js VPS deployment
├── src/
│   ├── app/                              # Next.js App Router pages & root layout
│   ├── components/
│   │   ├── common/                       # Button, Container, Reveal, ThemeToggle, DemoToast, etc.
│   │   ├── layout/                       # Navbar, MobileMenu, Footer, SiteShell
│   │   ├── home/                         # Hero, FeaturedProjects, AboutPreview, Skills, Experience, Services, Testimonials, ContactCTA
│   │   ├── projects/                     # ProjectCard, ProjectGrid, ProjectFilters, ProjectSearch, ProjectGallery
│   │   └── forms/                        # ContactForm (validation + honeypot + Google Sheets)
│   ├── data/                             # Centralized content (edit here to personalize)
│   │   ├── portfolio.js
│   │   ├── projects.js
│   │   ├── experience.js
│   │   ├── skills.js
│   │   ├── services.js
│   │   ├── testimonials.js
│   │   ├── navigation.js
│   │   └── theme.js
│   ├── hooks/                            # useTheme, useScrollProgress, useScrollReveal, useDemoLink
│   └── styles/                           # variables, reset, typography, global, animations, responsive
├── postcss.config.js                     # Isolates project from parent PostCSS configs
├── jsconfig.json                         # `@/*` path alias
├── next.config.mjs                       # Next.js configuration
└── package.json


Quick Start

# 1. Open the unzipped project folder
cd foliocraft-creative-edition

# 2. Install dependencies (Node.js 18.17+ required)
npm install

# 3. Start the development server
npm run dev


Open http://localhost:3000 in your browser.

To test the production build locally:

npm run build
npm run start


Documentation

Full step-by-step guides are included inside docs/:

Installation Guide (docs/INSTALLATION.md) — Unzipping, dependencies, scripts, and local troubleshooting

Customization Guide (docs/CUSTOMIZATION.md) — Updating profile/projects/images, theme tokens, and enabling live external links

Contact Form Setup (docs/CONTACT-FORM-SETUP.md) — Full Google Apps Script code and connecting PORTFOLIO.googleSheetWebAppUrl

Deployment Guide (docs/DEPLOYMENT.md) — Deploying cleanly to Vercel, Netlify, or a self-hosted Node.js VPS

License & Credits

Designed and engineered by TavoGrid — FolioCraft — Creative Edition.