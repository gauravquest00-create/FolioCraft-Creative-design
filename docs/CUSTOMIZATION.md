FolioCraft — Customization Guide

FolioCraft — Creative Edition is engineered so you can personalize nearly your entire portfolio by editing files inside src/data/, public/, and src/styles/variables.css—without rewriting page layouts.

1. Profile, Bio, Availability & SEO (src/data/portfolio.js)

Open src/data/portfolio.js and update the PORTFOLIO object:

Identity: brandName, monogram, name, firstName, role, introLabel, headline, shortBio, extendedStory.

Location & Availability: Update location and availability (available: true shows the green status dot; available: false switches it to the accent dot).

Metrics: Edit the 4 stat cards in metrics (value and label).

SEO Metadata: Update seo.siteName, seo.defaultTitle, seo.titleTemplate, seo.description, and seo.creator.

2. Images, Logo & Browser Favicon (public/)

2.1 Browser Tab Favicon & Share Icon

Place your square logo image at public/logo.png (recommended 512×512 PNG).

src/app/layout.js is already wired to /logo.png for the browser tab icon, Apple touch icon, and OpenGraph/Twitter previews.

For production social previews, add your live domain in src/app/layout.js:

export const metadata = {
  metadataBase: new URL('https://yourdomain.com'),
  // ...
};


2.2 Profile Photo & Project Visuals

Drop your images (.jpg, .png, .webp, or .svg) into public/images/.

Update profileImage in src/data/portfolio.js (e.g. '/images/my-photo.jpg').

Update image and gallery[].src for each entry in src/data/projects.js.

3. Projects & Case Studies (src/data/projects.js)

Edit the PROJECTS array in src/data/projects.js:

Featured Home Grid: Set featured: true on up to 4 projects to show them in the asymmetric Selected Work grid on the Home page.

Automatic Category Tabs: The filter tabs on /projects (All, Design Systems, SaaS, Frontend, Full-Stack, etc.) are generated automatically from the unique category strings in PROJECTS.

URL Slug: Each project's slug becomes its detail route: /projects/<slug> (e.g. /projects/meridian-design-system).

Gallery: Add or remove { src, caption } items inside gallery. Leave gallery: [] to hide the gallery section on a project page.

4. Experience, Skills, Services, Testimonials & Navigation

Work History, Education & Certifications (src/data/experience.js): Edit EXPERIENCE, EDUCATION, and CERTIFICATIONS. The Home page shows the first 3 entries from EXPERIENCE; /experience shows all of them.

Skills (src/data/skills.js): Edit SKILL_GROUPS to add or rename categories and skill tags.

Services (src/data/services.js): Edit SERVICES (title, summary, deliverables, timeline).

Testimonials (src/data/testimonials.js): Edit TESTIMONIALS. To hide the Testimonials section completely on the Home page, set:

export const TESTIMONIALS = [];


Navigation (src/data/navigation.js): Edit NAV_LINKS (header & mobile drawer) and FOOTER_LINKS.

5. How to Enable All Live External Links (Step-by-Step)

By default, FolioCraft ships in preview mode: external links (Socials, Resume PDF, Live Site, Source Code, Email) stay inert (href="#") and trigger the "Demo link — disabled in preview" toast. Follow these 4 steps to make every link live.

Step 5.1: Enable Social Links (GitHub, LinkedIn, X, Dribbble)

Open src/data/portfolio.js and replace '#' with your real https:// URLs:

socialLinks: [
  { label: 'GitHub', handle: '@yourhandle', href: 'https://github.com/yourhandle', icon: 'github' },
  { label: 'LinkedIn', handle: 'in/yourhandle', href: 'https://www.linkedin.com/in/yourhandle', icon: 'linkedin' },
  { label: 'X / Twitter', handle: '@yourhandle', href: 'https://x.com/yourhandle', icon: 'twitter' },
  { label: 'Dribbble', handle: 'yourhandle', href: 'https://dribbble.com/yourhandle', icon: 'dribbble' },
],


Update src/components/common/SocialLinks.jsx so any real URL opens in a new tab while '#' stays in preview mode:

'use client';

