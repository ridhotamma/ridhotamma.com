import type { ReactNode } from 'react';
import { Illustration } from '~/components/ui/Illustration';
import type { IllustrationName } from '~/content/illustrations';
import '~/components/ui/PageHero.css';

type PageHeroProps = {
  title: ReactNode;
  lead: ReactNode;
  illustration: IllustrationName;
  actions?: ReactNode;
  titleId?: string;
  as?: 'header' | 'section';
};

/** Shared hero: headline and line on the left, a transparent ink-line illustration on the right. */
export function PageHero({
  title,
  lead,
  illustration,
  actions,
  titleId,
  as = 'header',
}: PageHeroProps) {
  const Tag = as;

  return (
    <Tag className="hero" {...(Tag === 'section' && titleId ? { 'aria-labelledby': titleId } : {})}>
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 id={titleId} className="display hero__title intro-rise intro-order-0">
            {title}
          </h1>
          <p className="lead hero__lead intro-rise intro-order-1">{lead}</p>
          {actions ? <div className="hero__actions intro-rise intro-order-2">{actions}</div> : null}
        </div>

        <div className="hero__visual intro-rise intro-order-1">
          <Illustration art={illustration} priority />
        </div>
      </div>
    </Tag>
  );
}
