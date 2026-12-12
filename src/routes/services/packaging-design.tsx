import { createFileRoute } from "@tanstack/react-router";
import { getServiceBySlug } from "@/data/services";
import { createPageHead, getPersonSchema, getServiceSchema } from "@/lib/seo";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const service = getServiceBySlug("packaging-design")!;

export const Route = createFileRoute("/services/packaging-design")({
  component: PackagingDesignPage,
  head: () =>
    createPageHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.route,
      jsonLd: [getPersonSchema(), getServiceSchema(service)],
    }),
});

function PackagingDesignPage() {
  return <ServiceDetailView service={service} />;
}
