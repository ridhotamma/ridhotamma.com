import { createFileRoute } from '@tanstack/react-router';
import { AboutPage } from '~/features/about/AboutPage';
import { buildSeo } from '~/lib/seo';

export const Route = createFileRoute('/about')({
  head: () =>
    buildSeo({
      title: 'About — Ridho Tamma | Full-Stack Developer in Indonesia',
      description:
        'Meet Ridho Tamma: a software engineer and full-stack developer in Karawang, Indonesia with 5+ years building SaaS platforms, commerce tools, and web products. See the toolkit, principles, and experience.',
      path: '/about',
      imageAlt: 'About Ridho Tamma',
      type: 'profile',
    }),
  component: AboutPage,
});
