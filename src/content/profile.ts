import type { IllustrationName } from '~/content/illustrations';

export const profile = {
  name: 'Ridho Tamma',
  role: 'Senior Software Engineer',
  location: 'Karawang, Indonesia',
  email: 'ridho.tamma@gmail.com',
  url: 'https://ridhotamma.com',
  resumeUrl: 'https://www.cake.me/ridho-tamma',
  githubUrl: 'https://github.com/ridhotamma',
  linkedinUrl: 'https://www.linkedin.com/in/ridho-t-a1866719a/',
  availability: 'Open to freelance and remote work',
  intro:
    'I build AI workflow automations, rescue vibecoded apps, and design calm, scalable software.',
  heroLead:
    'Senior software engineer solving messy problems with calm software and automated workflows.',
  about: [
    'For 5+ years I have solved product problems across SaaS dashboards, POS tools, marketplaces, and editorial stories.',
    'I like getting to the root of a messy problem, fixing it without drama, and explaining it in plain language.',
  ],
} as const;

export const stats = [
  { value: '5+', label: 'Years experience' },
  { value: '28', label: 'Projects shipped' },
  { value: '4', label: 'Core domains' },
] as const;

export const trustFacts = [
  { value: '5+', label: 'Years shipping software' },
  { value: '28', label: 'Projects delivered' },
  { value: '4', label: 'Core domains' },
  { value: '1', label: 'Point of contact' },
] as const;

export const projectTypes = [
  { id: 'ai-automation', label: 'AI automation' },
  { id: 'app-rescue', label: 'App cleanup & rescue' },
  { id: 'new-product', label: 'New product build' },
  { id: 'something-else', label: 'Something else' },
] as const;

export type ProjectTypeLabel = (typeof projectTypes)[number]['label'];
export type ServiceTopic = ProjectTypeLabel | 'UI/UX design';

export type Service = {
  id: string;
  title: string;
  line: string;
  topic: ServiceTopic;
  illustration: IllustrationName;
};

export const services: Service[] = [
  {
    id: 'ai-automation',
    title: 'AI workflow automation',
    line: 'Automate the repetitive handoffs: leads, reports, replies, and internal tools.',
    topic: 'AI automation',
    illustration: 'ai-automation',
  },
  {
    id: 'app-rescue',
    title: 'Vibecoded app rescue',
    line: 'Turn AI-built apps into stable, secure, maintainable software.',
    topic: 'App cleanup & rescue',
    illustration: 'app-rescue',
  },
  {
    id: 'scalable-systems',
    title: 'Systems that scale',
    line: 'Clean data models and infrastructure that grow without a rewrite.',
    topic: 'New product build',
    illustration: 'scalable-systems',
  },
  {
    id: 'ai-integration',
    title: 'AI that fits your product',
    line: 'Chat, search, and summaries inside your product, with sensible guardrails.',
    topic: 'AI automation',
    illustration: 'ai-integration',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX that feels obvious',
    line: 'Clear flows and interfaces that feel obvious from the first click.',
    topic: 'UI/UX design',
    illustration: 'ui-ux',
  },
];

export const rescueStory = {
  title: 'Built fast? Now make it last.',
  line: 'I keep what works, fix what does not, and leave a codebase you can build on.',
  link: 'Get my app rescued',
} as const;

export const principles = [
  {
    title: 'Clear beats clever.',
    body: 'Code, notes, and handovers your team can read on a Monday morning.',
  },
  {
    title: 'Small steps, shipped.',
    body: 'Working pieces early and often, without a big reveal at the end.',
  },
  {
    title: 'Fix the cause, not the symptom.',
    body: 'I find out why something broke so the same bug stays fixed.',
  },
  {
    title: 'You own what I build.',
    body: 'Clean docs and no mystery glue, so your team can keep going without me.',
  },
] as const;

export const toolkit = [
  {
    group: 'Frontend',
    items: [
      'React.js',
      'Vue.js',
      'Next.js',
      'TanStack',
      'TypeScript',
      'Material UI',
      'Tailwind CSS',
      'Vite',
    ],
  },
  {
    group: 'Backend',
    items: [
      'Node.js',
      'Bun',
      'Elysia JS',
      'Express JS',
      'Python Django',
      'Java Spring Boot',
      'Drizzle',
      'Prisma',
    ],
  },
  {
    group: 'Data and infrastructure',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'AWS', 'Git'],
  },
  {
    group: 'Workflow and AI',
    items: ['Cursor', 'GitHub Copilot', 'AI-assisted development'],
  },
] as const;
