import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '~/features/contact/ContactPage';
import { buildSeo } from '~/lib/seo';

export const Route = createFileRoute('/contact')({
  head: () =>
    buildSeo({
      title: 'Contact — Ridho Tamma | Start a Project',
      description:
        'Have a project in mind? Contact Ridho Tamma, a full-stack developer in Indonesia, for SaaS platforms, POS and commerce tools, websites, or interactive web work.',
      path: '/contact',
      imageAlt: 'Contact Ridho Tamma',
    }),
  component: ContactPage,
});
