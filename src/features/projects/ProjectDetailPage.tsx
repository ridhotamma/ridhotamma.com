import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { RevealGroup, RevealItem, RevealOnView, RevealText } from '~/components/motion/Reveal';
import { JsonLd } from '~/components/ui/JsonLd';
import { PillButton } from '~/components/ui/PillButton';
import { PillLink } from '~/components/ui/PillLink';
import { ProjectScreenshot } from '~/components/ui/ProjectScreenshot';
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
    <main id="main" tabIndex={-1}>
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
            <nav className="breadcrumb intro-rise intro-order-0" aria-label="Breadcrumb">
              <Link to="/projects">Work</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{category.label}</span>
            </nav>

            <h1 className="display-s detail-head__title intro-rise intro-order-1">
              {project.name}
            </h1>
            <p className="lead detail-head__summary intro-rise intro-order-2">{project.summary}</p>

            <div className="detail-head__actions intro-rise intro-order-3">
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
              {project.repoUrl ? (
                <PillButton
                  component="a"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tone={project.liveUrl ? 'outline' : 'primary'}
                  className="pill--responsive"
                >
                  View source
                </PillButton>
              ) : null}
              <PillLink
                to="/projects"
                tone={project.liveUrl || project.repoUrl ? 'outline' : 'primary'}
                className="pill--responsive"
              >
                All projects
              </PillLink>
            </div>

            <ProjectScreenshot
              project={project}
              sizes="(max-width: 1200px) 100vw, 1120px"
              priority
              className="detail-hero intro-rise intro-order-4"
              logoClassName="project-logo--hero"
            />

            {project.gallery?.map((galleryImage) => (
              <ProjectScreenshot
                key={galleryImage.base}
                project={project}
                image={galleryImage}
                sizes="(max-width: 1200px) 100vw, 1120px"
                className="detail-gallery intro-rise intro-order-5"
                logoClassName="project-logo--hero"
              />
            ))}
          </div>
        </header>

        <section className="section detail-body" aria-label="Project details">
          <RevealGroup className="container detail-grid" stagger={0.06}>
            <aside className="detail-meta" aria-label="Project facts">
              <RevealItem className="detail-meta__item">
                <p className="small">Client</p>
                <p>{project.client}</p>
              </RevealItem>
              <RevealItem className="detail-meta__item">
                <p className="small">Category</p>
                <p>{category.label}</p>
              </RevealItem>
              <RevealItem className="detail-meta__item">
                <p className="small">Status</p>
                <p>{project.liveUrl ? 'Live' : project.repoUrl ? 'Open source' : 'Private'}</p>
              </RevealItem>
              <RevealItem className="detail-meta__item">
                <p className="small">Stack</p>
                <ul className="tag-list" aria-label={`${project.name} technologies`}>
                  {project.stack.map((item) => (
                    <li className="tag" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            </aside>

            <div className="detail-content">
              <div>
                <RevealText as="h2" className="section-title detail-section__title">
                  About the project
                </RevealText>
                <RevealText as="p" className="detail-overview">
                  {project.overview}
                </RevealText>
              </div>

              <div>
                <RevealText as="h3" className="item-title detail-section__subtitle">
                  What&rsquo;s inside
                </RevealText>
                <ul className="detail-highlights">
                  {project.highlights.map((highlight) => (
                    <RevealOnView as="li" key={highlight}>
                      {highlight}
                    </RevealOnView>
                  ))}
                </ul>
              </div>
            </div>
          </RevealGroup>
        </section>

        <section className="section detail-more-section" aria-labelledby="more-work-title">
          <RevealGroup className="container">
            <div className="section-head detail-more__head">
              <RevealText as="h2" id="more-work-title" className="section-title">
                More projects
              </RevealText>
              <RevealText as="span" className="reveal-inline">
                <Link to="/projects" className="text-link detail-more__link">
                  All {projects.length} projects
                </Link>
              </RevealText>
            </div>

            <div className="detail-more">
              {neighbours.map(({ project: item, label }) => (
                <RevealOnView key={item.slug}>
                  <Link to="/projects/$slug" params={{ slug: item.slug }} className="work-row">
                    <ProjectScreenshot
                      project={item}
                      sizes="120px"
                      className="work-row__media"
                      logoClassName="project-logo--thumb"
                    />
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
                </RevealOnView>
              ))}
            </div>
          </RevealGroup>
        </section>
      </article>
    </main>
  );
}
