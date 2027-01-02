import { createFileRoute, notFound } from '@tanstack/react-router';
import { profile } from '~/content/profile';
import { getServiceBySlug } from '~/content/services';
import { ServiceDetailPage } from '~/features/services/ServiceDetailPage';
import { buildSeo } from '~/lib/seo';

export const Route = createFileRoute('/services/$slug')({
  loader: ({ params }) => {
    const service = getServiceBySlug(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const service = loaderData?.service;
    if (!service) return {};
    return buildSeo({
      title: service.metaTitle,
      description: service.metaDescription,
      path: `/services/${service.slug}`,
      imageAlt: `${profile.name}, ${profile.role}`,
    });
  },
  component: ServiceDetailRoute,
});

function ServiceDetailRoute() {
  const { service } = Route.useLoaderData();
  return <ServiceDetailPage service={service} />;
}
