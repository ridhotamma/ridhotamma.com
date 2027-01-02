import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { RevealOnView } from '~/components/motion/Reveal';
import { Illustration } from '~/components/ui/Illustration';
import { illustrations } from '~/content/illustrations';
import type { ServiceDetail } from '~/content/services';
import '~/components/ui/ServiceList.css';

type ServiceListProps = {
  services: ServiceDetail[];
};

/** Hairline-separated service rows with transparent spot art and links to each service page. */
export function ServiceList({ services }: ServiceListProps) {
  return (
    <ul className="service-list">
      {services.map((service) => (
        <RevealOnView as="li" key={service.slug}>
          <Link to="/services/$slug" params={{ slug: service.slug }} className="service-row">
            <Illustration
              art={service.illustration}
              alt={`${service.title} illustration: ${illustrations[service.illustration].alt}`}
              className="service-row__art"
            />
            <span className="service-row__body">
              <span className="service-row__title">{service.title}</span>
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
  );
}
