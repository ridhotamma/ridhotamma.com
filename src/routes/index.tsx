import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '~/features/home/HomePage';
import { buildSeo } from '~/lib/seo';

export const Route = createFileRoute('/')({
  head: () =>
    buildSeo({
      title: 'Ridho Tamma | Senior Software Engineer',
      description:
        'Senior software engineer in Karawang, Indonesia, building AI workflows, rescuing vibecoded apps, scaling systems, maintaining products, and building full-stack software and Roblox games.',
      path: '/',
      imageAlt: 'Ridho Tamma, Senior Software Engineer',
    }),
  component: HomePage,
});
