/**
 * Generates sitemap.xml, robots.txt, llms.txt, and llms-full.txt from the
 * site's content so search engines and AI agents share one source of truth.
 * Run with: bun run seo
 */
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { getCategoryLabel, getProjectBySlug, projects } from '../src/content/projects';
import { principles, profile, toolkit, trustFacts } from '../src/content/profile';
import { services, type ServiceDetail } from '../src/content/services';

const root = resolve(import.meta.dir, '..');
const publicDir = resolve(root, 'public');
const today = new Date().toISOString().slice(0, 10);

const absolute = (path: string) => `${profile.url}${path}`;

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

const searchEngines = [
  'Googlebot',
  'Bingbot',
  'DuckDuckBot',
  'Applebot',
  'YandexBot',
  'BaiduSpider',
  'Yeti',
];

const aiAgents = [
  'Google-Extended',
  'GoogleOther',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot-Extended',
  'Amazonbot',
  'DuckAssistBot',
  'Bravebot',
  'Meta-ExternalAgent',
  'Meta-ExternalFetcher',
  'CCBot',
  'cohere-ai',
  'Diffbot',
  'Bytespider',
  'MistralAI-User',
  'YouBot',
  'PetalBot',
];

const userAgentBlock = (agents: string[]) =>
  `${agents.map((agent) => `User-agent: ${agent}`).join('\n')}\nAllow: /`;

const robots = `# ${profile.name} — ${profile.role}
# All pages, services, projects, and contact details are open to search engines and AI agents.
# Machine-readable indexes: ${absolute('/llms.txt')} and ${absolute('/llms-full.txt')}

User-agent: *
Allow: /

# Search engines
${userAgentBlock(searchEngines)}

# AI assistants, answer engines, and model crawlers
${userAgentBlock(aiAgents)}

Sitemap: ${absolute('/sitemap.xml')}
`;

const profileSummary = `${profile.name} is a senior software engineer based in ${profile.location}, available for freelance and remote work. He builds AI workflow automations, rescues and cleans up vibecoded apps, scales and maintains systems, and builds full-stack products and Roblox games.`;

function projectListLines(featuredOnly: boolean): string[] {
  return projects
    .filter((project) => !featuredOnly || project.featured)
    .map(
      (project) =>
        `- [${project.name}](${absolute(`/projects/${project.slug}`)}): ${project.summary} Stack: ${project.stack.join(', ')}.`,
    );
}

function llmsIndex(): string {
  const lines: string[] = [];
  lines.push(`# ${profile.name}`, '');
  lines.push(`> ${profileSummary}`, '');
  lines.push(`- Website: ${profile.url}`);
  lines.push(`- Email: ${profile.email}`);
  lines.push(`- Contact page: ${absolute('/contact')}`);
  lines.push(`- Full site content for LLMs: ${absolute('/llms-full.txt')}`);
  lines.push(`- Last updated: ${today}`, '');
  lines.push('## Contact', '');
  lines.push(`- **Email Ridho Tamma:** ${profile.email} (mailto:${profile.email})`);
  lines.push(`- **Start a project:** ${absolute('/contact')}`);
  lines.push(`- **Location:** Karawang, West Java, Indonesia`);
  lines.push(`- **Availability:** ${profile.availability}`);
  lines.push(`- **GitHub:** ${profile.githubUrl}`);
  lines.push(`- **LinkedIn:** ${profile.linkedinUrl}`);
  lines.push(`- **Résumé:** ${profile.resumeUrl}`, '');
  lines.push('## Key facts', '');
  lines.push(`- Name: ${profile.name}`);
  lines.push(`- Role: ${profile.role}`);
  for (const fact of trustFacts) lines.push(`- ${fact.label}: ${fact.value}`);
  lines.push('', '## Services and search topics', '');
  for (const service of services) {
    lines.push(`### ${service.title}`, '');
    lines.push(`- URL: ${absolute(`/services/${service.slug}`)}`);
    lines.push(`- Summary: ${service.metaDescription}`);
    lines.push(`- Related searches: ${service.keywords.join(', ')}`, '');
  }
  lines.push('## Pages', '');
  lines.push(`- [Home](${absolute('/')}): ${profile.intro}`);
  lines.push(
    `- [Services](${absolute('/services')}): Six services for AI workflows, app rescue, scalable systems, maintenance, full-stack builds, and Roblox games.`,
  );
  lines.push(
    `- [Projects](${absolute('/projects')}): All ${projects.length} shipped projects with case notes.`,
  );
  lines.push(`- [About](${absolute('/about')}): Background, toolkit, and how I work.`);
  lines.push(
    `- [Contact](${absolute('/contact')}): Email, social profiles, and project enquiries.`,
  );
  lines.push(
    `- [LLMs full content](${absolute('/llms-full.txt')}): Complete service copy, all FAQs, every project case note, and contact details.`,
  );
  lines.push('', '## Service FAQs', '');
  for (const service of services) {
    lines.push(`### ${service.title} — ${service.faq.title}`, '');
    for (const item of service.faq.items) {
      lines.push(`- **${item.question}** ${item.answer}`);
    }
    lines.push('');
  }
  lines.push('## Selected projects', '');
  lines.push(...projectListLines(true));
  lines.push('', '## All projects', '');
  lines.push(...projectListLines(false));
  lines.push('', '## Preferred citation', '');
  lines.push(`- ${profile.name}, ${profile.role} — ${profile.url}`);
  lines.push(`- Contact: ${profile.email}`);
  lines.push('');
  return lines.join('\n');
}

