import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";

export const Route = createFileRoute("/archive")({
  component: Archive,
  head: () => ({
    meta: [
      { title: "Archive — Selected Work by Saarthak Humbe (390)" },
      { name: "description", content: "The full project archive of Saarthak Humbe (390) — brand identity, visual systems, experimental web, and logo design work from Mumbai." },
      { property: "og:title", content: "Archive — Selected Work by Saarthak Humbe (390)" },
      { property: "og:description", content: "Brand identity, visual systems and experimental web design projects by Saarthak Humbe." },
      { property: "og:url", content: "https://gpt-390.lovable.app/archive" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://gpt-390.lovable.app/archive" }],
  }),
});

const PROJECTS = [
  { id: "ignite", title: "IGNITE", year: "2025", category: "Brand Identity", blurb: "A bold brand identity inspired by heat, energy, movement, and modern desert aesthetics. Sharp typography, powerful contrast, premium contemporary identity language.", tags: ["Identity", "Logo", "Branding"], href: "https://www.behance.net/gallery/211579151/IGNITE-LOGO-DESIGN-German-Desert-Brand" },
  { id: "obsys", title: "Obsys", year: "2025", category: "Identity System", blurb: "An identity system exploring controlled chaos and digital mythology.", tags: ["Identity", "System", "Type"], href: "https://www.behance.net/saarthagaming" },
  { id: "null-theory", title: "Null Theory", year: "2025", category: "Creative Direction", blurb: "A visual essay on absence, signal loss, and the architecture of silence.", tags: ["Direction", "Editorial"], href: "https://www.behance.net/saarthagaming" },
  { id: "ethos", title: "Ethos", year: "2024", category: "Brand World", blurb: "A philosophical brand world built on restraint, repetition, and ritual.", tags: ["Brand", "World"], href: "https://www.behance.net/saarthagaming" },
  { id: "kairo", title: "Kairo", year: "2024", category: "Motion / Identity", blurb: "Time-based identity built around tempo, anticipation, and cinematic pacing.", tags: ["Motion", "Identity"], href: "https://www.behance.net/saarthagaming" },
  { id: "project-390", title: "Project 390", year: "2024", category: "Self-Initiated", blurb: "The founding document. A manifesto disguised as a design system.", tags: ["Manifesto", "System"], href: "https://www.behance.net/saarthagaming" },
  { id: "void-archive", title: "Void Archive", year: "2023", category: "Experimental Web", blurb: "A non-linear archive of forgotten interfaces and broken transmissions.", tags: ["Web", "Archive"], href: "https://www.behance.net/saarthagaming" },
];

function Archive() {
  return (
    <main className="relative min-h-screen">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 mix-blend-difference">
        <div className="flex items-center justify-between px-5 md:px-10 py-5">
          <Link to="/" className="font-display text-xl font-semibold tracking-tight">
            390<span className="text-signal">.</span>
          </Link>
          <Link to="/" className="font-mono text-[11px] uppercase tracking-[0.25em] border border-foreground/40 px-3 py-1.5 hover:bg-foreground hover:text-background transition-colors">
            ← Return to surface
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-36 pb-16 px-5 md:px-10 border-b border-border scanlines overflow-hidden">
        <div className="absolute -top-20 right-0 w-[40vw] h-[40vw] rounded-full bg-signal/[0.08] blur-[140px] pointer-events-none" />
        <div className="max-w-[1600px] mx-auto relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-12">
            <div><div className="text-foreground/40 mb-1">[ archive ]</div><div>390 / VOL 01</div></div>
            <div><div className="text-foreground/40 mb-1">[ entries ]</div><div>{PROJECTS.length} transmissions</div></div>
            <div className="hidden md:block"><div className="text-foreground/40 mb-1">[ index ]</div><div>2023 — 2025</div></div>
            <div className="hidden md:block text-right"><div className="text-foreground/40 mb-1">[ status ]</div><div className="text-signal">● live feed</div></div>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-medium text-[12vw] md:text-[8vw] leading-[0.9] tracking-tight"
          >
            ARCHIVE OF<br />
            <span className="text-stroke">VISUAL SYSTEMS</span>
          </motion.h1>
          <p className="mt-8 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
            A continuously evolving index of identities, atmospheres, and experiments. Each entry redirects externally to its full case on Behance.
          </p>
        </div>
      </section>

      {/* List */}
      <section className="relative max-w-[1600px] mx-auto px-5 md:px-10 py-10">
        {/* Column headers */}
        <div className="hidden md:grid grid-cols-12 gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground border-b border-border pb-3 mb-2">
          <div className="col-span-1">#</div>
          <div className="col-span-3">Title</div>
          <div className="col-span-2">Year</div>
          <div className="col-span-3">Category</div>
          <div className="col-span-3 text-right">Tags / Link</div>
        </div>
        <ul>
          {PROJECTS.map((p, i) => (
            <motion.li
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="border-b border-border"
            >
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="group block py-8 md:py-10 relative"
              >
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-2 md:col-span-1 font-mono text-[11px] text-muted-foreground">
                    {String(i + 1).padStart(3, "0")}
                  </div>
                  <div className="col-span-10 md:col-span-3">
                    <div className="font-display text-3xl md:text-5xl font-medium tracking-tight group-hover:text-signal group-hover:translate-x-2 transition-all duration-500">
                      {p.title}
                    </div>
                    <div className="md:hidden mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                      {p.category} / {p.year}
                    </div>
                  </div>
                  <div className="hidden md:block col-span-2 font-mono text-[11px] text-muted-foreground">{p.year}</div>
                  <div className="hidden md:block col-span-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{p.category}</div>
                  <div className="col-span-12 md:col-span-3 flex flex-wrap md:justify-end gap-2 mt-3 md:mt-0">
                    {p.tags.map((t) => (
                      <span key={t} className="font-mono text-[10px] uppercase tracking-[0.25em] px-2 py-1 border border-border text-muted-foreground">{t}</span>
                    ))}
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] px-2 py-1 bg-foreground/5 text-foreground group-hover:bg-signal group-hover:text-background transition-colors">↗ Behance</span>
                  </div>
                </div>

                {/* Hover preview band */}
                <div className="overflow-hidden max-h-0 group-hover:max-h-40 transition-[max-height] duration-700 ease-out">
                  <p className="mt-6 max-w-2xl text-sm md:text-base text-muted-foreground leading-relaxed">
                    {p.blurb}
                  </p>
                </div>
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="mt-20 mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-border pt-10">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            [ end of archive — vol 01 ]
          </div>
          <Link to="/" className="font-mono text-[11px] uppercase tracking-[0.25em] border border-foreground/30 px-4 py-3 hover:bg-foreground hover:text-background transition-colors">
            ← Return to transmission
          </Link>
        </div>
      </section>
    </main>
  );
}