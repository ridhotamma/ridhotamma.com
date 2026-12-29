import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '~/features/home/HomePage';
import { buildSeo } from '~/lib/seo';

export const Route = createFileRoute('/')({
  head: () =>
    buildSeo({
      title: 'Ridho Tamma — Software Engineer & Full-Stack Developer',
      description:
        'Ridho Tamma is a full-stack developer in Karawang, Indonesia, building SaaS platforms, commerce tools, and editorial web products.',
      path: '/',
      imageAlt: 'Ridho Tamma — Software that ships. Systems that scale.',
    }),
  component: HomePage,
});
