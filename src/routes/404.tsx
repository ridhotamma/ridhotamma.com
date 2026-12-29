import { createFileRoute } from '@tanstack/react-router';
import { NotFoundPage } from '~/features/not-found/StatusPage';
import { buildSeo } from '~/lib/seo';

export const Route = createFileRoute('/404')({
  head: () =>
    buildSeo({
      title: 'Page not found — Ridho Tamma',
      description: 'The page you were looking for could not be found.',
      path: '/404',
      noindex: true,
    }),
  component: NotFoundPage,
});
