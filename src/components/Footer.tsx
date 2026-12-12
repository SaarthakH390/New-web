import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SITE, SOCIAL_LINKS } from "@/data/site";
import { SERVICES } from "@/data/services";
import { Container } from "@/components/Layout";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/50 py-14 md:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="space-y-4 md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-baseline gap-0.5 font-display text-2xl font-semibold tracking-tight text-foreground"
            >
              <span>{SITE.brand}</span>
              <span className="text-accent" aria-hidden="true">
                .
              </span>
            </Link>
            <p className="max-w-sm type-body-sm text-muted-foreground">
              {SITE.owner} — {SITE.role} based in {SITE.location.display}. An independent
              creative practice focused on visual identity, typography, and visual storytelling.
            </p>
            <div className="inline-flex items-center gap-2 pt-1 type-caption text-foreground">
              <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span>{SITE.availability}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="mb-4 type-meta text-muted-foreground">Pages</h2>
              <ul className="space-y-2.5 type-body-sm">
                <li>
                  <Link
                    to="/"
                    className="text-foreground transition-colors hover:text-accent-text"
                  >
                    Home
                  </Link>
                </li>
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-foreground transition-colors hover:text-accent-text"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 type-meta text-muted-foreground">Services</h2>
              <ul className="space-y-2.5 type-body-sm">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={service.route}
                      className="text-foreground transition-colors hover:text-accent-text"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="mb-4 type-meta text-muted-foreground">Connect</h2>
              <ul className="space-y-2.5 type-body-sm">
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="break-all text-foreground transition-colors hover:text-accent-text"
                  >
                    {SITE.email}
                  </a>
                </li>
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent-text"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 type-meta text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.brand} — {SITE.owner}. All rights reserved.
          </p>
          <p>{SITE.location.display}</p>
        </div>
      </Container>
    </footer>
  );
}
