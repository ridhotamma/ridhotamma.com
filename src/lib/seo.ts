import { getCategoryLabel, type Project } from '~/content/projects';
import { profile } from '~/content/profile';
import { services, type ServiceDetail } from '~/content/services';

export const SITE_URL = profile.url;
export const SITE_NAME = profile.name;
export const DEFAULT_OG_IMAGE = '/og/default.jpg';

export function absoluteUrl(path: string): string {
  try {
    return new URL(path, SITE_URL).href;
  } catch {
    return SITE_URL;
  }
}

type SeoInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article' | 'profile';
  noindex?: boolean;
};

/** Shared head builder for every route: title, description, canonical, Open Graph, Twitter. */
export function buildSeo({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = 'website',
  noindex = false,
}: SeoInput) {
  const canonical = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const alt = imageAlt ?? title;

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'author', content: SITE_NAME },
      {
        name: 'robots',
        content: noindex
          ? 'noindex, nofollow'
          : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      },
      { property: 'og:type', content: type },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: imageUrl },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: alt },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: imageUrl },
      { name: 'twitter:image:alt', content: alt },
    ],
    links: [{ rel: 'canonical', href: canonical }],
  };
}

/* ------------------------------------------------------------------ */
/* Structured data (schema.org JSON-LD)                                */
/* ------------------------------------------------------------------ */

const personId = `${SITE_URL}/#person`;
const organizationId = `${SITE_URL}/#organization`;
const websiteId = `${SITE_URL}/#website`;
const professionalServiceId = `${SITE_URL}/#professional-service`;

const postalAddress = {
  '@type': 'PostalAddress',
  addressLocality: 'Karawang',
  addressRegion: 'West Java',
  addressCountry: 'ID',
};

const areaServed = [
  { '@type': 'Country', name: 'Indonesia' },
  { '@type': 'Place', name: 'Worldwide (remote)' },
];

export function personSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: profile.name,
    url: SITE_URL,
    image: absoluteUrl('/og/default.jpg'),
    jobTitle: profile.role,
    description:
      'Ridho Tamma is a senior software engineer in Karawang, Indonesia, building AI workflows, rescuing vibecoded apps, scaling and maintaining systems, and building full-stack software and Roblox games.',
    email: profile.email,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Project enquiries',
      email: profile.email,
      url: absoluteUrl('/contact'),
    },
    address: postalAddress,
    knowsAbout: [
      'Software Engineering',
      'Problem Solving',
      'AI Automation Service',
      'AI Workflow Automation',
      'AI Integration',
      'Vibe Coding Cleanup',
      'Vibe Code Rescue',
      'AI-Built App Cleanup',
      'Software Architecture',
      'Application Modernization',
      'System Maintenance',
      'Full-Stack Development',
      'Roblox Game Development',
      'Roblox Scripting',
      'UI/UX Design',
      'TypeScript',
      'React',
      'Vue.js',
      'Next.js',
      'SaaS Platforms',
      'Point of Sale Systems',
      'E-Commerce',
      'Web Development',
      'PostgreSQL',
      'Node.js',
      'Bun',
    ],
    sameAs: [profile.githubUrl, profile.linkedinUrl, profile.resumeUrl],
  };
}

export function websiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    name: `${profile.name}, Portfolio`,
    url: SITE_URL,
    description:
      'Portfolio of Ridho Tamma, a senior software engineer building AI workflows, rescued apps, scalable systems, maintenance plans, full-stack products, and Roblox games.',
    inLanguage: 'en',
    author: { '@id': personId },
    publisher: { '@id': organizationId },
    about: { '@id': professionalServiceId },
  };
}

/** Independent practice entity, linked to the person and service catalog. */
export function organizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name: `${profile.name} — Software Engineering Services`,
    alternateName: profile.name,
    url: SITE_URL,
    logo: absoluteUrl('/icon-512.png'),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    description:
      'Independent software engineering practice of Ridho Tamma: AI workflow automation, vibe coding cleanup, scalable systems, system maintenance, full-stack software engineering, and Roblox game development. 5+ years shipping software, 28 projects delivered, 4 core domains, one point of contact.',
    email: profile.email,
    founder: { '@id': personId },
    address: postalAddress,
    areaServed,
    sameAs: [profile.githubUrl, profile.linkedinUrl, profile.resumeUrl],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Project enquiries',
      email: profile.email,
      url: absoluteUrl('/contact'),
    },
  };
}

/**
 * Sitewide business entity with an OfferCatalog of every service.
 * Keeps the person, location, contact email, and service list explicit for
 * search engines and AI answer engines on every page.
 */
export function professionalServiceSchema(
  items: ServiceDetail[] = services,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': professionalServiceId,
    name: `${profile.name} — Software Engineering Services`,
    description:
      'Ridho Tamma provides AI workflow automation, vibe coding cleanup and vibe code rescue, scalable systems, system maintenance, full-stack software engineering, and Roblox game development for clients in Indonesia and remotely worldwide.',
    url: SITE_URL,
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    logo: absoluteUrl('/icon-512.png'),
    email: profile.email,
    parentOrganization: { '@id': organizationId },
    founder: { '@id': personId },
    employee: { '@id': personId },
    address: postalAddress,
    areaServed,
    sameAs: [profile.githubUrl, profile.linkedinUrl, profile.resumeUrl],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Project enquiries',
      email: profile.email,
      url: absoluteUrl('/contact'),
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Software engineering services',
      itemListElement: items.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': `${absoluteUrl(`/services/${service.slug}`)}#service`,
          name: service.title,
          serviceType: service.title,
          description: service.metaDescription,
          url: absoluteUrl(`/services/${service.slug}`),
        },
      })),
    },
  };
}

