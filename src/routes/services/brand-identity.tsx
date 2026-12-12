import { createFileRoute } from "@tanstack/react-router";
import { getServiceBySlug } from "@/data/services";
import { createPageHead, getPersonSchema, getServiceSchema } from "@/lib/seo";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const service = getServiceBySlug("brand-identity")!;

export const Route = createFileRoute("/services/brand-identity")({
  component: BrandIdentityPage,
  head: () =>
    createPageHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.route,
      jsonLd: [getPersonSchema(), getServiceSchema(service)],
    }),
});

function BrandIdentityPage() {
  return <ServiceDetailView service={service} />;
}
