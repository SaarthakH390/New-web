import { Link } from "@tanstack/react-router";
import { NAV_ITEMS } from "@/data/site";
import { ActionLink, Container, Eyebrow, Section } from "@/components/Layout";

export function NotFoundView() {
  return (
    <Section className="py-20 md:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <Eyebrow index="404" label="Page not found" />
            <h1 className="type-display text-foreground">
              This page isn&apos;t here<span className="text-accent">.</span>
            </h1>
            <p className="type-body-lg max-w-xl text-muted-foreground">
              The route you tried to open doesn&apos;t exist or may have moved during the
              redesign of 390. You can head back home or jump straight to one of the main
              sections below.
            </p>
            <div className="pt-2">
              <ActionLink to="/" variant="primary" cursorLabel="HOME">
                Return home
              </ActionLink>
            </div>
          </div>

          <div className="border-t border-border pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <h2 className="mb-4 type-meta text-muted-foreground">Available routes</h2>
            <ul className="divide-y divide-border border-y border-border">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group flex items-center justify-between py-4 text-base font-medium text-foreground transition-colors hover:text-accent-text"
                  >
                    <span>{item.label}</span>
                    <span className="type-meta text-muted-foreground group-hover:text-accent-text">
                      0{idx + 1} →
                    </span>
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
