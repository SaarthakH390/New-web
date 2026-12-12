import { Mail } from "lucide-react";
import { SITE } from "@/data/site";
import { ActionLink, Container, Eyebrow, Section } from "@/components/Layout";
import { Reveal } from "@/components/MotionPrimitives";

export function ClosingCtaSection({
  index = "07",
  eyebrow = "Start a conversation",
  heading = "Have a project or idea worth exploring together?",
  description = "I collaborate with small businesses, personal brands, creators, and teams on visual identities, logos, packaging, and posters.",
}: {
  index?: string;
  eyebrow?: string;
  heading?: string;
  description?: string;
}) {
  return (
    <Section bordered className="bg-surface/40">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-8">
              <Eyebrow index={index} label={eyebrow} />
              <div className="inline-flex items-center gap-2 rounded-[2px] border border-border bg-background px-3 py-1.5 type-caption text-foreground">
                <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                <span>{SITE.availability}</span>
              </div>
              <h2 className="type-h1 max-w-3xl text-foreground">{heading}</h2>
              <p className="type-body-lg max-w-2xl text-muted-foreground">{description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <ActionLink to="/contact" variant="primary" cursorLabel="CONTACT">
                Get in touch
              </ActionLink>
              <a
                href={`mailto:${SITE.email}`}
                data-cursor="EMAIL"
                className="inline-flex items-center gap-2 rounded-[2px] border border-border-strong px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent-text focus-visible:outline-2 focus-visible:outline-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email directly</span>
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
