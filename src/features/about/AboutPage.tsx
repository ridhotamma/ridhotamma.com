import { Stat } from '~/components/motion/Stat';
import { RevealGroup, RevealItem, RevealOnView, RevealText } from '~/components/motion/Reveal';
import { JsonLd } from '~/components/ui/JsonLd';
import { PageHero } from '~/components/ui/PageHero';
import { PillButton } from '~/components/ui/PillButton';
import { PillLink } from '~/components/ui/PillLink';
import { principles, profile, toolkit, trustFacts } from '~/content/profile';
import { breadcrumbSchema, personSchema, profilePageSchema } from '~/lib/seo';
import '~/features/about/AboutPage.css';

export function AboutPage() {
  return (
    <main id="main">
      <JsonLd
        data={[
          profilePageSchema(),
          personSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />

      <PageHero
        title={
          <>
            Engineer by trade, <span className="nowrap">problem-solver</span> by habit.
          </>
        }
        lead="Senior software engineer in Karawang, Indonesia, solving messy problems with calm software."
        illustration="hero-about"
        actions={
          <>
            <PillButton
              component="a"
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill--responsive"
            >
              View résumé
            </PillButton>
            <PillLink to="/contact" tone="outline" className="pill--responsive">
              Get in touch
            </PillLink>
          </>
        }
      />

      <section className="band band--cream about-story" aria-labelledby="story-title">
        <RevealGroup className="container about-story__grid">
          <div className="about-story__copy">
            <RevealText as="h2" id="story-title" className="section-title">
              Five years in, still curious.
            </RevealText>
            {profile.about.map((paragraph) => (
              <RevealText as="p" key={paragraph}>
                {paragraph}
              </RevealText>
            ))}
          </div>

          <dl className="about-facts">
            {trustFacts.map((fact) => (
              <Stat key={fact.label} label={fact.label} value={fact.value} />
            ))}
          </dl>
        </RevealGroup>
      </section>

      <section className="section about-principles" aria-labelledby="principles-title">
        <RevealGroup className="container">
          <div className="section-head about-principles__head">
            <RevealText as="h2" id="principles-title" className="section-title">
              Four habits you&rsquo;ll notice fast.
            </RevealText>
          </div>

          <ul className="principles-list">
            {principles.map((principle) => (
              <RevealOnView as="li" className="principle-row" key={principle.title}>
                <h3 className="item-title principle-row__title">{principle.title}</h3>
                <p>{principle.body}</p>
              </RevealOnView>
            ))}
          </ul>
        </RevealGroup>
      </section>

      <section className="section about-toolkit" aria-labelledby="toolkit-title">
        <RevealGroup className="container about-toolkit__grid">
          <div className="about-toolkit__intro">
            <RevealText as="h2" id="toolkit-title" className="section-title">
              Tools behind the work
            </RevealText>
            <RevealText as="p" className="small about-toolkit__note">
              Chosen to fit the team and the job. If your stack is different, I pick things up
              quickly.
            </RevealText>
          </div>

          <dl className="about-toolkit__rows">
            {toolkit.map((group) => (
              <RevealOnView className="toolkit-row" key={group.group}>
                <dt>{group.group}</dt>
                <dd>{group.items.join(', ')}</dd>
              </RevealOnView>
            ))}
          </dl>
        </RevealGroup>
      </section>

      <section className="band band--lime about-cta" aria-labelledby="about-cta-title">
        <RevealGroup className="container about-cta__inner">
          <div>
            <RevealText as="h2" id="about-cta-title" className="section-title">
              Bring me the messy part.
            </RevealText>
            <RevealText as="p">
              Tell me what&rsquo;s stuck. I&rsquo;ll tell you if I can help.
            </RevealText>
          </div>
          <RevealItem className="about-cta__actions">
            <PillLink to="/contact" className="pill--responsive">
              Start a conversation
            </PillLink>
            <PillLink to="/projects" tone="outline" className="pill--responsive">
              See the work
            </PillLink>
          </RevealItem>
        </RevealGroup>
      </section>
    </main>
  );
}
