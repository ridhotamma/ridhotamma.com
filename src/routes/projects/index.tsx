import { createFileRoute } from '@tanstack/react-router';
import { projects } from '~/content/projects';
import { ProjectsPage } from '~/features/projects/ProjectsPage';
import { buildSeo } from '~/lib/seo';

export const Route = createFileRoute('/projects/')({
  head: () =>
    buildSeo({
      title: 'Projects — Ridho Tamma | SaaS, POS & Interactive Web',
      description: `Explore ${projects.length} projects shipped by Ridho Tamma: multi-tenant SaaS platforms, point-of-sale and commerce tools, marketing websites, and interactive editorial experiences for Kompas, Olsera, and more.`,
      path: '/projects',
      imageAlt: 'Selected projects by Ridho Tamma',
    }),
  component: ProjectsPage,
});
