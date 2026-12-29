import { ColorBlock } from '~/components/ui/ColorBlock';
import { JsonLd } from '~/components/ui/JsonLd';
import { PillButton } from '~/components/ui/PillButton';
import { PillLink } from '~/components/ui/PillLink';
import { profile, stats, toolkit } from '~/content/profile';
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

      <header className="page-head">
        <div className="container">
          <h1 className="display-s">
            Engineer by trade, <span className="nowrap">problem-solver</span> by habit.
          </h1>
          <p className="lead">Full-stack developer in Karawang, Indonesia. Currently at Olsera.</p>
          <div className="page-head__actions">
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
          </div>
        </div>
      </header>

      <section className="section" aria-labelledby="story-title">
        <div className="container">
          <ColorBlock tone="cream" className="about-story">
            <div className="about-story__copy">
              <h2 id="story-title" className="section-title">
                Background
              </h2>
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="about-facts">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="small">{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </ColorBlock>
        </div>
      </section>

      <section className="section" aria-labelledby="toolkit-title">
        <div className="container about-toolkit">
          <h2 id="toolkit-title" className="section-title">
            Tools behind the work
          </h2>
          <dl className="about-toolkit__rows">
            {toolkit.map((group) => (
              <div className="toolkit-row" key={group.group}>
                <dt>{group.group}</dt>
                <dd>{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
