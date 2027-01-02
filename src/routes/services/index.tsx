import { createFileRoute } from '@tanstack/react-router';
import { ServicesPage } from '~/features/services/ServicesPage';
import { buildSeo } from '~/lib/seo';

export const Route = createFileRoute('/services/')({
  head: () =>
    buildSeo({
      title: 'Services | Ridho Tamma',
      description:
        'AI workflow automation, vibe code rescue and cleanup, scalable systems, system maintenance, full-stack software engineering, and Roblox game development from Ridho Tamma.',
      path: '/services',
      imageAlt: 'Services by Ridho Tamma',
    }),
  component: ServicesPage,
});
