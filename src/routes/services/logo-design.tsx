import { createFileRoute } from "@tanstack/react-router";
import { getServiceBySlug } from "@/data/services";
import { createPageHead, getPersonSchema, getServiceSchema } from "@/lib/seo";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const service = getServiceBySlug("logo-design")!;

export const Route = createFileRoute("/services/logo-design")({
  component: LogoDesignPage,
  head: () =>
    createPageHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.route,
      jsonLd: [getPersonSchema(), getServiceSchema(service)],
    }),
});

function LogoDesignPage() {
  return <ServiceDetailView service={service} />;
}
