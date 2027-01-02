/**
 * Generates sitemap.xml, robots.txt, and llms.txt from the site's route map.
 * Run with: bun run seo
 */
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { projects } from '../src/content/projects';
import { profile } from '../src/content/profile';
import { services } from '../src/content/services';

const root = resolve(import.meta.dir, '..');
const publicDir = resolve(root, 'public');
const today = new Date().toISOString().slice(0, 10);

const staticRoutes: Array<{ path: string; priority: string; changefreq: string }> = [
  { path: '/', priority: '1.0', changefreq: 'monthly' },
  { path: '/services', priority: '0.9', changefreq: 'monthly' },
  { path: '/projects', priority: '0.9', changefreq: 'monthly' },
  { path: '/about', priority: '0.7', changefreq: 'yearly' },
  { path: '/contact', priority: '0.7', changefreq: 'yearly' },
];

const urls = [
  ...staticRoutes.map((route) => ({
    loc: `${profile.url}${route.path}`,
    priority: route.priority,
    changefreq: route.changefreq,
  })),
  ...services.map((service) => ({
    loc: `${profile.url}/services/${service.slug}`,
    priority: '0.8',
    changefreq: 'monthly',
  })),
  ...projects.map((project) => ({
    loc: `${profile.url}/projects/${project.slug}`,
    priority: project.featured ? '0.8' : '0.6',
    changefreq: 'yearly',
  })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const robots = `# ${profile.name} — ${profile.role}
User-agent: *
Allow: /

Sitemap: ${profile.url}/sitemap.xml
`;

const llms = `# ${profile.name}

> ${profile.role} based in ${profile.location}. ${profile.intro}

## Pages
- [Home](${profile.url}/): ${profile.intro}
- [Services](${profile.url}/services): Six services for AI workflows, app rescue, scalable systems, maintenance, full-stack builds, and Roblox games.
- [Projects](${profile.url}/projects): All ${projects.length} shipped projects with case notes.
- [About](${profile.url}/about): Background, toolkit, and how I work.
- [Contact](${profile.url}/contact): Email, social profiles, and project enquiries.

## Services
${services.map((service) => `- [${service.title}](${profile.url}/services/${service.slug}): ${service.line}`).join('\n')}

## Selected projects
${projects
  .filter((project) => project.featured)
  .map(
    (project) =>
      `- [${project.name}](${profile.url}/projects/${project.slug}): ${project.summary} Stack: ${project.stack.join(', ')}.`,
  )
  .join('\n')}

## All projects
${projects
  .map(
    (project) =>
      `- [${project.name}](${profile.url}/projects/${project.slug}): ${project.summary} Stack: ${project.stack.join(', ')}.`,
  )
  .join('\n')}

## Contact
- Email: ${profile.email}
- GitHub: ${profile.githubUrl}
- LinkedIn: ${profile.linkedinUrl}
- Résumé: ${profile.resumeUrl}
`;

await writeFile(resolve(publicDir, 'sitemap.xml'), sitemap);
await writeFile(resolve(publicDir, 'robots.txt'), robots);
await writeFile(resolve(publicDir, 'llms.txt'), llms);

console.log(`Generated sitemap.xml (${urls.length} URLs), robots.txt, and llms.txt`);
