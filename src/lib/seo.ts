import { getCategoryLabel, type Project } from '~/content/projects';
import { profile } from '~/content/profile';
import type { ServiceDetail } from '~/content/services';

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
const websiteId = `${SITE_URL}/#website`;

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
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Karawang',
      addressRegion: 'West Java',
      addressCountry: 'ID',
    },
    knowsAbout: [
      'Software Engineering',
      'Problem Solving',
      'AI Workflow Automation',
      'AI Integration',
      'Software Architecture',
      'Application Modernization',
      'System Maintenance',
      'Full-Stack Development',
      'Roblox Game Development',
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
    publisher: { '@id': personId },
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
    about: { '@id': personId },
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
    url: absoluteUrl('/about'),
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
    mainEntity: { '@id': personId },
  };
}

export function contactPageSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${SITE_URL}/contact#page`,
    name: `Contact ${profile.name}`,
    url: absoluteUrl('/contact'),
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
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
    provider: { '@id': personId },
    isPartOf: { '@id': websiteId },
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
    about: { '@id': personId },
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
