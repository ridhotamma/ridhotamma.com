export const profile = {
  name: 'Ridho Tamma',
  role: 'Software Engineer & Full-Stack Developer',
  location: 'Karawang, Indonesia',
  email: 'ridho.tamma@gmail.com',
  url: 'https://ridhotamma.com',
  company: 'Olsera',
  resumeUrl: 'https://www.cake.me/ridho-tamma',
  githubUrl: 'https://github.com/ridhotamma',
  linkedinUrl: 'https://linkedin.com/in/ridhotamma',
  availability: 'Open to freelance and remote work',
  intro: 'I build SaaS platforms, commerce tools, and editorial products.',
  about: [
    'I build software that works, from small business tools to SaaS platforms used by thousands of users.',
    'I combine solid engineering with AI-assisted workflows to ship faster without cutting quality.',
  ],
} as const;

export const stats = [
  { value: '5+', label: 'Years experience' },
  { value: '25', label: 'Projects shipped' },
  { value: '4', label: 'Core domains' },
] as const;

export const capabilities = [
  {
    title: 'SaaS platforms',
    body: 'Multi-tenant products, admin back offices, roles, and the APIs behind them.',
  },
  {
    title: 'POS & commerce',
    body: 'Cashier screens, catalogs, inventory, printing, and loyalty programs.',
  },
  {
    title: 'Websites & interactive stories',
    body: 'Marketing sites and editorial features with motion, maps, and data.',
  },
  {
    title: 'AI-assisted delivery',
    body: 'Modern tooling and review discipline that shorten the path to launch.',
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