import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useDemoLink } from '@/hooks/useDemoLink';

export default function SocialLinks({ showHandles = false, className = '' }) {
  const { handleDemoClick } = useDemoLink();

  return (
    <div className={`social-links ${className}`.trim()}>
      {PORTFOLIO.socialLinks.map((item) => {
        const isLiveUrl = Boolean(item.href && item.href.trim() !== '' && item.href.trim() !== '#');

        return (
          <a
            key={item.label}
            href={isLiveUrl ? item.href : '#'}
            target={isLiveUrl ? '_blank' : undefined}
            rel={isLiveUrl ? 'noopener noreferrer' : undefined}
            className="social-link"
            onClick={isLiveUrl ? undefined : handleDemoClick}
            aria-label={isLiveUrl ? item.label : `${item.label} (preview link)`}
          >
            <span>{showHandles ? `${item.label} (${item.handle})` : item.label}</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}


Step 5.2: Enable the Resume PDF Button

Place your PDF file at public/resume.pdf.

In src/data/portfolio.js, set:

resumeUrl: '/resume.pdf',


In src/app/about/page.js and src/app/experience/page.js, replace <Button demoLink variant="primary"> with a real download/open link:

<a
  href={PORTFOLIO.resumeUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="btn btn--primary"
>
  <FileText size={15} aria-hidden="true" />
  <span>Download Resume (PDF)</span>
</a>


Step 5.3: Enable Project Live Site & Source Code Links

In src/data/projects.js, replace liveUrl: '#' and sourceUrl: '#' with your real deployment and GitHub URLs.

In src/app/projects/[slug]/page.js, replace the two <Button demoLink ...> buttons with:

{project.liveUrl && project.liveUrl !== '#' && (
  <a
    href={project.liveUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="btn btn--primary"
  >
    <ExternalLink size={15} aria-hidden="true" />
    <span>Live Site</span>
  </a>
)}
{project.sourceUrl && project.sourceUrl !== '#' && (
  <a
    href={project.sourceUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="btn btn--secondary"
  >
    <Code2 size={15} aria-hidden="true" />
    <span>Source Code</span>
  </a>
)}


Step 5.4: Enable Direct Email (mailto:) Links

Set your real email in src/data/portfolio.js (email: 'you@yourdomain.com').

Replace href="#" and onClick={handleDemoClick} with href={mailto:${PORTFOLIO.email}} in:

src/components/layout/Footer.jsx

src/components/home/ContactCTA.jsx

src/app/contact/page.js (replace <Button demoLink variant="ghost"> with <a href={mailto:${PORTFOLIO.email}} className="btn btn--ghost">)

6. Colors, Typography Scale & Layout Width (src/styles/variables.css)

All visual tokens live in src/styles/variables.css:

Light Theme: Edit --color-bg, --color-surface, --color-ink, --color-muted, --color-border, and --color-accent under :root.

Dark Theme: Edit the matching variables under [data-theme='dark'].

Layout Width: Adjust --container-max (currently 97% for wide editorial layout; change to 1200px or 1280px if you prefer a centered boxed width).

Fonts: Fonts (Syne, Plus Jakarta Sans, JetBrains Mono) are configured via next/font/google in src/app/layout.js.

7. Scroll Animations (src/components/common/Reveal.jsx & src/styles/animations.css)

Every section uses the reusable <Reveal> wrapper with supported variants:

variant="up" (default subtle rise)

variant="left" / variant="right" (directional slide)

variant="scale" (soft zoom-in)

variant="clip" (editorial scale/rise)

immediate (use on above-the-fold Hero elements so they never wait for scroll intersection)

Users with prefers-reduced-motion: reduce enabled automatically see static, instant content with zero motion.

8. Contact Form & Google Sheets Webhook

Deploy scripts/google-sheets-apps-script.js as a Google Apps Script Web App (Execute as: Me, Who has access: Anyone).

Copy the generated /exec URL (https://script.google.com/macros/s/.../exec).

Paste it into PORTFOLIO.googleSheetWebAppUrl in src/data/portfolio.js.

See docs/CONTACT-FORM-SETUP.md for the full step-by-step walkthrough.