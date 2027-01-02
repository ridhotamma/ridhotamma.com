import { createFileRoute, notFound } from '@tanstack/react-router';
import { categoryMeta, getProjectBySlug, type Project } from '~/content/projects';
import { ProjectDetailPage } from '~/features/projects/ProjectDetailPage';
import { buildSeo } from '~/lib/seo';

function projectDescription(project: Project): string {
  if (project.summary.length >= 110) return project.summary;
  const summary = project.summary.endsWith('.') ? project.summary : `${project.summary}.`;
  const withStack = `${summary} Built with ${project.stack.slice(0, 4).join(', ')}.`;
  return withStack.length <= 160 ? withStack : project.summary;
}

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
      title: `${project.name} | ${categoryMeta[project.category].shortLabel} | Ridho Tamma`,
      description: projectDescription(project),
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
