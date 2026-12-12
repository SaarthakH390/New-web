import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { createPageHead, getPersonSchema, getServiceSchema } from "@/lib/seo";
import { ActionLink, Container, Eyebrow, Section } from "@/components/Layout";
import { Reveal } from "@/components/MotionPrimitives";
import { ClosingCtaSection } from "@/components/ClosingCtaSection";

export const Route = createFileRoute("/services/")({
  component: ServicesPage,
  head: () =>
    createPageHead({
      title: "Services — 390 / Saarthak Humbe | Graphic Designer in Mumbai",
      description:
        "Design services offered by Saarthak Humbe (390) in Mumbai: Brand Identity Design (starting at ₹11,000), Logo Design, Packaging Design, and Poster Design.",
      path: "/services",
      jsonLd: [getPersonSchema(), ...SERVICES.map(getServiceSchema)],
    }),
});

function ServicesPage() {
  return (
    <>
      <section className="border-b border-border py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <Eyebrow index="Services" label={SITE.location.display} />
              <h1 className="type-display text-foreground">
                Design Services<span className="text-accent">.</span>
              </h1>
              <p className="type-body-lg max-w-2xl text-muted-foreground">
                Focused graphic design services for small businesses, personal brands, and
                creators — built around clear visual systems, intentional typography, and honest
                collaboration.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <ActionLink to="/contact" variant="primary" cursorLabel="CONTACT">
                Discuss a project
              </ActionLink>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="space-y-8">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.05}>
                <article className="border border-border bg-surface/40 p-7 transition-colors hover:border-border-strong md:p-10">
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                    <div className="space-y-4 lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-4">
                        <span className="type-meta text-muted-foreground">{service.index}</span>
                        <span className="type-meta text-accent-text">{service.pricingLabel}</span>
                      </div>
                      <h2 className="type-h1 text-foreground">
                        <Link
                          to={service.route}
                          className="transition-colors hover:text-accent-text"
                        >
                          {service.title}
                        </Link>
                      </h2>
                      <p className="type-body text-muted-foreground">{service.intro}</p>
                      <p className="type-caption text-muted-foreground">{service.pricingNote}</p>
                    </div>

                    <div className="space-y-5 border-t border-border pt-6 lg:col-span-4 lg:col-start-9 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                      <div className="type-meta text-muted-foreground">Typical Deliverables</div>
                      <ul className="space-y-2.5 type-body-sm text-foreground">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-accent"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-2">
                        <Link
                          to={service.route}
                          data-cursor="VIEW"
                          className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent-text"
                        >
                          <span>Read full scope</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section bordered className="bg-surface/40">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <Eyebrow index="Pricing" label="Transparent scoping" />
              <h2 className="type-h2 text-foreground">How pricing works</h2>
            </div>
            <div className="space-y-4 type-body text-muted-foreground lg:col-span-7 lg:col-start-6">
              <p>
                Brand Identity projects start at{" "}
                <span className="font-medium text-foreground">₹11,000</span>. This serves as a
                starting benchmark for foundational identity systems rather than a fixed quote for
                every project.
              </p>
              <p>
                For Logo Design, Packaging Design, Poster Design, or multi-deliverable identity
                engagements, pricing is tailored after discussing your goals, timeline, and
                specific requirements.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <ClosingCtaSection index="Next" />
    </>
  );
}
