import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { JsonLd } from '~/components/ui/JsonLd';
import { PillButton } from '~/components/ui/PillButton';
import { PillLink } from '~/components/ui/PillLink';
import { ProjectImage } from '~/components/ui/ProjectImage';
import { categoryMeta, getProjectNeighbours, projects, type Project } from '~/content/projects';
import { breadcrumbSchema, projectSchema } from '~/lib/seo';
import '~/features/projects/ProjectDetailPage.css';

type ProjectDetailPageProps = {
  project: Project;
};

export function ProjectDetailPage({ project }: ProjectDetailPageProps) {
  const { next, previous } = getProjectNeighbours(project.slug);
  const category = categoryMeta[project.category];
  const path = `/projects/${project.slug}`;
  const neighbours = [
    { project: previous, label: 'Previous project' },
    { project: next, label: 'Next project' },
  ];

  return (
    <main id="main">
      <JsonLd
        data={[
          projectSchema(project),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/projects' },
            { name: project.name, path },
          ]),
        ]}
      />

      <article>
        <header className="detail-head">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/projects">Work</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{category.label}</span>
            </nav>

            <h1 className="display-s detail-head__title">{project.name}</h1>
            <p className="lead detail-head__summary">{project.summary}</p>

            <div className="detail-head__actions">
              {project.liveUrl ? (
                <PillButton
                  component="a"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill--responsive"
                >
                  Visit live site
                </PillButton>
              ) : null}
              <PillLink
                to="/projects"
                tone={project.liveUrl ? 'outline' : 'primary'}
                className="pill--responsive"
              >
                All projects
              </PillLink>
            </div>

            <div className="detail-hero">
              <ProjectImage project={project} sizes="(max-width: 1200px) 100vw, 1120px" priority />
            </div>

            {project.gallery?.map((galleryImage) => (
              <div className="detail-gallery" key={galleryImage.base}>
                <ProjectImage
                  project={project}
                  image={galleryImage}
                  sizes="(max-width: 1200px) 100vw, 1120px"
                />
              </div>
            ))}
          </div>
        </header>

        <section className="section detail-body" aria-label="Project details">
          <div className="container detail-grid">
            <aside className="detail-meta" aria-label="Project facts">
              <div className="detail-meta__item">
                <p className="small">Client</p>
                <p>{project.client}</p>
              </div>
              <div className="detail-meta__item">
                <p className="small">Category</p>
                <p>{category.label}</p>
              </div>
              <div className="detail-meta__item">
                <p className="small">Status</p>
                <p>{project.liveUrl ? 'Live' : 'Private'}</p>
              </div>
              <div className="detail-meta__item">
                <p className="small">Stack</p>
                <ul className="tag-list" aria-label={`${project.name} technologies`}>
                  {project.stack.map((item) => (
                    <li className="tag" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="detail-content">
              <div>
                <h2 className="section-title detail-section__title">About the project</h2>
                <p className="detail-overview">{project.overview}</p>
              </div>

              <div>
                <h3 className="item-title detail-section__subtitle">What&rsquo;s inside</h3>
                <ul className="detail-highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section detail-more-section" aria-labelledby="more-work-title">
          <div className="container">
            <div className="section-head detail-more__head">
              <h2 id="more-work-title" className="section-title">
                More projects
              </h2>
              <Link to="/projects" className="text-link detail-more__link">
                All {projects.length} projects
              </Link>
            </div>

            <div className="detail-more">
              {neighbours.map(({ project: item, label }) => (
                <Link
                  key={item.slug}
                  to="/projects/$slug"
                  params={{ slug: item.slug }}
                  className="work-row"
                >
                  <div className="work-row__media">
                    <ProjectImage project={item} sizes="120px" />
                  </div>
                  <div className="work-row__copy">
                    <p className="small work-row__label">{label}</p>
                    <h3 className="item-title work-row__title">{item.name}</h3>
                  </div>
                  <ArrowUpRight
                    className="work-row__arrow"
                    size={18}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
