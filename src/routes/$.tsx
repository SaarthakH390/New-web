import { createFileRoute } from "@tanstack/react-router";
import { createPageHead } from "@/lib/seo";
import { NotFoundView } from "@/components/NotFoundView";

export const Route = createFileRoute("/$")({
  head: () =>
    createPageHead({
      title: "404 — Page Not Found | 390",
      description: "The requested page could not be found on 390 — Saarthak Humbe's portfolio.",
      path: "/404",
      noIndex: true,
    }),
  component: NotFoundView,
});
