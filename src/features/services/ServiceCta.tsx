import type { ReactNode } from 'react';
import { RevealGroup, RevealItem, RevealText } from '~/components/motion/Reveal';
import '~/features/services/ServiceCta.css';

type ServiceCtaProps = {
  id?: string;
  title: string;
  line: string;
  actions: ReactNode;
};

/** Lime closing band used by the services index and every service detail page. */
export function ServiceCta({ id = 'service-cta-title', title, line, actions }: ServiceCtaProps) {
  return (
    <section className="band band--lime service-cta" aria-labelledby={id}>
      <RevealGroup className="container service-cta__inner">
        <div>
          <RevealText as="h2" id={id} className="section-title">
            {title}
          </RevealText>
          <RevealText as="p">{line}</RevealText>
        </div>
        <RevealItem className="service-cta__actions">{actions}</RevealItem>
      </RevealGroup>
    </section>
  );
}
