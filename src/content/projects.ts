export type ProjectCategory = 'products' | 'commerce' | 'web' | 'interactive';

export type ProjectImage = {
  base: string;
  width: number;
  height: number;
  alt: string;
};

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  client: string;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  featured?: boolean;
  image: ProjectImage;
};

export const categoryMeta: Record<ProjectCategory, { label: string; shortLabel: string }> = {
  products: { label: 'Products & SaaS', shortLabel: 'Products' },
  commerce: { label: 'POS & Commerce', shortLabel: 'Commerce' },
  web: { label: 'Websites', shortLabel: 'Websites' },
  interactive: { label: 'Interactive & Editorial', shortLabel: 'Interactive' },
};

export const categoryOrder: ProjectCategory[] = ['products', 'commerce', 'web', 'interactive'];

const landscape = { width: 2880, height: 1800 };
const wide = { width: 2880, height: 1624 };

function imageFor(slug: string, alt: string, size = landscape): ProjectImage {
  return { base: `/images/projects/${slug}`, alt, ...size };
}

export const projects: Project[] = [
  {
    slug: 'one-portal-cms',
    name: 'One Portal CMS',
    category: 'products',
    client: 'One Portal',
    featured: true,
    summary: 'A multi-tenant CMS for running many news portals from one admin.',
    overview:
      'One Portal CMS is a multi-tenant publishing system for media teams. Editors manage articles, media, roles, and Notion-synced drafts across several portals.',
    highlights: [
      'Multi-portal article and news management',
      'CDN media library and uploads',
      'Notion content synchronization',
      'Role-based multi-tenant access',
    ],
    stack: ['Next.js', 'Shadcn UI', 'Tailwind CSS', 'TypeScript'],
    liveUrl: 'https://cms.oneportal.id',
    image: imageFor('one-portal-cms', 'One Portal CMS article management dashboard', wide),
  },
  {
    slug: 'one-portal-frontend',
    name: 'One Portal Frontend',
    category: 'products',
    client: 'One Portal',
    summary: 'The reader-facing publishing frontend for news sites on custom domains.',
    overview:
      'The reader-facing side of One Portal renders news and articles across many custom domains. Server-rendered pages, metadata, and caching keep every portal fast and search-friendly.',
    highlights: [
      'Custom domains for every portal',
      'Server-rendered SEO metadata',
      'Responsive reading layouts',
      'High-performance content caching',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'Shadcn UI', 'TypeScript'],
    liveUrl: 'https://oneportal.id',
    image: imageFor('one-portal-frontend', 'One Portal Frontend news and article website', wide),
  },
  {
    slug: 'one-portal-landing-page',
    name: 'One Portal Landing Page',
    category: 'web',
    client: 'One Portal',
    summary: 'A conversion-focused marketing site for the One Portal platform.',
    overview:
      'The One Portal landing page explains a multi-tenant publishing platform through interactive demos. Pricing, testimonials, and focused calls to action guide visitors toward a trial.',
    highlights: [
      'Interactive feature demos',
      'Pricing and plan comparison',
      'Testimonials and social proof',
      'Conversion-focused calls to action',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'Shadcn UI', 'TypeScript'],
    liveUrl: 'https://oneportal.id',
    image: imageFor(
      'one-portal-landing-page',
      'One Portal landing page with pricing and features',
      wide,
    ),
  },
  {
    slug: 'olsera-backoffice',
    name: 'Olsera Backoffice',
    category: 'products',
    client: 'Olsera',
    summary: 'The back office for catalogs, inventory, promos, and online orders.',
    overview:
      'Olsera Backoffice is where merchants configure stores, catalogs, promotions, inventory, and online orders. Dense tables and predictable navigation keep complex daily operations readable.',
    highlights: [
      'Store settings and catalog',
      'Discounts and inventory tracking',
      'Online order monitoring',
      'Mobile app CMS',
    ],
    stack: ['Vue.js', 'Element UI', 'REST API'],
    liveUrl: 'https://dashboardv2.olsera.co.id',
    image: imageFor('olsera-backoffice', 'Olsera Backoffice dashboard with store management tools'),
  },
  {
    slug: 'layangpos-admin',
    name: 'LayangPOS Admin',
    category: 'products',
    client: 'LayangTech',
    summary: 'Internal admin for monitoring stores, subscriptions, and platform analytics.',
    overview:
      'LayangPOS Admin is the internal control room for the LayangPOS platform. It tracks businesses, stores, subscriptions, and activity through clear dashboards and analytics.',
    highlights: [
      'Business and store monitoring',
      'Subscription management',
      'Analytics dashboards',
      'Internal role-based access',
    ],
    stack: ['TypeScript', 'React', 'Chakra UI', 'Elysia JS'],
    image: imageFor('layangpos-admin', 'LayangPOS Admin dashboard with business analytics'),
  },
  {
    slug: 'overtime-tracker',
    name: 'Overtime Tracker',
    category: 'products',
    client: 'Internal tool',
    summary: 'A role-based overtime tracking and approval tool for supervisors.',
    overview:
      'Overtime Tracker replaces spreadsheets with a simple request and approval flow. Employees log extra hours, supervisors review by division, and records stay searchable.',
    highlights: [
      'Employee and division records',
      'Multi-role access control',
      'Request and approval flow',
      'Searchable, exportable logs',
    ],
    stack: ['React', 'Chakra UI', 'Django'],
    image: imageFor('overtime-tracker', 'Overtime Tracker request management dashboard'),
  },
  {
    slug: 'annajah-orphancare',
    name: 'Annajah Orphancare',
    category: 'products',
    client: 'Annajah',
    summary: 'An orphanage management platform for children, donations, events, and reports.',
    overview:
      'Annajah Orphancare gives orphanage teams one place for child records, donations, events, and reports. Administrators and caregivers can update information from web or mobile.',
    highlights: [
      'Child and caregiver records',
      'Donation tracking',
      'Events and activities',
      'Administrator reports',
    ],
    stack: ['Next.js', 'Shadcn UI', 'Spring Boot'],
    liveUrl: 'https://annajah.my.id',
    image: imageFor('annajah-orphancare', 'Annajah Orphancare management dashboard'),
  },
  {
    slug: 'annajah-orphancare-mobile',
    name: 'Annajah Orphancare Mobile',
    category: 'products',
    client: 'Annajah',
    summary: 'A Flutter companion app for caregivers to manage records on the go.',
    overview:
      'A Flutter companion app for the Annajah Orphancare platform. Caregivers check profiles, log activities, and track donations from their phones using the shared API.',
    highlights: [
      'Cross-platform Flutter app',
      'Caregiver mobile workflows',
      'Shared REST API',
      'Private team app',
    ],
    stack: ['Flutter', 'Dart', 'REST API'],
    image: imageFor('annajah-orphancare-mobile', 'Annajah Orphancare mobile app screens'),
  },
  {
    slug: 'layangpos-backoffice',
    name: 'LayangPOS Backoffice',
    category: 'commerce',
    client: 'LayangTech',
    summary: 'Back office for transactions, catalog, staff, promos, and PDF menus.',
    overview:
      'LayangPOS Backoffice handles the operational side of the point-of-sale suite. Owners manage transactions, catalogs, staff, promotions, barcodes, and printable PDF menus.',
    highlights: [
      'Transaction management',
      'Catalog and barcode printing',
      'Staff management',
      'Promos and PDF menus',
    ],
    stack: ['TypeScript', 'Vue 3', 'Bun', 'Elysia JS'],
    liveUrl: 'https://backoffice.layangtech.com',
    image: imageFor('layangpos-backoffice', 'LayangPOS Backoffice analytics and catalog dashboard'),
  },
  {
    slug: 'layangpos-cashier',
    name: 'LayangPOS Cashier',
    category: 'commerce',
    client: 'LayangTech',
    featured: true,
    summary: 'A fast point-of-sale screen for orders, receipts, and loyalty.',
    overview:
      'LayangPOS Cashier is built for busy counters. Staff take orders, apply coupons, and check out while thermal printers and barcode scanners handle the hardware.',
    highlights: [
      'Touch-friendly checkout',
      'Thermal printer and scanner support',
      'Coupons and discounts',
      'Customer loyalty',
    ],
    stack: ['TypeScript', 'Vue 3', 'Bun', 'Elysia JS'],
    liveUrl: 'https://backoffice.layangtech.com',
    image: imageFor('layangpos-cashier', 'LayangPOS Cashier point-of-sale checkout screen'),
  },
  {
    slug: 'olsera-artotel',
    name: 'Olsera Artotel Self-Order',
    category: 'commerce',
    client: 'Olsera, Artotel',
    summary: 'A QR-code self-order web app for Artotel hotel guests.',
    overview:
      'A mobile web app built for Artotel guests. Scanning a lobby QR code opens the menu, and guests order food directly from their phones.',
    highlights: [
      'Lobby QR-code ordering',
      'Mobile webview experience',
      'Live menu and cart',
      'Olsera REST API integration',
    ],
    stack: ['React', 'Material UI', 'REST API'],
    liveUrl: 'https://jajanjajananlokal.olsera.co.id',
    image: imageFor('olsera-artotel', 'Olsera Artotel self-order mobile experience'),
  },
  {
    slug: 'olsera-kai-lifestyle',
    name: 'Olsera KAI Lifestyle',
    category: 'commerce',
    client: 'Olsera, KAI',
    summary: 'An embeddable marketplace for train travelers to order food and shop.',
    overview:
      'An embeddable marketplace for KAI passengers to order food, shop merchandise, and access services during a journey. Built with React and Material UI on REST APIs.',
    highlights: [
      'Embeddable marketplace',
      'Food and merchandise ordering',
      'Built for train travelers',
      'Private product preview',
    ],
    stack: ['React', 'Material UI', 'REST API'],
    image: imageFor('olsera-kai-lifestyle', 'Olsera KAI Lifestyle marketplace interface'),
  },
  {
    slug: 'samira-travel-sukaraya',
    name: 'Samira Travel Sukaraya',
    category: 'web',
    client: 'Samira Travel Sukaraya',
    summary: 'A modern landing page for travel packages, services, and enquiries.',
    overview:
      "A responsive landing page for Samira Travel Sukaraya's packages and services. Clear destinations, testimonials, and enquiry calls to action work well on mobile.",
    highlights: [
      'Travel package showcase',
      'Services and testimonials',
      'Booking enquiry flow',
      'Responsive mobile layout',
    ],
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    liveUrl: 'https://samiratravelsukaraya.com',
    image: imageFor('samira-travel-sukaraya', 'Samira Travel Sukaraya landing page'),
  },
  {
    slug: 'srh-landing-page',
    name: 'SRH Landing Page',
    category: 'web',
    client: 'SRH',
    summary: 'A scroll-driven agency landing page built with GSAP ScrollTrigger.',
    overview:
      'An agency landing page where scrolling drives the story. GSAP ScrollTrigger choreographs typography and imagery while keeping the site fast and responsive.',
    highlights: [
      'ScrollTrigger storytelling',
      'Motion-led editorial layout',
      'Agency portfolio showcase',
      'Responsive animations',
    ],
    stack: ['HTML5', 'CSS', 'JavaScript', 'GSAP'],
    liveUrl: 'https://srh-demo.netlify.app',
    image: imageFor('srh-landing-page', 'SRH landing page with bold editorial typography'),
  },
  {
    slug: 'trakindo-emcs',
    name: 'Trakindo EMCS Landing Page',
    category: 'web',
    client: 'Trakindo',
    summary: 'A landing page for heavy-equipment services and solutions.',
    overview:
      'A landing page introducing Trakindo EMCS services in heavy equipment. Strong photography, industrial typography, and subtle Framer Motion guide the story.',
    highlights: [
      'Services and solutions showcase',
      'Framer Motion transitions',
      'Next.js and TypeScript',
      'Industrial responsive design',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Framer Motion'],
    liveUrl: 'https://staging-emcs-trakindo.netlify.app/',
    image: imageFor('trakindo-emcs', 'Trakindo EMCS heavy equipment landing page', wide),
  },
  {
    slug: 'kompas-kelana-indonesia',
    name: 'Kompas Kelana Indonesia',
    category: 'interactive',
    client: 'Kompas, Mind.id',
    featured: true,
    summary: "An interactive editorial showcase of Indonesia's mining and natural resources.",
    overview:
      "An interactive company profile for Mind.id on Indonesia's mining and natural resources. Photography, editorial type, and scroll-driven transitions carry a long-form story.",
    highlights: [
      'Interactive editorial storytelling',
      'Scroll-driven transitions',
      'Responsive long-form layout',
      'Kompas multimedia production',
    ],
    stack: ['HTML5', 'CSS', 'JavaScript'],
    liveUrl: 'https://kelanaindonesia.kompas.com',
    image: imageFor(
      'kompas-kelana-indonesia',
      'Kompas Kelana Indonesia interactive editorial hero',
    ),
  },
  {
    slug: 'kompas-petualangan-ramadhan',
    name: 'Kompas Petualangan Ramadhan',
    category: 'interactive',
    client: 'Kompas',
    summary: 'A Ramadan quiz campaign with rewards and doorprizes for Kompas readers.',
    overview:
      'A seasonal Ramadan campaign for Kompas readers. Visitors answer Islamic knowledge questions, collect rewards, and enter doorprize draws on their phones.',
    highlights: [
      'Interactive quiz flow',
      'Rewards and doorprizes',
      'Seasonal Kompas campaign',
      'Lightweight mobile interface',
    ],
    stack: ['HTML', 'Tailwind CSS', 'JavaScript'],
    liveUrl: 'https://www.kompas.com/ramadhan/petualangan',
    image: imageFor(
      'kompas-petualangan-ramadhan',
      'Kompas Petualangan Ramadhan interactive quiz page',
    ),
  },
  {
    slug: 'vip-pupr-tol',
    name: 'VIP PUPR Tol',
    category: 'interactive',
    client: 'Kompas, PUPR',
    summary: "A visual interactive feature on Indonesia's new toll-road connectivity.",
    overview:
      'A Visual Interactive Kompas feature on new toll roads and regional connectivity. Maps, diagrams, and scroll animation turn infrastructure data into a public story.',
    highlights: [
      'Interactive maps and routes',
      'Scroll-based data storytelling',
      'Infographic visuals',
      'PUPR public education',
    ],
    stack: ['HTML5', 'CSS', 'JavaScript', 'GSAP'],
    liveUrl: 'https://vip.kompas.com/konektivitas-jalan-tol',
    image: imageFor('vip-pupr-tol', 'VIP PUPR Tol interactive toll road feature'),
  },
  {
    slug: 'vip-pupr-bendungan',
    name: 'VIP PUPR Bendungan',
    category: 'interactive',
    client: 'Kompas, PUPR',
    featured: true,
    summary: "An illustrated explainer on Indonesia's dams, water, and power.",
    overview:
      "An illustrated Visual Interactive explainer on Indonesia's dams. Friendly visuals and interactive maps show how dams support water, power, and communities.",
    highlights: [
      'Illustrated explainer',
      'Interactive maps and diagrams',
      'Public-interest storytelling',
      'Responsive editorial layout',
    ],
    stack: ['HTML5', 'CSS', 'JavaScript', 'GSAP'],
    liveUrl: 'https://vip.kompas.com/mengenal-lebih-jauh-bendungan',
    image: imageFor('vip-pupr-bendungan', 'VIP PUPR Bendungan illustrated dam explainer'),
  },
  {
    slug: 'vip-tbc',
    name: 'VIP TBC',
    category: 'interactive',
    client: 'Kompas',
    summary: 'A public-health interactive feature explaining tuberculosis and its solutions.',
    overview:
      'A public-health Visual Interactive feature on tuberculosis in Indonesia. Bold illustration and plain language explain the problem and what can be done.',
    highlights: [
      'Health education storytelling',
      'Bold editorial illustration',
      'Accessible medical explainers',
      'Responsive multi-device layout',
    ],
    stack: ['HTML5', 'CSS', 'JavaScript', 'GSAP'],
    liveUrl: 'https://vip.kompas.com/tbc-masih-menghantui-indonesia-bagaimana-solusinya/index.html',
    image: imageFor('vip-tbc', 'VIP TBC tuberculosis interactive feature'),
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getCategoryLabel(category: ProjectCategory): string {
  return categoryMeta[category].label;
}

export function countByCategory(category: ProjectCategory): number {
  return projects.filter((project) => project.category === category).length;
}

export function getProjectNeighbours(slug: string): { next: Project; previous: Project } {
  const index = projects.findIndex((project) => project.slug === slug);
  const previous = projects[(index - 1 + projects.length) % projects.length]!;
  const next = projects[(index + 1) % projects.length]!;
  return { next, previous };
}
