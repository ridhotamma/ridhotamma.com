import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Stat } from '~/components/motion/Stat';
import { RevealGroup, RevealItem, RevealOnView, RevealText } from '~/components/motion/Reveal';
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
        <RevealGroup className="container">
          <div className="section-head home-work__head">
            <RevealText as="h2" id="work-title" className="section-title">
              Shipped, not mocked.
            </RevealText>
            <RevealText as="span" className="reveal-inline">
              <Link to="/projects" className="text-link home-work__link">
                All {projects.length} projects
              </Link>
            </RevealText>
          </div>

          <div className="work-grid">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} priority={index < 2} />
            ))}
          </div>
        </RevealGroup>
      </section>

      <section className="band band--soft home-statement" aria-labelledby="rescue-title">
        <RevealGroup className="container home-statement__grid">
          <RevealText as="h2" id="rescue-title" className="section-title">
            {rescueStory.title}
          </RevealText>
          <div className="home-statement__body">
            <RevealText as="p">{rescueStory.line}</RevealText>
            <RevealText as="span" className="reveal-inline">
              <Link to="/contact" search={{ topic: 'App cleanup & rescue' }} className="text-link">
                {rescueStory.link}
              </Link>
            </RevealText>
          </div>
        </RevealGroup>
      </section>

      <section className="section home-services" aria-labelledby="services-title">
        <RevealGroup className="container">
          <div className="section-head home-services__head">
            <RevealText as="h2" id="services-title" className="section-title">
              Five things I build and fix.
            </RevealText>
            <RevealText as="p" className="small home-services__note">
              Most projects need more than one.
            </RevealText>
          </div>

          <ul className="service-list">
            {services.map((service) => (
              <RevealOnView as="li" key={service.id}>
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
              </RevealOnView>
            ))}
          </ul>
        </RevealGroup>
      </section>

      <section className="band band--cream home-about" aria-labelledby="about-title">
        <RevealGroup className="container home-about__grid">
          <div className="home-about__copy">
            <RevealText as="h2" id="about-title" className="section-title">
              Five years of calm software.
            </RevealText>
            <RevealText as="p">{profile.about[0]}</RevealText>
            <RevealText as="p">{profile.about[1]}</RevealText>
            <RevealText as="span" className="reveal-inline">
              <Link to="/about" className="text-link home-about__link">
                More about me
              </Link>
            </RevealText>
          </div>

          <dl className="facts-grid">
            {trustFacts.map((fact) => (
              <Stat
                className="fact"
                key={fact.label}
                label={fact.label}
                labelClassName="small"
                value={fact.value}
              />
            ))}
          </dl>
        </RevealGroup>
      </section>

      <section className="band band--lime home-contact" aria-labelledby="contact-title">
        <RevealGroup className="container home-contact__inner">
          <div className="home-contact__copy">
            <RevealText as="h2" id="contact-title" className="section-title">
              Tell me what&rsquo;s slowing you down.
            </RevealText>
            <RevealText as="p">
              Send the rough version. I&rsquo;ll reply with a clear next step.
            </RevealText>
          </div>

          <RevealItem className="home-contact__actions">
            <PillButton component="a" href={`mailto:${profile.email}`} className="pill--responsive">
              Email me
            </PillButton>
            <PillLink to="/contact" tone="outline" className="pill--responsive">
              Start a project brief
            </PillLink>
          </RevealItem>
        </RevealGroup>
      </section>
    </main>
  );
}
