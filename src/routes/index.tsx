import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Camera } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/projects";
import { PHOTOGRAPHY_ARCHIVE, PHOTOGRAPHY_SLOTS } from "@/data/photography";
import { SERVICES } from "@/data/services";
import { EXPERTISE_DISCIPLINES, SITE } from "@/data/site";
import {
  createPageHead,
  getPersonSchema,
  getPortfolioListSchema,
  getWebSiteSchema,
} from "@/lib/seo";
import { ActionLink, Container, Eyebrow, Section } from "@/components/Layout";
import { OptimizedImage } from "@/components/OptimizedImage";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/MotionPrimitives";
import { ClosingCtaSection } from "@/components/ClosingCtaSection";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () =>
    createPageHead({
      title: "390 — Saarthak Humbe | Graphic Designer in Mumbai",
      description:
        "Portfolio of Saarthak Humbe (390), a Graphic Designer based in Mumbai, India. Exploring brand identity, logo design, packaging, poster design, and photography.",
      path: "/",
      jsonLd: [
        getPersonSchema(),
        getWebSiteSchema(),
        getPortfolioListSchema(FEATURED_PROJECTS),
      ],
    }),
});

function HeroSection() {
  return (
    <section className="border-b border-border py-12 md:py-20 lg:py-24">
      <Container>
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <div className="flex items-center gap-3 type-meta text-muted-foreground">
            <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-foreground">{SITE.location.full}</span>
          </div>
          <div className="type-meta text-muted-foreground">
            {SITE.role} · {SITE.brand}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="space-y-7 lg:col-span-8">
            <h1 className="type-display text-foreground">
              Hey, I&apos;m Saarthak<span className="text-accent">.</span>
            </h1>

            <p className="type-body-lg max-w-2xl text-muted-foreground">
              A <span className="text-foreground font-medium">graphic designer</span> based in
              Mumbai, India. Studying Communication Design at ISDI, Atlas SkillTech University,
              and building thoughtful visual identities, logos, packaging, and editorial posters.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ActionLink to="/work" variant="primary" cursorLabel="VIEW">
                Selected work
              </ActionLink>
              <ActionLink to="/contact" variant="secondary" cursorLabel="CONTACT">
                Get in touch
              </ActionLink>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-3">
              <div>
                <div className="type-meta text-muted-foreground">Practice</div>
                <div className="mt-1 text-sm font-medium text-foreground">
                  Visual Identity &amp; Branding
                </div>
              </div>
              <div>
                <div className="type-meta text-muted-foreground">Education</div>
                <div className="mt-1 text-sm font-medium text-foreground">
                  B.Des Communication Design
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="type-meta text-muted-foreground">Availability</div>
                <div className="mt-1 flex items-center gap-2 text-sm font-medium text-foreground">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  <span>Select projects</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <figure className="border border-border bg-surface p-2.5">
              <OptimizedImage
                src={SITE.portrait.src}
                alt={SITE.portrait.alt}
                width={SITE.portrait.width}
                height={SITE.portrait.height}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 60vw, 92vw"
                priority
                className="aspect-[4/5]"
              />
              <figcaption className="mt-2.5 flex items-center justify-between px-1 type-meta text-muted-foreground">
                <span>{SITE.owner}</span>
                <span>{SITE.location.display}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}

function SelectedWorkSection() {
  const [kyo, ignite, streetSpice] = FEATURED_PROJECTS;

  return (
    <Section id="selected-work">
      <Container>
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <Eyebrow index="01" label="Selected Work" />
            <h2 className="type-h1 text-foreground">Recent brand identities</h2>
          </div>
          <Link
            to="/work"
            data-cursor="EXPLORE"
            className="group inline-flex items-center gap-2 self-start text-sm font-medium text-foreground transition-colors hover:text-accent-text md:self-end"
          >
            <span>View all work</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Asymmetrical 12-column Swiss editorial layout for the 3 featured works */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12">
          {kyo && (
            <Reveal className="md:col-span-7">
              <ProjectCard
                project={kyo}
                aspectClass="aspect-[16/11]"
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            </Reveal>
          )}

          {ignite && (
            <Reveal delay={0.08} className="md:col-span-5">
              <ProjectCard
                project={ignite}
                aspectClass="aspect-[4/5]"
                sizes="(min-width: 1024px) 38vw, 100vw"
              />
            </Reveal>
          )}

          {streetSpice && (
            <Reveal delay={0.12} className="md:col-span-12">
              <div className="grid grid-cols-1 gap-8 border-t border-border pt-12 md:grid-cols-12 md:items-center">
                <div className="md:col-span-8">
                  <a
                    href={streetSpice.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    aria-label={`${streetSpice.title} — ${streetSpice.category} (${streetSpice.year}). View project on Behance in a new tab`}
                    className="group block overflow-hidden border border-border bg-surface"
                  >
                    <OptimizedImage
                      src={streetSpice.image}
                      alt={streetSpice.imageAlt}
                      width={streetSpice.width}
                      height={streetSpice.height}
                      sizes="(min-width: 1024px) 62vw, 100vw"
                      className="aspect-[16/10]"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </a>
                </div>
                <div className="space-y-4 md:col-span-4">
                  <div className="flex items-center gap-2 type-meta text-muted-foreground">
                    <span>{streetSpice.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{streetSpice.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{streetSpice.year}</span>
                  </div>
                  <h3 className="type-h2 text-foreground">{streetSpice.title}</h3>
                  <p className="type-body text-muted-foreground">{streetSpice.summary}</p>
                  <a
                    href={streetSpice.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text transition-colors hover:text-foreground"
                  >
                    <span>View project on Behance</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </Container>
    </Section>
  );
}

function AboutPreviewSection() {
  return (
    <Section bordered>
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <Eyebrow index="02" label="About 390" />
            <h2 className="type-h2 text-foreground">An evolving creative practice.</h2>
          </div>

          <Reveal className="space-y-6 lg:col-span-7 lg:col-start-6">
            <p className="type-body-lg text-foreground">
              I&apos;m Saarthak, a graphic designer based in Mumbai. Currently in my first year
              studying Communication Design at ISDI, Atlas SkillTech University, exploring ideas
              through visual identities, typography, photography, and everything creative in
              between.
            </p>
            <p className="type-body text-muted-foreground">
              {SITE.brandOriginNote}
            </p>
            <div className="pt-2">
              <ActionLink to="/about" variant="secondary" cursorLabel="ABOUT">
                Read more about me
              </ActionLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function ExpertiseSection() {
  return (
    <Section bordered className="bg-surface/40">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Eyebrow index="03" label="Areas of Practice" />
            <h2 className="type-h2 text-foreground">Disciplines &amp; interests</h2>
            <p className="type-body-sm max-w-sm text-muted-foreground">
              The core areas of visual communication I focus on and continue to develop through
              studio projects and independent client work.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-border border-y border-border">
              {EXPERTISE_DISCIPLINES.map((item, idx) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    data-cursor="EXPLORE"
                    className="group flex flex-col gap-2 py-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:py-6"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="type-meta text-muted-foreground">0{idx + 1}</span>
                      <span className="type-h3 text-foreground transition-colors group-hover:text-accent-text">
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4 pl-9 sm:pl-0">
                      <span className="type-body-sm text-muted-foreground">{item.note}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-accent-text"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function PhotographyPreviewSection() {
  const featuredPhotos = PHOTOGRAPHY_ARCHIVE.slice(0, 3);
  const hasPhotos = featuredPhotos.length > 0;

  return (
    <Section bordered>
      <Container>
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <Eyebrow index="04" label="Photography" />
            <h2 className="type-h2 text-foreground">Visual observation &amp; framing</h2>
            <p className="type-body max-w-xl text-muted-foreground">
              Photography sits alongside my design practice as a way of studying light,
              geometry, texture, and everyday detail in Mumbai and beyond.
            </p>
          </div>
          <Link
            to="/photography"
            data-cursor="EXPLORE"
            className="group inline-flex items-center gap-2 self-start text-sm font-medium text-foreground transition-colors hover:text-accent-text md:self-end"
          >
            <span>Open photography archive</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {hasPhotos ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {featuredPhotos.map((photo, idx) => (
              <Reveal
                key={photo.id}
                delay={idx * 0.06}
                className={idx === 1 ? "md:col-span-5" : idx === 0 ? "md:col-span-4" : "md:col-span-3"}
              >
                <Link to="/photography" data-cursor="VIEW" className="group block">
                  <OptimizedImage
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="aspect-[4/5] border border-border"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {PHOTOGRAPHY_SLOTS.slice(0, 3).map((slot, idx) => (
              <div
                key={slot.slot}
                className={
                  idx === 0
                    ? "md:col-span-4"
                    : idx === 1
                      ? "md:col-span-5"
                      : "md:col-span-3"
                }
              >
                <Link
                  to="/photography"
                  data-cursor="VIEW"
                  className="group flex h-full flex-col justify-between border border-dashed border-border-strong bg-surface/50 p-6 transition-colors hover:border-accent"
                >
                  <div className="flex items-center justify-between type-meta text-muted-foreground">
                    <span>{slot.slot}</span>
                    <span>{slot.ratioLabel}</span>
                  </div>
                  <div className="my-12 flex flex-col items-center justify-center gap-3 text-center">
                    <Camera className="h-6 w-6 text-muted-foreground transition-colors group-hover:text-accent-text" aria-hidden="true" />
                    <span className="type-caption text-muted-foreground">
                      Archive slot ready for curated photograph
                    </span>
                  </div>
                  <div className="type-meta text-foreground group-hover:text-accent-text">
                    Configure in src/data/photography.ts →
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}

function ServicesPreviewSection() {
  return (
    <Section bordered>
      <Container>
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <Eyebrow index="05" label="Services" />
            <h2 className="type-h1 text-foreground">How we can work together</h2>
          </div>
          <Link
            to="/services"
            data-cursor="EXPLORE"
            className="group inline-flex items-center gap-2 self-start text-sm font-medium text-foreground transition-colors hover:text-accent-text md:self-end"
          >
            <span>Compare all services</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 0.05}>
              <Link
                to={service.route}
                data-cursor="VIEW"
                className="group flex h-full flex-col justify-between border border-border bg-surface/40 p-7 transition-colors hover:border-accent md:p-8"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="type-meta text-muted-foreground">{service.index}</span>
                    <span className="type-meta text-accent-text">{service.pricingLabel}</span>
                  </div>
                  <h3 className="type-h2 text-foreground transition-colors group-hover:text-accent-text">
                    {service.title}
                  </h3>
                  <p className="type-body-sm text-muted-foreground">{service.headline}</p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-border pt-4 text-sm font-medium text-foreground">
                  <span>Explore service details</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent-text"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function HomePage() {
  return (
    <>
      <HeroSection />
      <SelectedWorkSection />
      <AboutPreviewSection />
      <ExpertiseSection />
      <PhotographyPreviewSection />
      <ServicesPreviewSection />
      <ClosingCtaSection index="06" />
    </>
  );
}