/** The shared Person + Organization + WebSite + ProfessionalService graph rendered by the root document. */
export function siteEntitySchemas(): Array<Record<string, unknown>> {
  return [personSchema(), organizationSchema(), websiteSchema(), professionalServiceSchema()];
}

export function homePageSchema(): Record<string, unknown> {
  const url = absoluteUrl('/');

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: `${profile.name} | ${profile.role}`,
    description:
      'Senior software engineer in Karawang, Indonesia. I build AI workflows, rescue vibecoded apps, scale systems, and ship full-stack software and Roblox games.',
    isPartOf: { '@id': websiteId },
    about: [{ '@id': personId }, { '@id': professionalServiceId }],
    mainEntity: { '@id': professionalServiceId },
    inLanguage: 'en',
    primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(DEFAULT_OG_IMAGE) },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.hero__title', '.hero__lead'],
    },
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; path: string }>,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function projectSchema(project: Project): Record<string, unknown> {
  const url = absoluteUrl(`/projects/${project.slug}`);
  const links = [project.liveUrl, project.repoUrl].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${url}#work`,
    name: project.name,
    headline: project.name,
    description: project.summary,
    abstract: project.overview,
    url,
    image: absoluteUrl(`/og/${project.slug}.jpg`),
    genre: getCategoryLabel(project.category),
    keywords: project.stack.join(', '),
    inLanguage: 'en',
    creator: { '@id': personId },
    isPartOf: { '@id': websiteId },
    ...(links.length ? { sameAs: links } : {}),
  };
}

export function projectsCollectionSchema(items: Project[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/projects#page`,
    name: `Projects by ${profile.name}`,
    description: `All ${items.length} projects shipped by Ridho Tamma across SaaS, commerce tools, websites, and interactive editorial.`,
    url: absoluteUrl('/projects'),
    isPartOf: { '@id': websiteId },
    about: [{ '@id': personId }, { '@id': professionalServiceId }],
    inLanguage: 'en',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.hero__title', '.hero__lead'],
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteUrl(`/projects/${project.slug}`),
        name: project.name,
      })),
    },
  };
}

export function profilePageSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/about#page`,
    name: `About ${profile.name}`,
    description: `${profile.name} is a ${profile.role} based in ${profile.location}. ${profile.about.join(' ')}`,
    url: absoluteUrl('/about'),
    isPartOf: { '@id': websiteId },
    about: [{ '@id': personId }, { '@id': professionalServiceId }],
    mainEntity: { '@id': personId },
    inLanguage: 'en',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.hero__title', '.hero__lead'],
    },
  };
}

export function contactPageSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${SITE_URL}/contact#page`,
    name: `Contact ${profile.name}`,
    description: `Contact ${profile.name} by email at ${profile.email} for AI workflow automation, vibe coding cleanup, scalable systems, system maintenance, full-stack software engineering, and Roblox game development.`,
    url: absoluteUrl('/contact'),
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
    mainEntity: {
      '@type': 'Person',
      '@id': personId,
      name: profile.name,
      email: profile.email,
      url: SITE_URL,
    },
    inLanguage: 'en',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.hero__title', '.contact-email'],
    },
  };
}

export function serviceSchema(service: ServiceDetail): Record<string, unknown> {
  const url = absoluteUrl(`/services/${service.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url,
    keywords: service.keywords.join(', '),
    provider: {
      '@type': 'Person',
      '@id': personId,
      name: profile.name,
      url: SITE_URL,
      email: profile.email,
    },
    areaServed,
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: absoluteUrl('/contact'),
      serviceLocation: { '@type': 'Place', name: 'Remote / worldwide' },
    },
    mainEntityOfPage: { '@id': `${url}#webpage` },
    isPartOf: { '@id': websiteId },
  };
}

export function faqPageSchema(service: ServiceDetail): Record<string, unknown> {
  const url = absoluteUrl(`/services/${service.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    name: `${service.faq.title} — ${service.title}`,
    description: service.metaDescription,
    isPartOf: { '@id': websiteId },
    about: { '@id': `${url}#service` },
    inLanguage: 'en',
    mainEntity: service.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function serviceWebPageSchema(service: ServiceDetail): Record<string, unknown> {
  const url = absoluteUrl(`/services/${service.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: service.metaTitle,
    description: service.metaDescription,
    isPartOf: { '@id': websiteId },
    about: { '@id': `${url}#service` },
    mainEntity: { '@id': `${url}#service` },
    inLanguage: 'en',
    primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(DEFAULT_OG_IMAGE) },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.hero__title', '.hero__lead', '.service-faq__item dd'],
    },
  };
}

export function servicesCollectionSchema(items: ServiceDetail[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/services#page`,
    name: `Services by ${profile.name}`,
    description:
      'AI workflow automation, vibe code rescue, scalable systems, system maintenance, full-stack engineering, and Roblox game development.',
    url: absoluteUrl('/services'),
    isPartOf: { '@id': websiteId },
    about: [{ '@id': personId }, { '@id': professionalServiceId }],
    inLanguage: 'en',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.hero__title', '.hero__lead'],
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteUrl(`/services/${service.slug}`),
        name: service.title,
      })),
    },
  };
}
