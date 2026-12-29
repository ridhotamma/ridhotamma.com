import { Link } from '@tanstack/react-router';
import { ColorBlock } from '~/components/ui/ColorBlock';
import { JsonLd } from '~/components/ui/JsonLd';
import { PillButton } from '~/components/ui/PillButton';
import { PillLink } from '~/components/ui/PillLink';
import { ProjectCard } from '~/components/ui/ProjectCard';
import { capabilities, profile } from '~/content/profile';
import { featuredProjects, projects } from '~/content/projects';
import { personSchema, websiteSchema } from '~/lib/seo';
import '~/features/home/HomePage.css';

export function HomePage() {
  return (
    <main id="main">
      <JsonLd data={[personSchema(), websiteSchema()]} />

      <section className="home-hero" aria-labelledby="hero-title">
        <div className="container">
          <h1 id="hero-title" className="display home-hero__title">
            Software that ships. Systems that scale.
          </h1>
          <p className="lead">{profile.intro}</p>
          <div className="home-hero__actions">
            <PillLink to="/projects" className="pill--responsive">
              See selected work
            </PillLink>
            <PillLink to="/contact" tone="outline" className="pill--responsive">
              Get in touch
            </PillLink>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="work-title">
        <div className="container">
          <div className="section-head">
            <h2 id="work-title" className="section-title">
              Selected work
            </h2>
            <Link to="/projects" className="text-link">
              All {projects.length} projects
            </Link>
          </div>
          <div className="project-grid">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} priority={index === 0} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="capabilities-title">
        <div className="container">
          <ColorBlock tone="cream" className="capabilities">
            <h2 id="capabilities-title" className="section-title capabilities__head">
              Platforms, stores, and stories.
            </h2>
            <ul className="capabilities__list">
              {capabilities.map((capability) => (
                <li className="capabilities__item" key={capability.title}>
                  <h3 className="item-title">{capability.title}</h3>
                  <p>{capability.body}</p>
                </li>
              ))}
            </ul>
          </ColorBlock>
        </div>
      </section>

      <section className="section" aria-labelledby="about-title">
        <div className="container">
          <ColorBlock tone="coral" className="home-about">
            <h2 id="about-title" className="section-title home-about__title">
              Senior craft, amplified by AI.
            </h2>
            <div className="home-about__body">
              <p className="lead">
                Five years of full-stack work, from small business tools to multi-tenant platforms.
              </p>
              <Link to="/about" className="text-link">
                More about me
              </Link>
            </div>
          </ColorBlock>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-title">
        <div className="container">
          <ColorBlock tone="lime" className="home-contact">
            <h2 id="contact-title" className="section-title">
              From idea to live product.
            </h2>
            <p className="lead home-contact__lead">
              Tell me what you&rsquo;re building. I&rsquo;ll reply with a clear next step.
            </p>
            <div className="home-contact__actions">
              <PillButton
                component="a"
                href={`mailto:${profile.email}`}
                className="pill--responsive"
              >
                Email me
              </PillButton>
              <PillLink to="/contact" tone="outline" className="pill--responsive">
                Start a project brief
              </PillLink>
            </div>
          </ColorBlock>
        </div>
      </section>
    </main>
  );
}
