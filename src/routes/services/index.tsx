import { createFileRoute } from '@tanstack/react-router';
import { profile } from '~/content/profile';
import { ServicesPage } from '~/features/services/ServicesPage';
import { buildSeo } from '~/lib/seo';

export const Route = createFileRoute('/services/')({
  head: () =>
    buildSeo({
      title: 'Services | Ridho Tamma',
      description:
        'AI workflow automation, vibe code rescue, scalable systems, system maintenance, full-stack engineering, and Roblox game development from Ridho Tamma.',
      path: '/services',
      imageAlt: `${profile.name}, ${profile.role}`,
    }),
  component: ServicesPage,
});
