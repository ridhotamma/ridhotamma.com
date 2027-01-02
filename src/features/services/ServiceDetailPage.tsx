import type { ComponentType } from 'react';
import { Stat } from '~/components/motion/Stat';
import { RevealGroup, RevealItem, RevealOnView, RevealText } from '~/components/motion/Reveal';
import { Illustration } from '~/components/ui/Illustration';
import { JsonLd } from '~/components/ui/JsonLd';
import { PageHero } from '~/components/ui/PageHero';
import { PillButton } from '~/components/ui/PillButton';
import { PillLink } from '~/components/ui/PillLink';
import { ProjectCard } from '~/components/ui/ProjectCard';
import { trustFacts } from '~/content/profile';
import { getProjectBySlug } from '~/content/projects';
import type { ServiceDetail, ServiceSectionKey } from '~/content/services';
import { ServiceCta } from '~/features/services/ServiceCta';
import { breadcrumbSchema, faqPageSchema, serviceSchema, serviceWebPageSchema } from '~/lib/seo';
import '~/features/services/ServiceDetailPage.css';

function ProblemSection({ service }: { service: ServiceDetail }) {
  return (
    <section
      className={`band band--${service.band} service-problem`}
      aria-labelledby="problem-title"
    >
      <RevealGroup className="container service-problem__grid">
        <div className="service-problem__copy">
          <RevealText as="h2" id="problem-title" className="section-title">
            {service.problem.title}
          </RevealText>
          <RevealText as="p" className="service-problem__line">
            {service.problem.line}
          </RevealText>
          <ul className="service-signs">
            {service.problem.signs.map((sign) => (
              <RevealItem as="li" key={sign}>
                {sign}
              </RevealItem>
            ))}
          </ul>
        </div>

        <RevealItem as="figure" className="service-problem__figure">
          <Illustration art={service.featureArt} className="service-problem__art" />
          <figcaption className="small service-problem__caption">
            {service.problem.artCaption}
          </figcaption>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}

function OfferSection({ service }: { service: ServiceDetail }) {
  return (
    <section className="section service-offer" id="offer" aria-labelledby="offer-title">
      <RevealGroup className="container">
        <div className="section-head service-section-head">
          <RevealText as="h2" id="offer-title" className="section-title">
            {service.offer.title}
          </RevealText>
        </div>

        <ul className="service-offer__list">
          {service.offer.items.map((item) => (
            <RevealOnView as="li" className="service-offer__item" key={item.title}>
              <h3 className="item-title service-offer__title">{item.title}</h3>
              <p>{item.line}</p>
            </RevealOnView>
          ))}
        </ul>
      </RevealGroup>
    </section>
  );
}

function ProcessSection({ service }: { service: ServiceDetail }) {
  return (
    <section className="section service-process" id="process" aria-labelledby="process-title">
      <RevealGroup className="container">
        <div className="section-head service-section-head">
          <RevealText as="h2" id="process-title" className="section-title">
            {service.process.title}
          </RevealText>
        </div>

        <ol className="service-process__steps">
          {service.process.steps.map((step, index) => (
            <RevealOnView as="li" className="service-process__step" key={step.title}>
              <span className="service-process__num" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="item-title">{step.title}</h3>
              <p>{step.line}</p>
            </RevealOnView>
          ))}
        </ol>
      </RevealGroup>
    </section>
  );
}

function ProofSection({ service }: { service: ServiceDetail }) {
  const { proof } = service;

  if (proof.kind === 'facts') {
    return (
      <section className="band band--cream service-facts" id="proof" aria-labelledby="proof-title">
        <RevealGroup className="container service-facts__inner">
          <div className="service-facts__copy">
            <RevealText as="h2" id="proof-title" className="section-title">
              {proof.title}
            </RevealText>
            <RevealText as="p" className="service-facts__line">
              {proof.line}
            </RevealText>
          </div>

          <dl className="service-facts__list">
            {trustFacts.map((fact) => (
              <Stat
                key={fact.label}
                className="service-fact"
                label={fact.label}
                labelClassName="small"
                value={fact.value}
              />
            ))}
          </dl>
        </RevealGroup>
      </section>
    );
  }

  const proofProjects = proof.projectSlugs.flatMap((slug) => {
    const project = getProjectBySlug(slug);
    return project ? [project] : [];
  });

  return (
    <section className="section service-proof" id="proof" aria-labelledby="proof-title">
      <RevealGroup className="container">
        <div className="section-head service-section-head">
          <RevealText as="h2" id="proof-title" className="section-title">
            {proof.title}
          </RevealText>
          <RevealText as="p" className="small service-section-head__note">
            {proof.line}
          </RevealText>
        </div>

        <div className="service-proof__grid">
          {proofProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </RevealGroup>
    </section>
  );
}

function FaqSection({ service }: { service: ServiceDetail }) {
  return (
    <section className="section service-faq" id="faq" aria-labelledby="faq-title">
      <RevealGroup className="container service-faq__grid">
        <div className="service-faq__intro">
          <RevealText as="h2" id="faq-title" className="section-title">
            {service.faq.title}
          </RevealText>
        </div>

        <dl className="service-faq__list">
          {service.faq.items.map((item) => (
            <RevealOnView as="div" className="service-faq__item" key={item.question}>
              <dt>{item.question}</dt>
              <dd>{item.answer}</dd>
            </RevealOnView>
          ))}
        </dl>
      </RevealGroup>
    </section>
  );
}

const sectionComponents: Record<ServiceSectionKey, ComponentType<{ service: ServiceDetail }>> = {
  offer: OfferSection,
  process: ProcessSection,
  proof: ProofSection,
  faq: FaqSection,
};

export function ServiceDetailPage({ service }: { service: ServiceDetail }) {
  const path = `/services/${service.slug}`;

  return (
    <main id="main" tabIndex={-1}>
      <JsonLd
        data={[
          serviceSchema(service),
          faqPageSchema(service),
          serviceWebPageSchema(service),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.title, path },
          ]),
        ]}
      />

      <PageHero
        title={service.heroTitle}
        lead={service.heroLead}
        illustration={service.heroArt}
        actions={
          <>
            <PillLink to="/contact" search={{ topic: service.topic }} className="pill--responsive">
              {service.primaryCta}
            </PillLink>
            <PillButton
              component="a"
              href={service.heroLinkHref}
              tone="outline"
              className="pill--responsive"
            >
              {service.heroLinkLabel}
            </PillButton>
          </>
        }
      />

      <ProblemSection service={service} />

      {service.order.map((key) => {
        const Section = sectionComponents[key];
        return <Section key={key} service={service} />;
      })}

      <ServiceCta
        title={service.cta.title}
        line={service.cta.line}
        actions={
          <>
            <PillLink to="/contact" search={{ topic: service.topic }} className="pill--responsive">
              {service.cta.buttonLabel}
            </PillLink>
            <PillLink to="/services" tone="outline" className="pill--responsive">
              All services
            </PillLink>
          </>
        }
      />
    </main>
  );
}
