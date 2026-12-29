import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Illustration } from '~/components/ui/Illustration';
import { JsonLd } from '~/components/ui/JsonLd';
import { PageHero } from '~/components/ui/PageHero';
import { PillButton } from '~/components/ui/PillButton';
import { PillLink } from '~/components/ui/PillLink';
import { ProjectCard } from '~/components/ui/ProjectCard';
import { profile, rescueStory, services, trustFacts } from '~/content/profile';
import { featuredProjects, projects } from '~/content/projects';
import { personSchema, websiteSchema } from '~/lib/seo';
import '~/features/home/HomePage.css';

export function HomePage() {
  return (
    <main id="main">
      <JsonLd data={[personSchema(), websiteSchema()]} />

      <PageHero
        as="section"
        titleId="hero-title"
        title={
          <>
            Messy systems? <br />
            Good. I like those.
          </>
        }
        lead={profile.heroLead}
        illustration="hero-system"
        actions={
          <>
            <PillLink to="/contact" className="pill--responsive">
              Start a project
            </PillLink>
            <PillLink to="/projects" tone="outline" className="pill--responsive">
              See work
            </PillLink>
          </>
        }
      />

      <section className="section home-work" aria-labelledby="work-title">
        <div className="container">
          <div className="section-head home-work__head">
            <h2 id="work-title" className="section-title">
              Shipped, not mocked.
            </h2>
            <Link to="/projects" className="text-link home-work__link">
              All {projects.length} projects
            </Link>
          </div>

          <div className="work-grid">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} priority={index < 2} />
            ))}
          </div>
        </div>
      </section>

      <section className="band band--soft home-statement" aria-labelledby="rescue-title">
        <div className="container home-statement__grid">
          <h2 id="rescue-title" className="section-title">
            {rescueStory.title}
          </h2>
          <div className="home-statement__body">
            <p>{rescueStory.line}</p>
            <Link to="/contact" search={{ topic: 'App cleanup & rescue' }} className="text-link">
              {rescueStory.link}
            </Link>
          </div>
        </div>
      </section>

      <section className="section home-services" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head home-services__head">
            <h2 id="services-title" className="section-title">
              Five things I build and fix.
            </h2>
            <p className="small home-services__note">Most projects need more than one.</p>
          </div>

          <ul className="service-list">
            {services.map((service) => (
              <li key={service.id}>
                <Link to="/contact" search={{ topic: service.topic }} className="service-row">
                  <Illustration art={service.illustration} alt="" className="service-row__art" />
                  <span className="service-row__body">
                    <h3 className="item-title service-row__title">{service.title}</h3>
                    <span className="service-row__line">{service.line}</span>
                  </span>
                  <ArrowUpRight
                    className="service-row__arrow"
                    size={18}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band--cream home-about" aria-labelledby="about-title">
        <div className="container home-about__grid">
          <div className="home-about__copy">
            <h2 id="about-title" className="section-title">
              Five years of calm software.
            </h2>
            <p>{profile.about[0]}</p>
            <p>{profile.about[1]}</p>
            <Link to="/about" className="text-link home-about__link">
              More about me
            </Link>
          </div>

          <dl className="facts-grid">
            {trustFacts.map((fact) => (
              <div className="fact" key={fact.label}>
                <dt className="small">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band band--lime home-contact" aria-labelledby="contact-title">
        <div className="container home-contact__inner">
          <div className="home-contact__copy">
            <h2 id="contact-title" className="section-title">
              Tell me what&rsquo;s slowing you down.
            </h2>
            <p>Send the rough version. I&rsquo;ll reply with a clear next step.</p>
          </div>

          <div className="home-contact__actions">
            <PillButton component="a" href={`mailto:${profile.email}`} className="pill--responsive">
              Email me
            </PillButton>
            <PillLink to="/contact" tone="outline" className="pill--responsive">
              Start a project brief
            </PillLink>
          </div>
        </div>
      </section>
    </main>
  );
}
