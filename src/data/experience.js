// Work history, education, and certifications displayed on Home, About, and Experience pages.

export const EXPERIENCE = [
  {
    id: 'tavogrid-studio',
    company: 'Independent Practice / TavoGrid Partner',
    role: 'Principal Frontend & Full-Stack Engineer',
    type: 'Independent',
    period: '2024 — Present',
    location: 'Bengaluru / Remote',
    description:
      'Partnering with early-stage founders and design agencies to ship Next.js web applications, modular design systems, and high-craft marketing architecture from zero to launch.',
    highlights: [
      'Delivered 12+ production web apps and component libraries with 95+ Lighthouse scores.',
      'Led architecture audits that reduced client bundle sizes by an average of 42%.',
      'Built reusable Swiss-editorial templates and design tooling for commercial release.',
    ],
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'CSS Architecture'],
  },
  {
    id: 'kinetik-financial',
    company: 'Kinetik Financial Technologies',
    role: 'Staff Frontend Engineer',
    type: 'Full-Time',
    period: '2022 — 2024',
    location: 'Bengaluru, India',
    description:
      'Owned frontend architecture for the real-time merchant telemetry suite and led a team of four engineers building shared UI infrastructure.',
    highlights: [
      'Architected a streaming ledger dashboard handling 140K+ events/sec smoothly.',
      'Authored the company-wide accessible component library adopted across 6 products.',
      'Established automated visual regression and performance budgets in CI.',
    ],
    tech: ['React', 'Next.js', 'WebSockets', 'Redis', 'Playwright'],
  },
  {
    id: 'verve-digital',
    company: 'Verve Digital Craft',
    role: 'Senior Creative Developer',
    type: 'Full-Time',
    period: '2020 — 2022',
    location: 'Mumbai / Hybrid',
    description:
      'Collaborated directly with art directors and brand designers to translate editorial layouts into fast, responsive digital flagships and headless storefronts.',
    highlights: [
      'Shipped 9 award-recognized brand sites and e-commerce builds for global clients.',
      'Built custom scroll choreography and micro-interaction libraries with zero heavy dependencies.',
      'Mentored junior developers on semantic HTML, accessibility, and CSS layout craft.',
    ],
    tech: ['JavaScript', 'React', 'Next.js', 'Sanity CMS', 'Stripe'],
  },
  {
    id: 'northstar-labs',
    company: 'Northstar Product Labs',
    role: 'Full-Stack Web Developer',
    type: 'Full-Time',
    period: '2019 — 2020',
    location: 'Pune, India',
    description:
      'Developed REST APIs, internal analytics dashboards, and customer onboarding flows for B2B SaaS products.',
    highlights: [
      'Designed PostgreSQL schemas and Node.js services for multi-tenant workspaces.',
      'Refactored legacy jQuery views into modular React interfaces.',
    ],
    tech: ['Node.js', 'Express', 'PostgreSQL', 'React', 'Docker'],
  },
];

export const EDUCATION = [
  {
    institution: 'National Institute of Technology Karnataka',
    degree: 'B.Tech in Computer Science & Engineering',
    period: '2015 — 2019',
    details: 'Focused on human-computer interaction, distributed systems, and web engineering.',
  },
  {
    institution: 'Swiss Typography & Grid Systems Workshop',
    degree: 'Editorial Layout & Digital Typography Intensive',
    period: '2021',
    details: 'Deep-dive into modernist typographic hierarchy, modular scales, and grid discipline.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Web Accessibility Specialist (WAS) Prep & WAI-ARIA Practice',
    issuer: 'IAAP Curriculum',
    year: '2025',
  },
  {
    title: 'AWS Certified Developer — Associate',
    issuer: 'Amazon Web Services',
    year: '2024',
  },
  {
    title: 'Performance Engineering for Modern Web Apps',
    issuer: 'Frontend Masters',
    year: '2023',
  },
];
