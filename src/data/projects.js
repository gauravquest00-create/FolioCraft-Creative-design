// Portfolio case studies and project metadata.
// Categories used in the /projects filter bar are derived automatically from this array.

export const PROJECTS = [
  {
    slug: 'meridian-design-system',
    title: 'Meridian Design System',
    shortDescription:
      'Multi-brand token architecture and zero-runtime component workspace serving four product squads.',
    overview:
      'Meridian was built to unify four fragmented web applications under a single Swiss-grid design language. The system pairs CSS custom properties with accessible React primitives and automated visual regression checks.',
    problem:
      'Product teams were shipping inconsistent spacing, duplicated modals, and incompatible color tokens across four repositories, slowing down UI releases by nearly two weeks per sprint.',
    solution:
      'Designed a layered token pipeline (core, semantic, component) compiled straight to plain CSS variables, paired with a lightweight interactive documentation studio and strict keyboard-navigation primitives.',
    objectives: [
      'Eliminate duplicate CSS bundles across four customer-facing apps',
      'Achieve WCAG AAA contrast compliance in both light and dark modes',
      'Cut new feature UI implementation time by at least 40%',
    ],
    features: [
      '48 accessible primitives with zero third-party UI runtime dependencies',
      'Automated light/dark token compilation with instant CSS variable switching',
      'Live token inspector and interactive spacing/typography scale reference',
      'Strict bundle budget under 14 KB gzipped for core layout primitives',
    ],
    category: 'Design Systems',
    stack: ['Next.js', 'React', 'CSS Modules', 'Node.js', 'Playwright'],
    year: '2026',
    role: 'Lead Frontend Architect',
    client: 'Meridian Labs',
    featured: true,
    image: '/images/project-meridian.svg',
    gallery: [
      { src: '/images/gallery-1.svg', caption: '12-column editorial grid spec and semantic color tokens' },
      { src: '/images/gallery-2.svg', caption: 'Core Web Vitals and zero-layout-shift benchmark results' },
    ],
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    slug: 'kinetik-telemetry-ledger',
    title: 'Kinetik Telemetry Ledger',
    shortDescription:
      'High-frequency financial observability console built for sub-20ms streaming event inspection.',
    overview:
      'Kinetik gives infrastructure engineers real-time visibility into payment ledger throughput, webhook retries, and regional latency anomalies without locking up the browser main thread.',
    problem:
      'Existing dashboards stalled when rendering more than 5,000 live transaction events per minute, forcing on-call engineers back to raw terminal logs during incidents.',
    solution:
      'Engineered a virtualized stream table backed by WebSocket batching, ring-buffer state management, and crisp canvas sparklines that hold a steady 60fps under heavy bursts.',
    objectives: [
      'Render 100k+ rolling telemetry events with zero dropped frames',
      'Surface P99 latency regressions within 2 seconds of anomaly detection',
      'Provide keyboard-first filtering for incident response workflows',
    ],
    features: [
      'Windowed event stream with instant regex and status-code filtering',
      'Sub-second WebSocket reconnection and gap backfill indicator',
      'Exportable incident snapshots in JSON and CSV formats',
      'High-contrast dark mode tuned for low-light operations rooms',
    ],
    category: 'SaaS',
    stack: ['Next.js', 'WebSockets', 'PostgreSQL', 'Redis', 'Canvas API'],
    year: '2026',
    role: 'Principal Full-Stack Engineer',
    client: 'Kinetik Financial',
    featured: true,
    image: '/images/project-kinetik.svg',
    gallery: [
      { src: '/images/gallery-2.svg', caption: 'Latency benchmark and frame-timing verification' },
      { src: '/images/gallery-1.svg', caption: 'Modular panel grid and alert hierarchy' },
    ],
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    slug: 'verve-atelier-commerce',
    title: 'Verve Atelier Storefront',
    shortDescription:
      'Editorial headless storefront for an independent industrial design house with sub-second page transitions.',
    overview:
      'Verve Atelier needed an online flagship that felt like a printed monograph rather than a generic e-commerce template—combining oversized typography, crisp product photography, and instant cart updates.',
    problem:
      'Their previous monolithic storefront suffered from a 4.6-second mobile LCP and a rigid template that flattened the brand’s architectural aesthetic.',
    solution:
      'Rebuilt the storefront on Next.js App Router with static-first product routes, optimistic cart drawers, and an asymmetric editorial grid that boosted mobile checkout conversion by 38%.',
    objectives: [
      'Bring mobile Largest Contentful Paint under 1.2 seconds globally',
      'Create a magazine-grade editorial lookbook integrated with live inventory',
      'Streamline checkout into a single distraction-free flow',
    ],
    features: [
      'Asymmetric editorial product grids with instant variant switching',
      'Optimistic slide-over bag drawer with zero full-page reloads',
      'Multi-currency pricing and localized shipping estimates',
      'CMS-driven lookbook stories linked directly to live SKUs',
    ],
    category: 'Frontend',
    stack: ['Next.js', 'React', 'Stripe', 'Sanity CMS', 'Plain CSS'],
    year: '2025',
    role: 'Creative Technologist',
    client: 'Verve Atelier',
    featured: true,
    image: '/images/project-verve.svg',
    gallery: [
      { src: '/images/gallery-1.svg', caption: 'Editorial storefront grid and callout structure' },
      { src: '/images/gallery-2.svg', caption: 'Lighthouse performance and CLS audit scores' },
    ],
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    slug: 'monolith-developer-portal',
    title: 'Monolith API Portal',
    shortDescription:
      'Interactive API documentation hub, live request playground, and SDK generator for developer teams.',
    overview:
      'Monolith consolidates OpenAPI specifications, versioned guides, and runnable HTTP snippets into a fast, keyboard-navigable portal built for backend engineers.',
    problem:
      'Developers spent hours jumping between outdated PDF specs, Postman collections, and scattered GitHub wikis just to authenticate their first webhook.',
    solution:
      'Created a unified docs engine that parses OpenAPI schemas at build time, renders side-by-side request/response panels, and keeps code samples synced with SDK releases.',
    objectives: [
      'Cut time-to-first-API-call from 45 minutes to under 5 minutes',
      'Support instant full-text search across 300+ endpoints',
      'Keep docs versioned cleanly alongside major API releases',
    ],
    features: [
      'Interactive request runner with safe sandbox API keys',
      'Auto-generated cURL, Node.js, and Python copyable snippets',
      'Keyboard shortcut command palette for instant endpoint lookup',
      'Automated broken-link and schema drift validation in CI',
    ],
    category: 'Full-Stack',
    stack: ['Next.js', 'Node.js', 'OpenAPI', 'MDX', 'PostgreSQL'],
    year: '2025',
    role: 'Full-Stack Developer',
    client: 'Monolith Cloud',
    featured: true,
    image: '/images/project-monolith.svg',
    gallery: [
      { src: '/images/gallery-1.svg', caption: 'Three-column API reference architecture' },
      { src: '/images/gallery-2.svg', caption: 'Search latency and static build benchmarks' },
    ],
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    slug: 'solace-spatial-synth',
    title: 'Solace Spatial Synth',
    shortDescription:
      'Browser-based polyphonic synthesizer and step sequencer powered by the Web Audio API.',
    overview:
      'Solace is an experimental creative-coding instrument designed to explore tactile hardware metaphors inside the browser—complete with rotary envelopes, real-time waveform scopes, and MIDI controller support.',
    problem:
      'Most browser audio experiments struggle with clock jitter, sluggish UI controls, and cluttered interfaces that discourage musical play.',
    solution:
      'Implemented a look-ahead audio scheduler paired with custom SVG rotary encoders and an oscilloscope rendered on a dedicated animation loop.',
    objectives: [
      'Maintain rock-solid step sequencing timing with Web Audio look-ahead scheduling',
      'Support Web MIDI hardware controllers out of the box',
      'Allow musicians to share patch presets via compact URL hashes',
    ],
    features: [
      'Dual-oscillator polyphonic synth engine with resonant low-pass filter',
      '16-step sequencer with per-step velocity and probability controls',
      'Real-time 60fps canvas waveform visualizer',
      'Shareable preset links with zero backend storage required',
    ],
    category: 'Frontend',
    stack: ['React', 'Web Audio API', 'Web MIDI', 'Canvas API', 'Plain CSS'],
    year: '2024',
    role: 'Creator & Engineer',
    client: 'Independent Lab',
    featured: false,
    image: '/images/project-solace.svg',
    gallery: [
      { src: '/images/gallery-1.svg', caption: 'Instrument panel grid and modular controls' },
      { src: '/images/gallery-2.svg', caption: 'Audio thread stability and render metrics' },
    ],
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    slug: 'cadence-release-orchestrator',
    title: 'Cadence Ops Console',
    shortDescription:
      'Deployment pipeline orchestrator with canary health telemetry and 400ms instant rollback snapshots.',
    overview:
      'Cadence helps mid-size engineering organizations standardize multi-region deployments, preview environments, and audit trails without maintaining brittle bash scripts.',
    problem:
      'Release engineers lacked a single view of staging health, feature-flag state, and rollback readiness across microservices.',
    solution:
      'Built a clean operational control plane integrating GitHub webhooks, deployment health checks, and one-click snapshot restoration.',
    objectives: [
      'Unify deployment logs and canary metrics into a single scannable timeline',
      'Reduce mean time to recovery (MTTR) during bad releases to under 60 seconds',
      'Provide role-based release approvals with immutable audit logs',
    ],
    features: [
      'Live deployment stage timeline with streaming build output',
      'Automated canary health checks against error-rate thresholds',
      'Instant rollback to any verified prior build artifact',
      'Slack and webhook notifications for production release events',
    ],
    category: 'Full-Stack',
    stack: ['Next.js', 'Node.js', 'Docker', 'PostgreSQL', 'GraphQL'],
    year: '2024',
    role: 'Senior Full-Stack Engineer',
    client: 'Cadence Systems',
    featured: false,
    image: '/images/project-cadence.svg',
    gallery: [
      { src: '/images/gallery-2.svg', caption: 'Pipeline telemetry and release verification' },
      { src: '/images/gallery-1.svg', caption: 'Operational layout and status hierarchy' },
    ],
    liveUrl: '#',
    sourceUrl: '#',
  },
];

export function getProjectCategories() {
  const unique = Array.from(new Set(PROJECTS.map((project) => project.category)));
  return ['All', ...unique];
}

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug) || null;
}

export function getAdjacentProjects(slug) {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index === -1) return { prev: null, next: null };

  return {
    prev: index > 0 ? PROJECTS[index - 1] : null,
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null,
  };
}
