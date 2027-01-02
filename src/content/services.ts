import type { IllustrationName } from '~/content/illustrations';
import type { ProjectTypeLabel } from '~/content/profile';

export type ServiceSlug =
  | 'ai-workflow'
  | 'vibe-code-rescue'
  | 'scalable-systems'
  | 'system-maintenance'
  | 'full-stack-software-engineering'
  | 'roblox-game-development';

export type ServiceSectionKey = 'offer' | 'process' | 'proof' | 'faq';

export type ServiceItem = {
  title: string;
  line: string;
};

export type ServiceStep = {
  title: string;
  line: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceProof =
  | {
      kind: 'projects';
      title: string;
      line: string;
      projectSlugs: string[];
    }
  | {
      kind: 'facts';
      title: string;
      line: string;
    };

export type ServiceDetail = {
  slug: ServiceSlug;
  title: string;
  line: string;
  illustration: IllustrationName;
  topic: ProjectTypeLabel;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroTitle: string;
  heroLead: string;
  heroArt: IllustrationName;
  featureArt: IllustrationName;
  primaryCta: string;
  heroLinkLabel: string;
  heroLinkHref: string;
  band: 'soft' | 'cream';
  problem: {
    title: string;
    line: string;
    signs: string[];
    artCaption: string;
  };
  offer: {
    title: string;
    items: ServiceItem[];
  };
  process: {
    title: string;
    steps: ServiceStep[];
  };
  proof: ServiceProof;
  faq: {
    title: string;
    items: ServiceFaq[];
  };
  cta: {
    title: string;
    line: string;
    buttonLabel: string;
  };
  order: ServiceSectionKey[];
};

export const services: ServiceDetail[] = [
  {
    slug: 'ai-workflow',
    title: 'AI workflow automation',
    line: 'Automate the repetitive handoffs: leads, reports, replies, and internal tools.',
    illustration: 'ai-automation',
    topic: 'AI workflow',
    metaTitle: 'AI Workflow Automation | Ridho Tamma',
    keywords: [
      'AI automation service',
      'AI workflow automation',
      'business process automation',
      'AI integration',
      'internal tools automation',
      'lead routing automation',
      'report automation',
    ],
    metaDescription:
      'Turn repetitive handoffs into AI workflows with clear human checks. I build useful internal tools and document them so your team can own them.',
    heroTitle: 'Stop being the human API.',
    heroLead: 'I turn repetitive handoffs into AI workflows with a human check.',
    heroArt: 'service-ai-workflow',
    featureArt: 'service-ai-workflow-flow',
    primaryCta: 'Map my workflow',
    heroLinkLabel: 'See what changes',
    heroLinkHref: '#offer',
    band: 'cream',
    problem: {
      title: 'Your team is the integration.',
      line: 'It works because someone remembers every step.',
      signs: [
        'Leads arrive in three different inboxes.',
        'Reports get copied from tool to sheet.',
        'One missed handoff turns into a lost customer.',
      ],
      artCaption: 'Trigger, draft, check, send. No black box.',
    },
    offer: {
      title: 'What I automate',
      items: [
        {
          title: 'Inbound leads',
          line: 'Qualify, enrich, and route new leads automatically.',
        },
        {
          title: 'Reports and summaries',
          line: 'Pull updates into one timely digest.',
        },
        {
          title: 'Customer replies',
          line: 'Draft answers in your voice, then wait for approval.',
        },
        {
          title: 'Internal handoffs',
          line: 'Move requests between forms, sheets, chats, and databases.',
        },
      ],
    },
    process: {
      title: 'How we build it',
      steps: [
        {
          title: 'Map the handoff',
          line: 'We trace one messy task end to end.',
        },
        {
          title: 'Build the loop',
          line: 'I connect your tools and add AI with a human check.',
        },
        {
          title: 'Watch it work',
          line: 'We test real cases, fix edge cases, and document changes.',
        },
      ],
    },
    proof: {
      kind: 'projects',
      title: 'AI on the job',
      line: 'Two shipped products where AI does real work.',
      projectSlugs: ['applypilot', 'charlie-system'],
    },
    faq: {
      title: 'Before you automate',
      items: [
        {
          question: 'Do I need new tools?',
          answer: 'Usually no. I connect what you already use and remove the copy-paste.',
        },
        {
          question: 'What if AI gets it wrong?',
          answer: 'You get a review step, clear logs, and a safe fallback.',
        },
        {
          question: 'How should we start?',
          answer: 'One narrow workflow is best. Scope and price come next.',
        },
      ],
    },
    cta: {
      title: 'Put the handoff on rails.',
      line: 'Show me the task your team dreads.',
      buttonLabel: 'Map my workflow',
    },
    order: ['offer', 'process', 'proof', 'faq'],
  },
  {
    slug: 'vibe-code-rescue',
    title: 'Vibe code rescue & cleanup',
    line: 'Turn AI-built apps into stable, secure, maintainable software.',
    illustration: 'app-rescue',
    topic: 'Vibe code rescue',
    metaTitle: 'Vibe Code Rescue and Cleanup | Ridho Tamma',
    keywords: [
      'vibe coding cleanup',
      'vibe code rescue',
      'vibecoded app rescue',
      'AI-built app cleanup',
      'fix AI-generated app',
      'app security cleanup',
      'codebase cleanup',
      'software rescue',
    ],
    metaDescription:
      'Turn AI-built prototypes into stable, secure software. I keep what works, fix what is risky, and clean the foundation. You get a codebase your team can maintain.',
    heroTitle: 'Rescue the app AI built.',
    heroLead: 'I turn fast prototypes into stable software your team can keep shipping.',
    heroArt: 'service-vibe-rescue',
    featureArt: 'service-vibe-rescue-before-after',
    primaryCta: 'Get my app rescued',
    heroLinkLabel: 'See what gets fixed',
    heroLinkHref: '#offer',
    band: 'soft',
    problem: {
      title: 'It passed the demo. Barely.',
      line: 'AI-built apps move fast, then hide sharp edges until real users arrive.',
      signs: [
        'The same bug returns in a new place.',
        'Secrets sit in the client. Rules live in the UI.',
        'A new feature feels like defusing a bomb.',
      ],
      artCaption: 'Out with the tangle. In with a readable foundation.',
    },
    offer: {
      title: 'What gets fixed',
      items: [
        {
          title: 'Security and access',
          line: 'Secrets move server-side, permissions get checked, inputs get questioned.',
        },
        {
          title: 'Data and state',
          line: 'Clear schemas, safe migrations, and one source of truth.',
        },
        {
          title: 'Structure and tests',
          line: 'Readable modules and tests around the flows that make money.',
        },
        {
          title: 'Deploy and recovery',
          line: 'Repeatable releases, useful logs, backups, and a rollback path.',
        },
      ],
    },
    process: {
      title: 'The rescue order',
      steps: [
        {
          title: 'Triage first',
          line: 'Find the dangerous, fragile, and urgent.',
        },
        {
          title: 'Stabilize',
          line: 'Fix access, data, and money first.',
        },
        {
          title: 'Clean up',
          line: 'Refactor in steps, add guardrails, document.',
        },
      ],
    },
    proof: {
      kind: 'projects',
      title: 'Built to hold up',
      line: 'Products with complex data, real users, and no room for drama.',
      projectSlugs: ['bunwrite', 'pesanle-point-of-sale'],
    },
    faq: {
      title: 'Before you panic',
      items: [
        {
          question: 'Can you fix code you didn’t write?',
          answer: 'Yes. Keep what works. Fix what hurts.',
        },
        {
          question: 'A full rewrite?',
          answer: 'Only if needed. Most fixes are targeted.',
        },
        {
          question: 'What do you need from me?',
          answer: 'Repo access, top risk, one call.',
        },
      ],
    },
    cta: {
      title: 'Tell me what broke.',
      line: 'Send the repo, error, or scary bug.',
      buttonLabel: 'Get my app rescued',
    },
    order: ['proof', 'offer', 'process', 'faq'],
  },
  {
    slug: 'scalable-systems',
    title: 'Scalable systems',
    line: 'Clean data models and infrastructure that grow without a rewrite.',
    illustration: 'scalable-systems',
    topic: 'Scalable systems',
    metaTitle: 'Scalable Systems and Architecture | Ridho Tamma',
    keywords: [
      'scalable systems',
      'software architecture',
      'database design',
      'API design',
      'system scalability',
      'cloud infrastructure',
      'migration',
    ],
    metaDescription:
      'Clean data models, API boundaries, and infrastructure that grow without a rewrite. I ship architecture and migration work in safe slices.',
    heroTitle: 'Grow without rewriting everything.',
    heroLead: 'Clean data models and infrastructure that handle your next stage.',
    heroArt: 'service-scalable-systems',
    featureArt: 'service-scalable-systems-blocks',
    primaryCta: 'Plan my architecture',
    heroLinkLabel: 'See what I design',
    heroLinkHref: '#offer',
    band: 'cream',
    problem: {
      title: 'Your first version has a ceiling.',
      line: 'It got you launched. Now every feature adds cracks.',
      signs: [
        'One database change breaks three screens.',
        'Reports crawl while checkout waits.',
        'Only one person can deploy.',
      ],
      artCaption: 'Good architecture means fewer surprises, not more servers.',
    },
    offer: {
      title: 'What I design',
      items: [
        {
          title: 'Data models',
          line: 'Schemas that fit your business and survive new features.',
        },
        {
          title: 'API boundaries',
          line: 'Clear contracts between UI, services, jobs, and integrations.',
        },
        {
          title: 'Infrastructure',
          line: 'Deployment, queues, caching, backups, and right-sized monitoring.',
        },
        {
          title: 'Migration path',
          line: 'A practical route from today, shipped in safe slices.',
        },
      ],
    },
    process: {
      title: 'Getting there',
      steps: [
        {
          title: 'Find the ceiling',
          line: 'Trace where load and manual work pile up.',
        },
        {
          title: 'Draw the target',
          line: 'A simple map of data, services, tradeoffs.',
        },
        {
          title: 'Ship in slices',
          line: 'Each slice leaves production working.',
        },
      ],
    },
    proof: {
      kind: 'projects',
      title: 'Systems in use',
      line: 'Backends and platforms built for real data, real load, and real teams.',
      projectSlugs: ['bunwrite', 'one-portal-cms'],
    },
    faq: {
      title: 'Before we redraw',
      items: [
        {
          question: 'Do we need microservices?',
          answer: 'Usually no. Boundaries beat more services.',
        },
        {
          question: 'Can you work with our stack?',
          answer: 'Yes: React, Vue, Bun, Node, Python, Java, Docker.',
        },
        {
          question: 'First step?',
          answer: 'Reviewed plan, ranked risks, one deployable slice.',
        },
      ],
    },
    cta: {
      title: 'Stop bracing for growth.',
      line: 'Bring the diagram, bottleneck, or fear.',
      buttonLabel: 'Plan my architecture',
    },
    order: ['offer', 'proof', 'process', 'faq'],
  },
  {
    slug: 'system-maintenance',
    title: 'System maintenance',
    line: 'Monitoring, fixes, and steady improvements after launch.',
    illustration: 'maintenance',
    topic: 'System maintenance',
    metaTitle: 'System Maintenance and Support | Ridho Tamma',
    keywords: [
      'system maintenance',
      'software maintenance service',
      'application maintenance',
      'bug fixing',
      'monitoring and alerts',
      'backup and recovery',
      'monthly support',
    ],
    metaDescription:
      'Keep your product healthy after launch with monitoring, fixes, upgrades, and backups. One senior engineer handles steady improvements every month.',
    heroTitle: 'Keep it running. Keep it improving.',
    heroLead: 'Ongoing fixes, monitoring, and improvements without the fire drills.',
    heroArt: 'service-maintenance',
    featureArt: 'service-maintenance-cycle',
    primaryCta: 'Get a maintenance plan',
    heroLinkLabel: 'See what is covered',
    heroLinkHref: '#offer',
    band: 'soft',
    problem: {
      title: 'Launch is the easy part.',
      line: 'The real cost shows up in quiet weeks.',
      signs: [
        'Small bugs sit in a list for months.',
        'Nobody notices a broken job until a customer does.',
        'Updates feel risky because no one owns it.',
      ],
      artCaption: 'A calm product is watched, patched, backed up, and improved.',
    },
    offer: {
      title: 'What I cover',
      items: [
        {
          title: 'Monitoring and alerts',
          line: 'Know what broke and how bad before users do.',
        },
        {
          title: 'Fixes and upgrades',
          line: 'Bugs, dependencies, patches, and small features monthly.',
        },
        {
          title: 'Backups and recovery',
          line: 'Tested restores, runbooks, and fewer weak spots.',
        },
        {
          title: 'Monthly improvements',
          line: 'A short review of what slowed you down and what follows.',
        },
      ],
    },
    process: {
      title: 'How it runs',
      steps: [
        {
          title: 'Audit the setup',
          line: 'I review code, hosting, backups, and risks.',
        },
        {
          title: 'Set the rhythm',
          line: 'We agree what gets watched, fixed, and requested.',
        },
        {
          title: 'Improve every month',
          line: 'You get working software, plain updates, fewer surprises.',
        },
      ],
    },
    proof: {
      kind: 'projects',
      title: 'Built for daily use',
      line: 'Products where reliability is the feature, not an afterthought.',
      projectSlugs: ['charlie-system', 'olsera-backoffice'],
    },
    faq: {
      title: 'Before you sign off',
      items: [
        {
          question: 'Are you replacing our team?',
          answer: 'No. I take the load and document what your team owns.',
        },
        {
          question: 'What about emergencies?',
          answer: 'We agree on coverage and escalation first. No vague promises.',
        },
        {
          question: 'Can we start with an audit?',
          answer: 'Yes. The audit stands alone, and fixes can follow.',
        },
      ],
    },
    cta: {
      title: 'Stop waiting for downtime.',
      line: 'Tell me what’s running, what’s fragile, and who gets paged.',
      buttonLabel: 'Get a maintenance plan',
    },
    order: ['process', 'offer', 'proof', 'faq'],
  },
  {
    slug: 'full-stack-software-engineering',
    title: 'Full-stack software engineering',
    line: 'Product, API, database, and UI built as one dependable system.',
    illustration: 'full-stack',
    topic: 'Full-stack build',
    metaTitle: 'Full-Stack Software Engineering | Ridho Tamma',
    keywords: [
      'full-stack software engineering',
      'full-stack developer',
      'freelance full-stack engineer',
      'SaaS development',
      'web app development',
      'API development',
      'React developer',
      'Bun developer',
    ],
    metaDescription:
      'One senior engineer builds your full-stack product from UI to database. I work with React, Vue, Next.js, TanStack, Bun, Node, Python, Java, PostgreSQL, and Docker.',
    heroTitle: 'One builder. The whole product.',
    heroLead: 'Frontend, backend, data, and deployment that fit together from day one.',
    heroArt: 'service-full-stack',
    featureArt: 'service-full-stack-layers',
    primaryCta: 'Scope my product',
    heroLinkLabel: 'See how I ship',
    heroLinkHref: '#process',
    band: 'cream',
    problem: {
      title: 'Half a stack still breaks.',
      line: 'When UI, backend, and data split, gaps appear.',
      signs: [
        'The UI promises what the API can’t.',
        'Every new screen needs another rewrite.',
        'Auth, billing, and data live apart.',
      ],
      artCaption: 'One person who owns the whole path leaves no gaps.',
    },
    offer: {
      title: 'What I build',
      items: [
        {
          title: 'Product interfaces',
          line: 'Fast React, Vue, or TanStack screens for work.',
        },
        {
          title: 'Backend and APIs',
          line: 'Clear Bun, Node, Python, or Java APIs.',
        },
        {
          title: 'Data and jobs',
          line: 'PostgreSQL, MongoDB, Redis, queues, imports, reports.',
        },
        {
          title: 'Deploy and handover',
          line: 'Docker, cloud hosting, monitoring, docs, readable code.',
        },
      ],
    },
    process: {
      title: 'How I ship',
      steps: [
        {
          title: 'Cut the scope',
          line: 'We pick one workflow that proves the product matters.',
        },
        {
          title: 'Build the slice',
          line: 'UI, API, and data work together from the first version.',
        },
        {
          title: 'Harden and hand off',
          line: 'Tests, docs, and deployment come before polish.',
        },
      ],
    },
    proof: {
      kind: 'projects',
      title: 'Shipped end to end',
      line: 'Different stacks, one goal: software that works from click to database.',
      projectSlugs: ['annajah-orphancare', 'pesanle-seller-dashboard'],
    },
    faq: {
      title: 'Before the first commit',
      items: [
        {
          question: 'Can you work with our team?',
          answer: 'Yes. I can lead, join, or hand over after release.',
        },
        {
          question: 'Your stack or mine?',
          answer: 'The one your team can maintain. React, Vue, Bun, Node.',
        },
        {
          question: 'How do we cut scope?',
          answer: 'Ship the smallest useful release.',
        },
      ],
    },
    cta: {
      title: 'Bring the product. Get clarity.',
      line: 'Tell me what you’re building, who it is for, and what matters.',
      buttonLabel: 'Scope my product',
    },
    order: ['offer', 'process', 'proof', 'faq'],
  },
  {
    slug: 'roblox-game-development',
    title: 'Roblox game development',
    line: 'Gameplay systems, backend, and updates for Roblox experiences.',
    illustration: 'roblox',
    topic: 'Roblox game dev',
    metaTitle: 'Roblox Game Development | Ridho Tamma',
    keywords: [
      'Roblox game development',
      'Roblox developer',
      'Roblox scripting',
      'Roblox gameplay systems',
      'Roblox backend',
      'Roblox DataStore',
      'R6 avatar',
      'Roblox game systems',
    ],
    metaDescription:
      'A senior software engineer builds your Roblox game from idea to playable loop. I build gameplay loops, inventories, saves, economy systems, UI, backend, and safe updates.',
    heroTitle: 'From idea to playable world.',
    heroLead: 'I build gameplay loops, systems, and backends for Roblox games.',
    heroArt: 'service-roblox',
    featureArt: 'service-roblox-loop',
    primaryCta: 'Pitch my game',
    heroLinkLabel: 'See the build loop',
    heroLinkHref: '#process',
    band: 'soft',
    problem: {
      title: 'Ideas need a playable loop.',
      line: 'Players decide fast. The systems must hold.',
      signs: [
        'First session is fun, then nothing brings them back.',
        'Saves break when two players interact.',
        'Updates stop because no one remembers why.',
      ],
      artCaption: 'Start with fun. Make data and updates hold.',
    },
    offer: {
      title: 'What ships',
      items: [
        {
          title: 'Core gameplay',
          line: 'Movement, combat, progression, quests, replay.',
        },
        {
          title: 'Game systems',
          line: 'Inventories, shops, currencies, saves, leaderboards, player data.',
        },
        {
          title: 'Interfaces and feel',
          line: 'Clear HUD, menus, feedback, onboarding.',
        },
        {
          title: 'Backend and updates',
          line: 'DataStore or custom services, anti-exploit checks, safe updates.',
        },
      ],
    },
    process: {
      title: 'The build loop',
      steps: [
        {
          title: 'Find the fun',
          line: 'Define the core loop, first session, and smallest build.',
        },
        {
          title: 'Build and test',
          line: 'Ship playable builds, test with real players.',
        },
        {
          title: 'Polish and update',
          line: 'Balance, fix, document, and ship drops safely.',
        },
      ],
    },
    proof: {
      kind: 'facts',
      title: 'Software discipline, game pace.',
      line: 'Roblox games are software. I bring 5+ years, 28 projects.',
    },
    faq: {
      title: 'Before you pitch',
      items: [
        {
          question: 'Start fresh or join a game?',
          answer: 'Both. I start fresh or extend live games.',
        },
        {
          question: 'Can you handle the backend too?',
          answer: 'Yes. Saves, shops, and purchases are software. I build to last.',
        },
        {
          question: 'What’s the first step?',
          answer: 'The pitch, references, and first goal. We shape the rest.',
        },
      ],
    },
    cta: {
      title: 'Bring the idea. Make it playable.',
      line: 'Send the pitch, genre, or mechanic you love.',
      buttonLabel: 'Pitch my game',
    },
    order: ['offer', 'process', 'proof', 'faq'],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return services.find((service) => service.slug === slug);
}
