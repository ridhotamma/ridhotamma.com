import { getCategoryLabel, type Project } from '~/content/projects';
import { profile } from '~/content/profile';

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
    jobTitle: 'Software Engineer',
    description:
      'Ridho Tamma is a software engineer and full-stack developer based in Karawang, Indonesia, with 5+ years of experience building SaaS platforms, POS systems, and web applications.',
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Karawang',
      addressRegion: 'West Java',
      addressCountry: 'ID',
    },
    worksFor: {
      '@type': 'Organization',
      name: profile.company,
    },
    knowsAbout: [
      'Software Engineering',
      'Full-Stack Development',
      'TypeScript',
      'React',
      'Vue.js',
      'Next.js',
      'SaaS Platforms',
      'Point of Sale Systems',
      'E-Commerce',
      'Web Development',
      'API Development',
      'AI-Assisted Development',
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
    name: `${profile.name} — Portfolio`,
    url: SITE_URL,
    description:
      'Portfolio of Ridho Tamma, a software engineer and full-stack developer building SaaS platforms, commerce tools, and interactive web experiences.',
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
    ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
  };
}

export function projectsCollectionSchema(items: Project[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/projects#page`,
    name: `Projects — ${profile.name}`,
    description: `All ${items.length} projects shipped by Ridho Tamma across SaaS, POS and commerce, websites, and interactive editorial.`,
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
