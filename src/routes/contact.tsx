import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '~/features/contact/ContactPage';
import { buildSeo } from '~/lib/seo';

type ContactSearch = {
  topic?: string;
};

export const Route = createFileRoute('/contact')({
  validateSearch: (search: Record<string, unknown>): ContactSearch => {
    const topic = typeof search.topic === 'string' ? search.topic : undefined;
    return topic ? { topic } : {};
  },
  head: () =>
    buildSeo({
      title: 'Contact | Ridho Tamma',
      description:
        'Tell Ridho Tamma what is slowing you down. Get a clear next step for AI workflows, vibe code rescue, scalable systems, maintenance, full-stack builds, or Roblox games.',
      path: '/contact',
      imageAlt: 'Contact Ridho Tamma',
    }),
  component: ContactRoute,
});

function ContactRoute() {
  const { topic } = Route.useSearch();
  return <ContactPage initialTopic={topic} />;
}