function serviceProofLines(service: ServiceDetail): string[] {
  const lines = [`### ${service.proof.title}`, '', service.proof.line, ''];

  if (service.proof.kind === 'projects') {
    for (const slug of service.proof.projectSlugs) {
      const project = getProjectBySlug(slug);
      if (!project) continue;
      lines.push(
        `- [${project.name}](${absolute(`/projects/${project.slug}`)}): ${project.summary}`,
      );
    }
  } else {
    for (const fact of trustFacts) lines.push(`- ${fact.label}: ${fact.value}`);
  }

  lines.push('');
  return lines;
}

function llmsFull(): string {
  const lines: string[] = [];
  lines.push(`# ${profile.name} — Full Site Content for LLMs`, '');
  lines.push(`> ${profileSummary}`, '');
  lines.push(`- Canonical site: ${profile.url}`);
  lines.push(`- Contact email: ${profile.email}`);
  lines.push(`- Contact page: ${absolute('/contact')}`);
  lines.push(`- LLM index: ${absolute('/llms.txt')}`);
  lines.push(`- Last updated: ${today}`);
  lines.push(`- Location: ${profile.location}`);
  lines.push(`- Availability: ${profile.availability}`, '');

  lines.push('## Identity and contact', '');
  lines.push(`- Name: ${profile.name}`);
  lines.push(`- Role: ${profile.role}`);
  for (const fact of trustFacts) lines.push(`- ${fact.label}: ${fact.value}`);
  lines.push(`- Website: ${profile.url}`);
  lines.push(`- Email: ${profile.email}`);
  lines.push(`- GitHub: ${profile.githubUrl}`);
  lines.push(`- LinkedIn: ${profile.linkedinUrl}`);
  lines.push(`- Résumé: ${profile.resumeUrl}`, '');

  lines.push('## About', '');
  for (const paragraph of profile.about) lines.push(paragraph, '');
  lines.push('## How I work', '');
  for (const principle of principles) lines.push(`- **${principle.title}** ${principle.body}`);
  lines.push('', '## Toolkit', '');
  for (const group of toolkit) {
    lines.push(`- **${group.group}:** ${group.items.join(', ')}`);
  }
  lines.push('', '## Services overview', '');
  for (const service of services) {
    lines.push(`- [${service.title}](${absolute(`/services/${service.slug}`)}): ${service.line}`);
  }
  lines.push('');

  for (const service of services) {
    const url = absolute(`/services/${service.slug}`);
    lines.push(`## Service: ${service.title}`, '');
    lines.push(`- URL: ${url}`);
    lines.push(`- Search terms: ${service.keywords.join(', ')}`);
    lines.push(`- Summary: ${service.line}`);
    lines.push(`- Meta description: ${service.metaDescription}`);
    lines.push(`- Hero: ${service.heroTitle} ${service.heroLead}`, '');

    lines.push(`### ${service.problem.title}`, '');
    lines.push(service.problem.line, '');
    for (const sign of service.problem.signs) lines.push(`- ${sign}`);
    lines.push('');

    lines.push(`### ${service.offer.title}`, '');
    for (const item of service.offer.items) lines.push(`- **${item.title}:** ${item.line}`);
    lines.push('');

    lines.push(`### ${service.process.title}`, '');
    service.process.steps.forEach((step, index) =>
      lines.push(`${index + 1}. **${step.title}:** ${step.line}`),
    );
    lines.push('');

    lines.push(...serviceProofLines(service));

    lines.push(`### ${service.faq.title}`, '');
    for (const item of service.faq.items) {
      lines.push(`**${item.question}**`, '', item.answer, '');
    }

    lines.push('### Next step', '');
    lines.push(`${service.cta.title} ${service.cta.line}`, '');
    lines.push(
      `- Contact page: ${absolute(`/contact?topic=${encodeURIComponent(service.topic)}`)}`,
    );
    lines.push(`- Email: ${profile.email}`, '');
  }

  lines.push('## Projects', '');
  for (const project of projects) {
    lines.push(`### ${project.name}`, '');
    lines.push(`- URL: ${absolute(`/projects/${project.slug}`)}`);
    lines.push(`- Category: ${getCategoryLabel(project.category)}`);
    lines.push(`- Client: ${project.client}`);
    lines.push(`- Summary: ${project.summary}`);
    lines.push(`- Overview: ${project.overview}`);
    lines.push(`- Stack: ${project.stack.join(', ')}`);
    lines.push('- Highlights:');
    for (const highlight of project.highlights) lines.push(`  - ${highlight}`);
    if (project.liveUrl) lines.push(`- Live: ${project.liveUrl}`);
    if (project.repoUrl) lines.push(`- Source: ${project.repoUrl}`);
    lines.push('');
  }

  lines.push('## Contact and citation', '');
  lines.push(`- Email Ridho Tamma: ${profile.email} (mailto:${profile.email})`);
  lines.push(`- Contact page: ${absolute('/contact')}`);
  lines.push(`- Location: ${profile.location}`);
  lines.push(`- Availability: ${profile.availability}`);
  lines.push(`- Preferred citation: ${profile.name}, ${profile.role} — ${profile.url}`);
  lines.push('');
  return lines.join('\n');
}

await writeFile(resolve(publicDir, 'sitemap.xml'), sitemap);
await writeFile(resolve(publicDir, 'robots.txt'), robots);
await writeFile(resolve(publicDir, 'llms.txt'), llmsIndex());
await writeFile(resolve(publicDir, 'llms-full.txt'), llmsFull());

console.log(`Generated sitemap.xml (${urls.length} URLs), robots.txt, llms.txt, and llms-full.txt`);
