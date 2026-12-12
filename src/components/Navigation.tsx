import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { NAV_ITEMS, SITE } from "@/data/site";
import { Container } from "@/components/Layout";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

export function Navigation() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isRouteActive = (target: string) => {
    if (target === "/") return pathname === "/";
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[300] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground"
      >
        Skip to main content
      </a>
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 md:h-[72px]">
          <Link
            to="/"
            data-cursor="HOME"
            aria-label="390 — Saarthak Humbe home"
            className="inline-flex items-baseline gap-0.5 font-display text-xl font-semibold tracking-tight text-foreground transition-colors hover:text-accent-text"
          >
            <span>{SITE.brand}</span>
            <span className="text-accent" aria-hidden="true">
              .
            </span>
          </Link>

          <div className="flex items-center gap-3 md:gap-8">
            <nav aria-label="Primary navigation" className="hidden md:flex md:items-center md:gap-7">
              {NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    data-cursor="VIEW"
                    className={cn(
                      "relative py-1 type-nav transition-colors duration-150",
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-accent"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-border text-foreground transition-colors hover:border-accent md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between overflow-y-auto border-t border-border bg-background px-5 py-8 md:hidden"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col divide-y divide-border">
              {NAV_ITEMS.map((item, idx) => {
                const active = isRouteActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between py-5 font-display text-2xl font-medium tracking-tight transition-colors",
                      active ? "text-accent-text" : "text-foreground hover:text-accent-text",
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="type-meta text-muted-foreground">0{idx + 1}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-10 space-y-4 border-t border-border pt-6">
              <div className="flex items-center justify-between">
                <span className="type-meta text-muted-foreground">Appearance</span>
                <ThemeToggle showLabel />
              </div>
              <div className="flex items-center gap-2 type-body-sm text-foreground">
                <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                <span>{SITE.availability}</span>
              </div>
              <a
                href={`mailto:${SITE.email}`}
                className="block type-body-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                {SITE.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
