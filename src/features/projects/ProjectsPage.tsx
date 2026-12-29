import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { Link } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { JsonLd } from '~/components/ui/JsonLd';
import { PageHero } from '~/components/ui/PageHero';
import { ProjectImage } from '~/components/ui/ProjectImage';
import { categoryMeta, categoryOrder, projects, type ProjectCategory } from '~/content/projects';
import { breadcrumbSchema, projectsCollectionSchema } from '~/lib/seo';
import '~/features/projects/ProjectsPage.css';

type Filter = 'all' | ProjectCategory;

const filters: Array<{ id: Filter; label: string }> = [
  { id: 'all', label: 'All' },
  ...categoryOrder.map((id) => ({ id, label: categoryMeta[id].shortLabel })),
];

export function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>('all');

  const visibleCount = useMemo(
    () =>
      filter === 'all'
        ? projects.length
        : projects.filter((project) => project.category === filter).length,
    [filter],
  );

  return (
    <main id="main">
      <JsonLd
        data={[
          projectsCollectionSchema(projects),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/projects' },
          ]),
        ]}
      />

      <PageHero
        title="Work that earns its keep."
        lead={
          <>SaaS dashboards, POS tools, marketplaces, and editorial stories I&rsquo;ve shipped.</>
        }
        illustration="hero-work"
      />

      <section className="section projects-list-section" aria-label="Project list">
        <div className="container">
          <h2 className="visually-hidden">Project list</h2>
          <div className="projects-toolbar">
            <ToggleButtonGroup
              exclusive
              value={filter}
              onChange={(_event, next: Filter | null) => {
                if (next) setFilter(next);
              }}
              aria-label="Filter projects by category"
            >
              {filters.map((item) => (
                <ToggleButton key={item.id} value={item.id}>
                  {item.label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
            <p className="small projects-toolbar__count" role="status" aria-live="polite">
              Showing {visibleCount} of {projects.length} projects
            </p>
          </div>
          <div className="project-list">
            {projects.map((project, index) => {
              const visible = filter === 'all' || project.category === filter;
              return (
                <div className="project-cell" key={project.slug} hidden={!visible}>
                  <Link
                    to="/projects/$slug"
                    params={{ slug: project.slug }}
                    className="project-row"
                  >
                    <div className="project-row__media">
                      <ProjectImage
                        project={project}
                        sizes="(max-width: 640px) 112px, 176px"
                        priority={index < 3}
                      />
                    </div>
                    <div className="project-row__body">
                      <h3 className="item-title project-row__title">{project.name}</h3>
                      <p className="project-row__summary">{project.summary}</p>
                    </div>
                    <p className="small project-row__meta">
                      {categoryMeta[project.category].shortLabel}, {project.client}
                    </p>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
