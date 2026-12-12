import { createFileRoute } from "@tanstack/react-router";
import { getServiceBySlug } from "@/data/services";
import { createPageHead, getPersonSchema, getServiceSchema } from "@/lib/seo";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const service = getServiceBySlug("poster-design")!;

export const Route = createFileRoute("/services/poster-design")({
  component: PosterDesignPage,
  head: () =>
    createPageHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.route,
      jsonLd: [getPersonSchema(), getServiceSchema(service)],
    }),
});

function PosterDesignPage() {
  return <ServiceDetailView service={service} />;
}
