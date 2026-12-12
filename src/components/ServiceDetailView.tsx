import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { SERVICES, type ServiceDetail } from "@/data/services";
import { ActionLink, Container, Eyebrow, Section } from "@/components/Layout";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/MotionPrimitives";
import { ClosingCtaSection } from "@/components/ClosingCtaSection";

export function ServiceDetailView({ service }: { service: ServiceDetail }) {
  const relatedProjects = PORTFOLIO_PROJECTS.filter((project) =>
    service.relatedProjectIds.includes(project.id),
  );
  const relatedServices = SERVICES.filter((item) =>
    service.relatedServiceSlugs.includes(item.slug),
  );

  return (
    <>
      <section className="border-b border-border py-14 md:py-20">
        <Container>
          <div className="mb-8">
            <Link
              to="/services"
              className="type-meta text-muted-foreground transition-colors hover:text-accent-text"
            >
              ← All Services
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <Eyebrow index={service.index} label="Service" />
              <h1 className="type-display text-foreground">
                {service.title}
                <span className="text-accent">.</span>
              </h1>
              <p className="type-body-lg max-w-2xl text-muted-foreground">{service.intro}</p>
            </div>

            <div className="border border-border bg-surface p-6 lg:col-span-4">
              <div className="type-meta text-muted-foreground">Investment</div>
              <div className="mt-2 type-h3 text-accent-text">{service.pricingLabel}</div>
              <p className="mt-2 type-caption text-muted-foreground">{service.pricingNote}</p>
              <div className="mt-5">
                <ActionLink
                  to="/contact"
                  variant="primary"
                  cursorLabel="CONTACT"
                  className="w-full"
                >
                  Enquire about {service.shortTitle}
                </ActionLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <Eyebrow index="Scope" label="What this involves" />
              <h2 className="type-h2 text-foreground">{service.headline}</h2>
              <p className="type-body text-muted-foreground">{service.audience}</p>
              <ul className="space-y-3 pt-3">
                {service.involves.map((item) => (
                  <li key={item} className="flex items-start gap-3 type-body-sm text-foreground">
                    <span
                      className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Reveal className="lg:col-span-5 lg:col-start-8">
              <div className="border border-border bg-surface/50 p-7 md:p-8">
                <Eyebrow index="Output" label="Typical Deliverables" />
                <h3 className="mt-3 type-h3 text-foreground">What you receive</h3>
                <ul className="mt-6 space-y-4 border-t border-border pt-6">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 type-body-sm text-foreground">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section bordered className="bg-surface/40">
        <Container>
          <div className="mb-10 space-y-3">
            <Eyebrow index="Process" label="How I approach it" />
            <h2 className="type-h2 text-foreground">Working process</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.approach.map((step, idx) => (
              <Reveal key={step.title} delay={idx * 0.06}>
                <div className="h-full border border-border bg-background p-6 md:p-7">
                  <h3 className="type-h3 text-foreground">{step.title}</h3>
                  <p className="mt-3 type-body-sm text-muted-foreground">{step.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {relatedProjects.length > 0 && (
        <Section bordered>
          <Container>
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <Eyebrow index="Examples" label="Relevant Work" />
                <h2 className="type-h2 text-foreground">Related projects on Behance</h2>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-accent-text"
              >
                <span>View all work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  aspectClass="aspect-[4/3]"
                  sizes="(min-width: 768px) 30vw, 100vw"
                />
              ))}
            </div>
          </Container>
        </Section>
      )}

      <Section bordered className="bg-surface/40">
        <Container>
          <div className="mb-8 space-y-3">
            <Eyebrow index="Related" label="Explore other services" />
            <h2 className="type-h2 text-foreground">Other ways we can work together</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedServices.map((item) => (
              <Link
                key={item.slug}
                to={item.route}
                data-cursor="VIEW"
                className="group flex items-center justify-between border border-border bg-background p-6 transition-colors hover:border-accent"
              >
                <div className="space-y-1">
                  <div className="type-meta text-accent-text">{item.pricingLabel}</div>
                  <div className="type-h3 text-foreground group-hover:text-accent-text">
                    {item.title}
                  </div>
                </div>
                <ArrowRight
                  className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent-text"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <ClosingCtaSection
        index="Contact"
        eyebrow="Start a project"
        heading={`Ready to discuss ${service.shortTitle.toLowerCase()}?`}
      />
    </>
  );
}
