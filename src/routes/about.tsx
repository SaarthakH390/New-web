import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { CREATIVE_INTERESTS, SITE, SOCIAL_LINKS } from "@/data/site";
import { createPageHead, getPersonSchema } from "@/lib/seo";
import { ActionLink, Container, Eyebrow, Section } from "@/components/Layout";
import { OptimizedImage } from "@/components/OptimizedImage";
import { Reveal } from "@/components/MotionPrimitives";
import { ClosingCtaSection } from "@/components/ClosingCtaSection";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    createPageHead({
      title: "About — Saarthak Humbe (390) | Graphic Designer, Mumbai",
      description:
        "Learn about Saarthak Humbe, the graphic designer behind 390 in Mumbai, India — studying B.Des Communication Design at ISDI, Atlas SkillTech University.",
      path: "/about",
      type: "profile",
      jsonLd: [getPersonSchema()],
    }),
});

function AboutPage() {
  return (
    <>
      <section className="border-b border-border py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-7">
              <Eyebrow index="About" label={`${SITE.owner} · ${SITE.location.display}`} />
              <h1 className="type-display text-foreground">
                The person behind 390<span className="text-accent">.</span>
              </h1>
              <div className="space-y-5 type-body-lg text-muted-foreground">
                <p className="text-foreground">
                  I&apos;m {SITE.owner}, a graphic designer based in Mumbai, Maharashtra, India. I
                  run my personal portfolio and creative practice under the name{" "}
                  <span className="font-medium">390</span>.
                </p>
                <p>
                  {SITE.brandOriginNote} My focus sits around visual identity, typography, logo
                  systems, packaging, and editorial design — work that values clarity, restraint,
                  and a strong point of view.
                </p>
                <p>
                  Outside client and studio briefs, I spend time taking photographs, listening to
                  music, experimenting with digital tools, and building up my visual vocabulary.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <ActionLink to="/photography" variant="primary" cursorLabel="EXPLORE">
                  View photography
                </ActionLink>
                <ActionLink to="/work" variant="secondary" cursorLabel="VIEW">
                  Explore work
                </ActionLink>
              </div>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <figure className="border border-border bg-surface p-2.5">
                <OptimizedImage
                  src={SITE.portrait.src}
                  alt={SITE.portrait.alt}
                  width={SITE.portrait.width}
                  height={SITE.portrait.height}
                  sizes="(min-width: 1024px) 32vw, (min-width: 640px) 60vw, 92vw"
                  priority
                  className="aspect-[4/5]"
                />
                <figcaption className="mt-2.5 flex items-center justify-between px-1 type-meta text-muted-foreground">
                  <span>{SITE.owner}</span>
                  <span>{SITE.role}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <Eyebrow index="01" label="Education" />
              <h2 className="type-h2 text-foreground">Academic foundation</h2>
              <p className="type-body-sm text-muted-foreground">
                Formal design study building a strong foundation in visual systems, typography,
                and communication.
              </p>
            </div>

            <Reveal className="lg:col-span-8">
              <dl className="divide-y divide-border border-y border-border">
                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline">
                  <dt className="type-meta text-muted-foreground sm:col-span-4">Degree</dt>
                  <dd className="text-base font-medium text-foreground sm:col-span-8">
                    {SITE.education.degree}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline">
                  <dt className="type-meta text-muted-foreground sm:col-span-4">
                    Specialization
                  </dt>
                  <dd className="text-base font-medium text-foreground sm:col-span-8">
                    {SITE.education.specialization}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline">
                  <dt className="type-meta text-muted-foreground sm:col-span-4">Institution</dt>
                  <dd className="text-base font-medium text-foreground sm:col-span-8">
                    {SITE.education.institution}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline">
                  <dt className="type-meta text-muted-foreground sm:col-span-4">Current Year</dt>
                  <dd className="text-base font-medium text-foreground sm:col-span-8">
                    {SITE.education.year}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline">
                  <dt className="type-meta text-muted-foreground sm:col-span-4">
                    Expected Graduation
                  </dt>
                  <dd className="text-base font-medium text-foreground sm:col-span-8">
                    {SITE.education.expectedGraduation}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section bordered className="bg-surface/40">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <Eyebrow index="02" label="Interests" />
              <h2 className="type-h2 text-foreground">Creative interests</h2>
              <p className="type-body-sm text-muted-foreground">
                Curiosities and personal disciplines that shape how I observe and make things.
              </p>
            </div>

            <Reveal className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CREATIVE_INTERESTS.map((interest, idx) => (
                  <div
                    key={interest}
                    className="flex items-baseline justify-between border border-border bg-background p-5"
                  >
                    <span className="text-base font-medium text-foreground">{interest}</span>
                    <span className="type-meta text-muted-foreground">0{idx + 1}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <Eyebrow index="03" label="Elsewhere" />
              <h2 className="type-h2 text-foreground">Profiles &amp; channels</h2>
            </div>

            <div className="lg:col-span-8">
              <ul className="divide-y divide-border border-y border-border">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="OPEN"
                      className="group flex items-center justify-between py-5 transition-colors"
                    >
                      <span className="type-h3 text-foreground transition-colors group-hover:text-accent-text">
                        {social.label}
                      </span>
                      <div className="flex items-center gap-3 type-body-sm text-muted-foreground group-hover:text-foreground">
                        <span>{social.handle}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <ClosingCtaSection index="04" />
    </>
  );
}
