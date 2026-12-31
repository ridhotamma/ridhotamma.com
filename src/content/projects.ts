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
  repoUrl?: string;
  featured?: boolean;
  image: ProjectImage;
  gallery?: ProjectImage[];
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
    slug: 'bunwrite',
    name: 'Bunwrite',
    category: 'products',
    client: 'Open source',
    featured: true,
    summary:
      'An Appwrite-compatible backend on Bun, SQLite, and Drizzle with console, realtime, functions, storage, and sites.',
    overview:
      'Bunwrite is a lightweight, self-hosted backend for small products and small VPSes. One Bun server provides the Appwrite-compatible API, console, realtime, functions, sites, storage, and vectors and RAG. Existing appwrite and node-appwrite SDKs work by changing the endpoint. It is an independent open-source project, not affiliated with or endorsed by Appwrite.',
    highlights: [
      'Appwrite-compatible API, SDKs, and console',
      'Realtime, functions, storage, and sites',
      'Vectors and RAG with hybrid retrieval',
      'SQLite by default, Postgres supported',
    ],
    stack: ['Bun', 'TypeScript', 'SQLite', 'Drizzle', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/ridhotamma/bunwrite',
    image: imageFor(
      'bunwrite',
      'Bunwrite console home with project metrics, bandwidth chart, and sidebar navigation',
      { width: 2880, height: 1760 },
    ),
  },
  {
    slug: 'applypilot',
    name: 'ApplyPilot',
    category: 'products',
    client: 'Self-initiated',
    featured: true,
    summary:
      'A local-first Chrome extension that uses AI to turn a job page into a tailored CV and cover letter, with manual apply by design.',
    overview:
      'ApplyPilot reads the job detail page you are viewing and uses AI to extract the role requirements, tailor your CV/resume, and draft a matching cover letter from your saved profile. Review and edit both, run an on-device ATS check for keyword and gap feedback, export PDFs or copy the text, then upload or paste them yourself. There is no backend, no account, and no auto-fill or auto-submit.',
    highlights: [
      'AI reads JobStreet, Glints, LinkedIn, Kalibrr, and Indeed job pages',
      'AI-tailored CV and cover letter grounded in your profile',
      'On-device ATS check with keyword and gap review',
      'Local history, PDF export, and bring-your-own model key',
    ],
    stack: ['WXT', 'React', 'TypeScript', 'Material UI', 'Chrome MV3', 'jsPDF'],
    repoUrl: 'https://github.com/ridhotamma/ApplyPilot',
    image: imageFor(
      'applypilot',
      'ApplyPilot dashboard profile with completeness ring, contact details, and skills',
    ),
    gallery: [
      {
        base: '/images/projects/applypilot-history',
        width: 2880,
        height: 1800,
        alt: 'ApplyPilot history grouped by job with cover letter, CV, and job capture records',
      },
    ],
  },
  {
    slug: 'charlie-system',
    name: 'Charlie System',
    category: 'products',
    client: 'Confidential',
    featured: true,
    summary:
      'An Indonesian-language intelligence dashboard for realtime data retrieval, AI-assisted review, and monitoring of public events, programs, and national issues.',
    overview:
      'Charlie System brings public open-source information into one monitoring workspace with realtime data retrieval. Teams collect events and documents, run AI-assisted review and verification, follow government programs, and turn research into AI-generated content. Analytics, source health, maps, and role-based access keep the daily monitoring flow readable.',
    highlights: [
      'Realtime data retrieval from public sources and social media',
      'AI-assisted review and verification queue for incoming findings',
      'Issue, region, and program analytics, with map view and source health',
      'AI content generation for carousels, posts, and short videos',
    ],
    stack: ['React', 'TypeScript', 'Bun', 'ElysiaJS', 'Drizzle', 'SQLite', 'MapLibre'],
    image: imageFor(
      'charlie-system',
      'Charlie System overview with the mass action summary, KPI cards, event map, and latest updates',
    ),
    gallery: [
      {
        base: '/images/projects/charlie-system-events',
        width: 2880,
        height: 1800,
        alt: 'Charlie System event table with verification status and activity filters',
      },
    ],
  },
  {
    slug: 'zenwel-marketplace',
    name: 'Zenwel Marketplace',
    category: 'commerce',
    client: 'Zenwel',
    summary: 'A wellness marketplace for booking massage, salon, and beauty services.',
    overview:
      'Zenwel Marketplace is a wellness booking platform connecting customers with massage, therapy, salon, and beauty merchants. Shoppers discover services and locations, while businesses register and manage their offerings.',
    highlights: [
      'Service discovery by category',
      'Location-based merchant listings',
      'Merchant onboarding and sign up',
      'Xendit payments and Google sign-in',
    ],
    stack: ['Nuxt.js', 'Vue.js', 'Xendit', 'REST API'],
    liveUrl: 'https://production.dw4vxz2vr6edv.amplifyapp.com/en',
    image: imageFor(
      'zenwel-marketplace',
      'Zenwel Marketplace home with wellness categories and popular locations',
    ),
  },
  {
    slug: 'narasi-dashboard',
    name: 'Narasi Dashboard',
    category: 'products',
    client: 'Narasi',
    summary: 'An events and merchandise dashboard for sales, customers, staff, and marketing.',
    overview:
      'Narasi Dashboard is a sales and operations back office for event and merchandise businesses. It tracks daily sales, orders, invoices, customers, staff, marketing, and cash movement in one place.',
    highlights: [
      'Daily sales and order reports',
      'Invoices and payment tracking',
      'Customers, staff, and events',
      'Merchandise and marketing tools',
    ],
    stack: ['Vue 2', 'Element UI', 'Vuex', 'ECharts', 'Vue i18n'],
    image: imageFor(
      'narasi-dashboard',
      'Narasi Dashboard daily sales report with transaction and cash tables',
      wide,
    ),
    gallery: [
      {
        base: '/images/projects/narasi-dashboard-login',
        width: 2880,
        height: 1624,
        alt: 'Narasi Dashboard sign-in screen',
      },
    ],
  },
  {
    slug: 'pesanle-seller-dashboard',
    name: 'Pesanle Seller Dashboard',
    category: 'products',
    client: 'Pesanle',
    summary: 'A seller dashboard for products, inventory, orders, and store performance.',
    overview:
      'Pesanle Seller Dashboard is the daily workspace for shop owners. It tracks orders, revenue, stock levels, products, customers, and marketing campaigns in one place.',
    highlights: [
      'Revenue and order overview',
      'Catalog and inventory',
      'Customer and marketing tools',
      'Role-based shop access',
    ],
    stack: ['TanStack Start', 'React', 'TypeScript', 'Chakra UI', 'Bunwrite'],
    image: imageFor(
      'pesanle-seller-dashboard',
      'Pesanle Seller Dashboard overview with sales and catalog metrics',
    ),
    gallery: [
      {
        base: '/images/projects/pesanle-seller-dashboard-orders',
        width: 2880,
        height: 1800,
        alt: 'Pesanle Seller Dashboard orders page with revenue, gross profit, average order, and order table',
      },
    ],
  },
  {
    slug: 'pesanle-storefront',
    name: 'Pesanle Storefront',
    category: 'commerce',
    client: 'Pesanle',
    summary: 'A themeable storefront with product catalog, categories, and shopping cart.',
    overview:
      'Pesanle Storefront serves each shop on its own subdomain or custom domain. Shoppers browse themed categories and products, manage a cart, and check out.',
    highlights: [
      'Subdomain and custom domains',
      'Themeable category and product pages',
      'Cart and checkout flow',
      'Blogs, pages, and navigation',
    ],
    stack: ['TanStack Start', 'React', 'TypeScript', 'Chakra UI', 'Bunwrite'],
    image: imageFor(
      'pesanle-storefront',
      'Pesanle Storefront shop home with categories and product recommendations',
    ),
    gallery: [
      {
        base: '/images/projects/pesanle-storefront-product',
        width: 2880,
        height: 1800,
        alt: 'Pesanle Storefront product page for Hoodie Basic with price, stock, and add-to-cart actions',
      },
    ],
  },
  {
    slug: 'pesanle-admin',
    name: 'Pesanle Admin',
    category: 'products',
    client: 'Pesanle',
    summary: 'A platform console for shops, subscriptions, plans, users, and payments.',
    overview:
      'The platform console gives Pesanle staff a view of every shop, subscription, plan, and payment. It also covers review queues, roles, webhooks, and platform health.',
    highlights: [
      'Shop and subscription overview',
      'MRR and revenue metrics',
      'Review queue and payments',
      'Role-based platform access',
    ],
    stack: ['TanStack Start', 'React', 'TypeScript', 'Chakra UI', 'Bunwrite'],
    image: imageFor(
      'pesanle-admin',
      'Pesanle Admin platform console overview with shop and revenue metrics',
    ),
    gallery: [
      {
        base: '/images/projects/pesanle-admin-plans',
        width: 2880,
        height: 1800,
        alt: 'Pesanle Admin subscription plans with monthly pricing, quotas, and feature tags',
      },
    ],
  },
  {
    slug: 'pesanle-accounting',
    name: 'Pesanle Accounting',
    category: 'products',
    client: 'Pesanle',
    summary: 'Accounting books with sales reports, tax, journal entries, and expenses.',
    overview:
      'Pesanle Accounting turns shop orders and purchases into books. It covers profit and loss, balance sheets, cash flow, tax, journals, and expenses.',
    highlights: [
      'Profit and loss reports',
      'Balance sheet and cash flow',
      'PPN and PPh tax views',
      'Journals, expenses, and reconciliation',
    ],
    stack: ['TanStack Start', 'React', 'TypeScript', 'Chakra UI', 'Bunwrite'],
    image: imageFor(
      'pesanle-accounting',
      'Pesanle Accounting financial overview with turnover and tax figures',
    ),
    gallery: [
      {
        base: '/images/projects/pesanle-accounting-sales',
        width: 2880,
        height: 1800,
        alt: 'Pesanle Accounting sales report with revenue, gross profit, orders, and product breakdown',
      },
    ],
  },
  {
    slug: 'pesanle-point-of-sale',
    name: 'Pesanle Point of Sale',
    category: 'commerce',
    client: 'Pesanle',
    summary: 'An offline-capable point of sale with cart, payments, receipts, and history.',
    overview:
      'Pesanle POS runs in-store sales from a browser or tablet. It keeps a product grid, current sale, multiple payment methods, receipts, and syncs offline sales when back online.',
    highlights: [
      'Touch-friendly product grid',
      'Cash and multiple payment methods',
      'Receipts and sale history',
      'Offline queue with sync',
    ],
    stack: ['TanStack Start', 'React', 'TypeScript', 'Chakra UI', 'Dexie'],
    image: imageFor(
      'pesanle-point-of-sale',
      'Pesanle Point of Sale till with product grid and current sale',
    ),
    gallery: [
      {
        base: '/images/projects/pesanle-point-of-sale-payment',
        width: 2880,
        height: 1800,
        alt: 'Pesanle Point of Sale payment dialog with cash received, quick amounts, change, and charge action',
      },
    ],
  },
  {
    slug: 'pesanle-landing-page',
    name: 'Pesanle Landing Page',
    category: 'web',
    client: 'Pesanle',
    summary: 'A bilingual marketing site presenting the Pesanle platform and pricing.',
    overview:
      'The Pesanle landing page introduces the platform through product sections, features, solutions, pricing, and customer questions. It is bilingual, with light and dark themes.',
    highlights: [
      'Bilingual landing page',
      'Products and solutions pages',
      'Pricing and comparisons',
      'Light and dark themes',
    ],
    stack: ['TanStack Start', 'React', 'TypeScript', 'Chakra UI', 'i18next'],
    image: imageFor(
      'pesanle-landing-page',
      'Pesanle landing page hero with headline and product highlights',
    ),
    gallery: [
      {
        base: '/images/projects/pesanle-landing-page-pricing',
        width: 2880,
        height: 1800,
        alt: 'Pesanle Landing Page pricing page with Starter, Growth, and Business plans',
      },
    ],
  },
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
    image: imageFor(
      'one-portal-cms',
      'One Portal CMS admin dashboard with tenant, portal, user, and article totals',
      wide,
    ),
    gallery: [
      {
        base: '/images/projects/one-portal-cms-report-portal',
        width: 2880,
        height: 1624,
        alt: 'One Portal CMS monthly views report for a portal with stat cards and a trend chart',
      },
      {
        base: '/images/projects/one-portal-cms-portals',
        width: 2880,
        height: 1624,
        alt: 'One Portal CMS portal management table with domains, tenants, and statuses',
      },
      {
        base: '/images/projects/one-portal-cms-library',
        width: 2880,
        height: 1624,
        alt: 'One Portal CMS media library with uploaded image assets and file details',
      },
    ],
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
    image: imageFor(
      'annajah-orphancare',
      'Annajah Orphancare admin dashboard with resident, caretaker, alumni, and bedroom totals plus donation charts',
    ),
    gallery: [
      {
        base: '/images/projects/annajah-orphancare-children',
        width: 2880,
        height: 1800,
        alt: 'Annajah Orphancare children list with search, gender and bedroom filters, and account status',
      },
      {
        base: '/images/projects/annajah-orphancare-donations',
        width: 2880,
        height: 1800,
        alt: 'Annajah Orphancare donations list with monetary and goods donations, dates, and receivers',
      },
      {
        base: '/images/projects/annajah-orphancare-events',
        width: 2880,
        height: 1800,
        alt: 'Annajah Orphancare events list with statuses, dates, locations, and organizers',
      },
      {
        base: '/images/projects/annajah-orphancare-bedrooms',
        width: 2880,
        height: 1800,
        alt: 'Annajah Orphancare bedrooms list with room types and occupant counts',
      },
    ],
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

const featuredOrder = ['bunwrite', 'charlie-system', 'one-portal-cms', 'applypilot'];

export const featuredProjects = featuredOrder.flatMap((slug) => {
  const project = projects.find((item) => item.slug === slug && item.featured);
  return project ? [project] : [];
});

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
