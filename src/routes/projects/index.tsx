import { createFileRoute } from '@tanstack/react-router';
import { projects } from '~/content/projects';
import { ProjectsPage } from '~/features/projects/ProjectsPage';
import { buildSeo } from '~/lib/seo';

export const Route = createFileRoute('/projects/')({
  head: () =>
    buildSeo({
      title: 'Work | Ridho Tamma',
      description: `${projects.length} projects shipped by Ridho Tamma: SaaS dashboards, backend platforms, Chrome extensions, commerce tools, websites, and interactive editorial stories.`,
      path: '/projects',
      imageAlt: 'Selected work by Ridho Tamma',
    }),
  component: ProjectsPage,
});
