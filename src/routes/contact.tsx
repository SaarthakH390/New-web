import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { SITE, SOCIAL_LINKS } from "@/data/site";
import { createPageHead, getPersonSchema } from "@/lib/seo";
import { Container, Eyebrow, Section } from "@/components/Layout";
import { ContactForm } from "@/components/ContactForm";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    createPageHead({
      title: "Contact — 390 / Saarthak Humbe | Graphic Designer, Mumbai",
      description:
        "Get in touch with Saarthak Humbe (390) in Mumbai, India for brand identity, logo design, packaging, poster design, or creative collaborations.",
      path: "/contact",
      jsonLd: [getPersonSchema()],
    }),
});

function ContactPage() {
  return (
    <>
      <section className="border-b border-border py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <Eyebrow index="Contact" label="Inquiries & Collaborations" />
              <h1 className="type-display text-foreground">
                Let&apos;s talk<span className="text-accent">.</span>
              </h1>
              <p className="type-body-lg max-w-2xl text-muted-foreground">
                Share a brief note about what you are working on, or write directly via email.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="inline-flex items-center gap-2 rounded-[2px] border border-border bg-surface px-3.5 py-2 type-caption text-foreground">
                <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                <span>{SITE.availability}</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-8 space-y-2">
                <h2 className="type-h2 text-foreground">Send an inquiry</h2>
                <p className="type-body-sm text-muted-foreground">
                  Fields marked with <span className="text-accent">*</span> are required.
                </p>
              </div>
              <ContactForm />
            </div>

            <aside className="space-y-8 border-t border-border pt-8 lg:col-span-4 lg:col-start-9 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div className="space-y-2">
                <div className="type-meta text-muted-foreground">Direct Email</div>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 text-base font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent-text"
                >
                  <Mail className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  <span>{SITE.email}</span>
                </a>
              </div>

              <div className="space-y-2">
                <div className="type-meta text-muted-foreground">Location</div>
                <div className="flex items-center gap-2 text-base font-medium text-foreground">
                  <MapPin className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  <span>{SITE.location.full}</span>
                </div>
              </div>

              <div className="space-y-3 border-t border-border pt-6">
                <div className="type-meta text-muted-foreground">Social Profiles</div>
                <ul className="space-y-3">
                  {SOCIAL_LINKS.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between text-sm font-medium text-foreground transition-colors hover:text-accent-text"
                      >
                        <span>{social.label}</span>
                        <span className="inline-flex items-center gap-1 text-muted-foreground group-hover:text-accent-text">
                          <span>{social.handle}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
