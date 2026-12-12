import { createFileRoute } from "@tanstack/react-router";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";
import { createPageHead, getPersonSchema, getPortfolioListSchema } from "@/lib/seo";
import { Container, Eyebrow, ExternalActionLink, Section } from "@/components/Layout";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/MotionPrimitives";
import { ClosingCtaSection } from "@/components/ClosingCtaSection";

export const Route = createFileRoute("/work")({
  component: WorkPage,
  head: () =>
    createPageHead({
      title: "Work — 390 / Saarthak Humbe | Brand Identity & Graphic Design",
      description:
        "Selected graphic design and brand identity projects by Saarthak Humbe (390) in Mumbai — featuring KYO, IGNITE, GreenPulse, and Street Spice on Behance.",
      path: "/work",
      jsonLd: [getPersonSchema(), getPortfolioListSchema(PORTFOLIO_PROJECTS)],
    }),
});

function WorkPage() {
  return (
    <>
      <section className="border-b border-border py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <Eyebrow index="Work" label={`${PORTFOLIO_PROJECTS.length} Selected Projects`} />
              <h1 className="type-display text-foreground">
                Selected Work<span className="text-accent">.</span>
              </h1>
              <p className="type-body-lg max-w-2xl text-muted-foreground">
                A curated index of brand identity and logo projects created under 390. Every
                project opens its complete presentation on Behance.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <ExternalActionLink
                href="https://www.behance.net/saarthagaming"
                variant="secondary"
                cursorLabel="OPEN"
              >
                Full Behance profile
              </ExternalActionLink>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2">
            {PORTFOLIO_PROJECTS.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.05}>
                <ProjectCard
                  project={project}
                  aspectClass="aspect-[4/3]"
                  sizes="(min-width: 768px) 46vw, 100vw"
                  priority={idx < 2}
                />
              </Reveal>
            ))}
          </div>

          <div className="mt-16 border-t border-border pt-6 type-meta text-muted-foreground flex flex-wrap items-center justify-between gap-4">
            <span>All projects by {SITE.owner}</span>
            <span>Clicking any project opens Behance in a new tab</span>
          </div>
        </Container>
      </Section>

      <ClosingCtaSection
        index="Next"
        eyebrow="Collaborate"
        heading="Looking for a brand identity or logo system?"
      />
    </>
  );
}
