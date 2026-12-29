import { createFileRoute, notFound } from '@tanstack/react-router';
import { getCategoryLabel, getProjectBySlug } from '~/content/projects';
import { ProjectDetailPage } from '~/features/projects/ProjectDetailPage';
import { buildSeo } from '~/lib/seo';

export const Route = createFileRoute('/projects/$slug')({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    if (!project) return {};
    return buildSeo({
      title: `${project.name} — ${getCategoryLabel(project.category)} | Ridho Tamma`,
      description: project.summary,
      path: `/projects/${project.slug}`,
      image: `/og/${project.slug}.jpg`,
      imageAlt: `${project.name} by Ridho Tamma`,
      type: 'article',
    });
  },
  component: ProjectDetailRoute,
});

function ProjectDetailRoute() {
  const { project } = Route.useLoaderData();
  return <ProjectDetailPage project={project} />;
}
