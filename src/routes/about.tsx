import { createFileRoute } from '@tanstack/react-router';
import { AboutPage } from '~/features/about/AboutPage';
import { buildSeo } from '~/lib/seo';

export const Route = createFileRoute('/about')({
  head: () =>
    buildSeo({
      title: 'About | Ridho Tamma',
      description:
        'Meet Ridho Tamma, a senior software engineer in Karawang, Indonesia, with 5+ years and 28 shipped projects across AI workflows, app rescue, scalable systems, maintenance, full-stack builds, and Roblox games.',
      path: '/about',
      imageAlt: 'About Ridho Tamma',
      type: 'profile',
    }),
  component: AboutPage,
});
