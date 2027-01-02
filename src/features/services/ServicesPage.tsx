import { Stat } from '~/components/motion/Stat';
import { RevealGroup, RevealText } from '~/components/motion/Reveal';
import { JsonLd } from '~/components/ui/JsonLd';
import { PageHero } from '~/components/ui/PageHero';
import { PillButton } from '~/components/ui/PillButton';
import { PillLink } from '~/components/ui/PillLink';
import { ServiceList } from '~/components/ui/ServiceList';
import { profile, trustFacts } from '~/content/profile';
import { services } from '~/content/services';
import { ServiceCta } from '~/features/services/ServiceCta';
import { breadcrumbSchema, servicesCollectionSchema } from '~/lib/seo';
import '~/features/services/ServicesPage.css';

export function ServicesPage() {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd
        data={[
          servicesCollectionSchema(services),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        ]}
      />

      <PageHero
        title="Messy, stuck, or ready to grow?"
        lead="Six services for the software problems that keep showing up."
        illustration="hero-services"
        actions={
          <>
            <PillLink to="/contact" className="pill--responsive">
              Start a project
            </PillLink>
            <PillLink to="/projects" tone="outline" className="pill--responsive">
              See the work
            </PillLink>
          </>
        }
      />

      <section className="section services-index" aria-labelledby="services-index-title">
        <RevealGroup className="container">
          <div className="section-head services-index__head">
            <RevealText as="h2" id="services-index-title" className="section-title">
              Start with what hurts.
            </RevealText>
            <RevealText as="p" className="small services-index__note">
              Most projects need more than one.
            </RevealText>
          </div>

          <ServiceList services={services} />
        </RevealGroup>
      </section>

      <section className="band band--cream services-facts" aria-labelledby="services-facts-title">
        <RevealGroup className="container services-facts__inner">
          <div className="services-facts__copy">
            <RevealText as="h2" id="services-facts-title" className="section-title">
              Five years of proof.
            </RevealText>
            <RevealText as="p">
              Real projects, real users, and one person who stays accountable from first call to
              handover.
            </RevealText>
          </div>

          <dl className="services-facts__list">
            {trustFacts.map((fact) => (
              <Stat
                key={fact.label}
                className="services-fact"
                label={fact.label}
                labelClassName="small"
                value={fact.value}
              />
            ))}
          </dl>
        </RevealGroup>
      </section>

      <ServiceCta
        title="Not sure which one you need?"
        line="Describe the mess. I’ll point you to the right service and the first step."
        actions={
          <>
            <PillLink to="/contact" className="pill--responsive">
              Describe the problem
            </PillLink>
            <PillButton
              component="a"
              href={`mailto:${profile.email}`}
              tone="outline"
              className="pill--responsive"
            >
              Email me
            </PillButton>
          </>
        }
      />
    </main>
  );
}
