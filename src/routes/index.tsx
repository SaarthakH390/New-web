import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, AnimatePresence } from "motion/react";

const portrait = "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779430843/PFP_2_2-min_so9h9o.webp";
const workKyo = "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779429934/Artboard_6_k9vipm.webp";
const workIgnite = "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779429901/a228b6211579151.6725b90f2853f_wd8jrf.webp";
const workGreenPulse = "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779429910/13745d207895769.66e5506392610_rv8r0v.webp";
const workStreetSpice = "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779429928/4d0b91206123275.66c700aee1c6b_afb1dh.webp";
const CLOUDINARY_WIDTHS = [640, 960, 1280, 1600] as const;

function cloudinaryImage(src: string, width: number) {
  return src.includes("/upload/")
    ? src.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`)
    : src;
}

function cloudinarySrcSet(src: string, widths: readonly number[] = CLOUDINARY_WIDTHS) {
  return widths.map((width) => `${cloudinaryImage(src, width)} ${width}w`).join(", ");
}

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "390 — Saarthak Humbe / Brand Identity Designer, Mumbai" },
      { name: "description", content: "Saarthak Humbe (390) is a Mumbai-based brand identity and visual designer creating cinematic digital experiences, modern branding systems, and emotionally immersive visual identities." },
      { name: "keywords", content: "Saarthak Humbe, 390, Brand Identity Designer, Graphic Designer Mumbai, Experimental Web Designer, Visual Identity Designer, Freelance Designer, Logo Designer, Visual Systems Designer, UI UX Designer, Cinematic Brand Design" },
      { property: "og:title", content: "390 — Saarthak Humbe / Brand Identity Designer" },
      { property: "og:description", content: "Mumbai-based brand identity and visual designer creating cinematic digital experiences and emotionally immersive visual identities." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gpt-390.lovable.app/" },
    ],
    links: [
      { rel: "canonical", href: "https://gpt-390.lovable.app/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Saarthak Humbe",
          alternateName: "390",
          url: "https://gpt-390.lovable.app/",
          jobTitle: "Brand Identity Designer",
          description: "Mumbai-based brand identity and visual designer creating cinematic digital experiences, modern branding systems, and emotionally immersive visual identities.",
          address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
          email: "saarthakkhumbe@gmail.com",
          sameAs: [
            "https://www.instagram.com/saarthak.design/",
            "https://www.youtube.com/channel/UCP7JoU8EVxl6XAF-ILGunSA",
            "https://www.behance.net/saarthagaming",
            "https://linkedin.com/in/saarthak-humbe-4662253a0",
          ],
          knowsAbout: ["Brand Identity", "Visual Systems", "Experimental Web Design", "UI/UX Design", "Logo Design", "Cinematic Brand Design"],
        }),
      },
    ],
  }),
});

const INTRO_LINE = "Designing identities people remember.";

const ROTATING = [
  "BUILDING IDENTITIES PEOPLE REMEMBER.",
  "DESIGNING VISUALS WITH EMOTION.",
  "MINIMAL VISUALS. MAXIMUM FEELING.",
  "CREATING CINEMATIC DIGITAL EXPERIENCES.",
  "VISUAL IDENTITY FOR THE MODERN INTERNET.",
];

const KEYWORDS = ["IDENTITY", "EMOTION", "MEMORY", "SYSTEMS", "CINEMA", "CRAFT"];

const PERSPECTIVE = [
  "GOOD DESIGN CREATES MEMORY.",
  "VISUALS SHOULD FEEL HUMAN.",
  "IDENTITY IS MORE THAN AESTHETICS.",
  "DESIGN SHOULD LEAVE AN IMPRESSION.",
  "EMOTION MAKES VISUALS MEMORABLE.",
  "STRONG IDENTITIES FEEL TIMELESS.",
  "CREATIVITY SHOULD FEEL INTENTIONAL.",
];

const DISCIPLINES = [
  "Brand Identity",
  "Experimental Web Design",
  "Visual Systems",
  "UI / UX Design",
  "Web Design",
  "Branding",
];

const FEATURED = [
  { id: "kyo", title: "KYO", category: "Brand Identity", blurb: "Enter focus. Stay in flow. KYO is the switch that helps you take control of your attention and step into your best state of work.", href: "https://www.behance.net/gallery/249820935/KYO", image: workKyo },
  { id: "ignite", title: "IGNITE", category: "Brand Identity", blurb: "Identity for a German dessert brand — premium, structured, recognizable. Made for adults, built around fame grounded in realism.", href: "https://www.behance.net/gallery/211579151/IGNITE-LOGO-DESIGN-German-Desert-Brand", image: workIgnite },
  { id: "greenpulse", title: "GreenPulse", category: "Brand Identity", blurb: "An identity for a brand where technology and sustainability coexist — built to minimize waste, conserve energy, and promote eco-friendly practices.", href: "https://www.behance.net/gallery/207895769/GreenPulse-Logo-Design", image: workGreenPulse },
  { id: "street-spice", title: "Street Spice", category: "Brand Identity", blurb: "A vibrant fast-food identity for an authentic Mumbai street food chain — quality, authenticity, and a modern twist on the everyday.", href: "https://www.behance.net/gallery/206123275/Street-Spice-Logo-Design", image: workStreetSpice },
];

function Intro({ onDone }: { onDone: () => void }) {
  const line = INTRO_LINE;
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressLabelRef = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let raf = 0;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;
    const start = performance.now();
    const duration = 2600;

    const updateProgress = (progress: number) => {
      if (progressBarRef.current) progressBarRef.current.style.width = `${progress * 100}%`;
      if (progressLabelRef.current) {
        progressLabelRef.current.textContent = `${Math.floor(progress * 100).toString().padStart(3, "0")}%`;
      }
    };

    if (reduceMotion) {
      updateProgress(1);
      doneTimer = setTimeout(onDone, 200);
      return () => {
        if (doneTimer) clearTimeout(doneTimer);
      };
    }

    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      updateProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else doneTimer = setTimeout(onDone, 500);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [onDone, reduceMotion]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(20px)" }}
      transition={{ duration: reduceMotion ? 0.2 : 0.6 }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background scanlines overflow-hidden"
    >
      <div className="absolute inset-x-0 top-6 grid grid-cols-2 gap-4 px-5 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground sm:grid-cols-3 sm:px-6 sm:tracking-[0.3em]">
        <span>390 — saarthak humbe</span>
        <span className="text-right text-signal sm:text-center">● now loading</span>
        <span className="hidden text-right sm:block">mumbai, india</span>
      </div>

      <div className="text-center px-6">
        <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-8">
          [ a creative portfolio ]
        </div>
        <motion.h1
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: reduceMotion ? 0.2 : 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-2xl md:text-4xl lg:text-5xl font-light max-w-3xl mx-auto leading-tight tracking-tight"
        >
          “{line}”
        </motion.h1>
      </div>

      <div className="absolute bottom-10 inset-x-0 px-6">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">
          <span>entering 390</span>
          <span ref={progressLabelRef}>000%</span>
        </div>
        <div className="h-px w-full bg-border relative overflow-hidden">
          <div ref={progressBarRef} className="absolute inset-y-0 left-0 bg-signal" style={{ width: "0%" }} />
        </div>
      </div>
    </motion.div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 mix-blend-difference">
      <div className="flex items-center justify-between px-5 md:px-10 py-5 text-foreground">
        <Link to="/" className="font-display text-xl font-semibold tracking-tight">
          390<span className="text-signal">.</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.25em]">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#perspective">Perspective</a>
          <a href="#contact">Contact</a>
        </nav>
        <Link to="/archive" className="font-mono text-[11px] uppercase tracking-[0.25em] border border-foreground/40 px-3 py-1.5 hover:bg-foreground hover:text-background transition-colors">
          Archive →
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  const [idx, setIdx] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % ROTATING.length), 3800);
    return () => clearInterval(t);
  }, [reduceMotion]);
  const heading = ROTATING[idx];

  return (
    <section className="relative min-h-screen w-full overflow-hidden scanlines flex flex-col justify-between pt-28 pb-10 px-5 md:px-10">
      {/* Atmospheric backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[60vw] h-[60vw] rounded-full bg-signal/15 blur-[160px]" />
        <div className="absolute -bottom-40 -right-20 w-[50vw] h-[50vw] rounded-full bg-[oklch(0.38_0.16_275)]/30 blur-[180px]" />
        <div className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:80px_80px]" />
        {/* blurred ghost text */}
        <div className="absolute inset-0 flex items-center justify-center select-none">
          <span className="font-display font-bold text-[40vw] leading-none text-foreground/[0.025] blur-sm">390</span>
        </div>
      </div>

      {/* Metadata strip */}
      <div className="relative grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        <div>
          <div className="text-foreground/40 mb-1">[ 001 ]</div>
          <div>Saarthak Humbe</div>
        </div>
        <div>
          <div className="text-foreground/40 mb-1">[ 002 ]</div>
          <div>Mumbai, India</div>
        </div>
        <div className="hidden md:block">
          <div className="text-foreground/40 mb-1">[ 003 ]</div>
          <div>Designer / Age 17</div>
        </div>
        <div className="hidden md:block text-right">
          <div className="text-foreground/40 mb-1">[ 004 ]</div>
          <div className="text-signal">● Available</div>
        </div>
      </div>

      {/* Headline */}
      <div className="relative max-w-[1600px]">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-6">
          / 001 — introduction
        </div>
        <h1 className="font-display font-medium leading-[0.92] tracking-tight text-[14vw] md:text-[10vw]">
          <AnimatePresence mode="wait">
            <motion.span
              key={heading}
              initial={reduceMotion ? false : { opacity: 0, y: 40, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -40, filter: "blur(12px)" }}
              transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {heading}
            </motion.span>
          </AnimatePresence>
        </h1>
      </div>

      {/* Bottom row */}
      <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
        <p className="md:col-span-5 text-base md:text-lg leading-relaxed text-muted-foreground max-w-md">
          Saarthak Humbe is a 17-year-old designer from Mumbai focused on brand identity, visual systems, and cinematic digital experiences.
        </p>
        <div className="md:col-span-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground leading-[2]">
          Brand Identity / Visual Systems /<br />
          Experimental Web / UI · UX
        </div>
        <div className="md:col-span-3 flex flex-wrap gap-2 md:justify-end">
          <Link to="/archive" className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] bg-foreground text-background px-4 py-3 hover:bg-signal transition-colors">
            View Work
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
          <Link to="/archive" className="font-mono text-[11px] uppercase tracking-[0.25em] border border-foreground/30 text-foreground px-4 py-3 hover:border-signal hover:text-signal transition-colors">
            Archive
          </Link>
          <a href="#about" className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground px-2 py-3 hover:text-foreground transition-colors">
            About 390
          </a>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["BRAND IDENTITY", "VISUAL SYSTEMS", "EXPERIMENTAL WEB", "MEMORY", "CINEMA", "EMOTION", "390 — SAARTHAK HUMBE"];
  const loop = [...items, ...items, ...items];
  return (
    <div className="border-y border-border overflow-hidden py-5 bg-background">
      <div className="flex whitespace-nowrap marquee-track">
        {loop.map((t, i) => (
          <span key={i} className="font-display font-medium text-3xl md:text-5xl mx-8 flex items-center gap-8">
            {t}
            <span className="text-signal text-2xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function FloatingKeyword({ word, i }: { word: string; i: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: i * 0.07, duration: 0.6 }}
      className="font-mono text-[10px] uppercase tracking-[0.3em] px-3 py-1.5 border border-border text-muted-foreground hover:text-signal hover:border-signal transition-colors"
    >
      {word}
    </motion.span>
  );
}

function About() {
  return (
    <section id="about" className="relative py-32 md:py-48 px-5 md:px-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-8">
          / 002 — identity
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-medium text-[8vw] md:text-[5.5vw] leading-[0.95] tracking-tight max-w-[18ch] mb-20"
        >
          A QUIET <span className="text-stroke">OBSESSION</span> WITH HOW THINGS FEEL.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4 md:col-start-1 relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden border border-border bg-card">
              <img
                src={portrait}
                srcSet={cloudinarySrcSet(portrait)}
                sizes="(min-width: 768px) 34vw, 90vw"
                alt="Portrait of Saarthak Humbe — designer, 390"
                width={1024}
                height={1280}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover grayscale-[40%] contrast-110"
                style={{ filter: "grayscale(40%) contrast(1.08) saturate(0.9)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <div className="absolute inset-0 mix-blend-soft-light" style={{ background: "linear-gradient(135deg, var(--signal) 0%, transparent 60%)" }} />
              <div className="absolute top-4 left-4 right-4 flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/80">
                <span>portrait / 01</span>
                <span>mumbai · 2026</span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/80">
                Saarthak Humbe
              </div>
            </div>
          </motion.div>

          <div className="md:col-span-7 md:col-start-6 space-y-8 text-base md:text-lg leading-relaxed text-muted-foreground">
            <p>I'm Saarthak — a 17-year-old <span className="text-foreground">brand identity designer and graphic designer</span> based in Mumbai. I work on visual identities, logo systems, and experimental web experiences that try to feel something instead of just look like something.</p>
            <p>My practice sits between branding, editorial, motion, and the quieter parts of the internet. I care about <span className="text-foreground">restraint, atmosphere, and the small details</span> that make an identity stay with you — cinematic brand design, modern branding, and visual systems built with intention.</p>
            <p>I work with founders, studios, and personal brands as a freelance designer — building identities that feel intentional, calm, and human.</p>
            <div className="pt-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/40 mb-3">currently working on</div>
              <ul className="space-y-1 text-foreground font-mono text-sm">
                <li>— brand identity systems</li>
                <li>— experimental websites</li>
                <li>— editorial &amp; visual direction</li>
                <li>— personal type studies</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap gap-3">
          {KEYWORDS.map((k, i) => <FloatingKeyword key={k} word={k} i={i} />)}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, i }: { p: typeof FEATURED[number]; i: number }) {
  return (
    <motion.a
      href={p.href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${p.title} — ${p.category} (opens on Behance)`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative block border border-border bg-card overflow-hidden"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-background">
        <img
          src={cloudinaryImage(p.image, 960)}
          srcSet={cloudinarySrcSet(p.image)}
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
          alt={`${p.title} — ${p.category} project thumbnail by Saarthak Humbe`}
          width={1024}
          height={1280}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-soft-light" style={{ background: "linear-gradient(135deg, var(--signal) 0%, transparent 60%)" }} />
        <div className="absolute inset-0 scanlines opacity-40" />
        <div className="absolute top-4 left-4 right-4 flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span>0{i + 1}</span>
          <span>{p.category}</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="font-display font-medium text-3xl md:text-4xl tracking-tight">{p.title}</div>
          <div className="mt-2 text-sm text-muted-foreground max-w-md">{p.blurb}</div>
        </div>
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] bg-signal text-background px-2 py-1">↗ Behance</span>
        </div>
      </div>
    </motion.a>
  );
}

function Work() {
  return (
    <section id="work" className="relative py-32 md:py-48 px-5 md:px-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
              / 003 — archive
            </div>
            <h2 className="font-display font-medium text-[10vw] md:text-[6vw] leading-[0.95] tracking-tight">
              SELECTED<br />
              <span className="text-stroke">WORK</span>
            </h2>
          </div>
          <Link to="/archive" className="self-start md:self-end font-mono text-[11px] uppercase tracking-[0.25em] border border-foreground/30 px-4 py-3 hover:bg-foreground hover:text-background transition-colors">
            Enter Full Archive →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}

function ManifestoLine({ text, i }: { text: string; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : i % 2 ? [60, -60] : [-60, 60]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], reduceMotion ? [1, 1, 1, 1] : [0.2, 1, 1, 0.2]);
  return (
    <motion.div ref={ref} style={{ x, opacity }} className="border-b border-border py-6 md:py-8 overflow-hidden">
      <div className="font-display font-medium text-[9vw] md:text-[7vw] leading-[0.95] tracking-tight whitespace-nowrap">
        <span className="text-muted-foreground font-mono text-sm mr-6 align-middle">0{i + 1}</span>
        {text}
      </div>
    </motion.div>
  );
}

function Perspective() {
  return (
    <section id="perspective" className="relative py-32 md:py-48 px-5 md:px-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            / 004 — perspective
          </div>
          <div className="hidden md:block font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60">
            notes on design
          </div>
        </div>
        <div>
          {PERSPECTIVE.map((m, i) => <ManifestoLine key={m} text={m} i={i} />)}
        </div>
      </div>
    </section>
  );
}

function Disciplines() {
  return (
    <section className="relative py-32 md:py-48 px-5 md:px-10 border-y border-border bg-card/30">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-6">
              / 005 — disciplines
            </div>
            <h2 className="font-display font-medium text-5xl md:text-6xl leading-[0.95] tracking-tight">
              FIELDS OF<br />OPERATION
            </h2>
            <div className="mt-6 font-mono text-[11px] text-muted-foreground">
              <div className="text-muted-foreground">A focused practice across</div>
              <div className="text-signal">{DISCIPLINES.length} disciplines</div>
            </div>
          </div>
          <div className="md:col-span-8">
            <ul className="divide-y divide-border border-y border-border font-mono">
              {DISCIPLINES.map((d, i) => (
                <li key={d} className="group flex flex-col gap-3 py-5 cursor-default sm:flex-row sm:items-center sm:justify-between md:py-6">
                  <div className="flex items-center gap-6">
                    <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">0{i + 1}</span>
                    <span className="font-display text-2xl md:text-3xl font-medium tracking-tight text-foreground group-hover:text-signal transition-colors">
                      {d}
                    </span>
                  </div>
                  <span className="pl-12 text-[10px] uppercase tracking-[0.3em] text-muted-foreground group-hover:text-signal transition-colors sm:pl-0">
                    available →
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus("sending");
    try {
      const res = await fetch("https://formsubmit.co/ajax/saarthakkhumbe@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `390 — new transmission from ${name}`,
          _template: "table",
        }),
      });
      if (!res.ok) throw new Error("network");
      setStatus("sent");
      setName(""); setEmail(""); setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-32 md:py-48 px-5 md:px-10 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] rounded-full bg-signal/[0.08] blur-[200px]" />
      </div>
      <div className="relative max-w-[1600px] mx-auto">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-8">
          / 006 — contact
        </div>
        <h2 className="font-display font-medium text-[14vw] md:text-[10vw] leading-[0.9] tracking-tight">
          LET'S MAKE<br />
          SOMETHING <span className="text-signal">QUIET</span>.
        </h2>
        <p className="mt-10 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
          Open to brand identity collaborations, freelance design work, and slow conversations about visual systems. Reach out through any channel below.
        </p>

        <form onSubmit={onSubmit} className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 border-t border-border pt-10" noValidate>
          <div className="md:col-span-5 space-y-6">
            <div>
              <label htmlFor="c-name" className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground block mb-2">Name</label>
              <input
                id="c-name" type="text" required maxLength={120} value={name} onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-b border-border focus:border-signal outline-none py-3 font-display text-xl text-foreground placeholder:text-foreground/30 transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="c-email" className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground block mb-2">Email</label>
              <input
                id="c-email" type="email" required maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b border-border focus:border-signal outline-none py-3 font-display text-xl text-foreground placeholder:text-foreground/30 transition-colors"
                placeholder="you@domain.com"
              />
            </div>
          </div>
          <div className="md:col-span-7 flex flex-col">
            <label htmlFor="c-message" className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground block mb-2">Message</label>
            <textarea
              id="c-message" required maxLength={2000} rows={6} value={message} onChange={(e) => setMessage(e.target.value)}
              className="w-full flex-1 bg-transparent border border-border focus:border-signal outline-none p-4 font-display text-lg text-foreground placeholder:text-foreground/30 transition-colors resize-none"
              placeholder="Tell me about the project, the feeling, the ambition…"
            />
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] min-h-[1em]">
                {status === "sending" && <span className="text-muted-foreground">● transmitting…</span>}
                {status === "sent" && <span className="text-signal">● signal transmitted successfully.</span>}
                {status === "error" && <span className="text-destructive">● transmission failed — try email instead.</span>}
              </div>
              <button
                type="submit" disabled={status === "sending"}
                className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] bg-foreground text-background px-6 py-4 hover:bg-signal transition-colors disabled:opacity-50"
              >
                {status === "sending" ? "Sending" : "Transmit"} <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>
        </form>

        <div className="mt-16">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4 border-t border-border pt-5">
            channels
          </div>
          <ul className="grid grid-cols-1">
            {[
              { label: "Email", value: "saarthakhumbe@gmail.com", href: "mailto:saarthakhumbe@gmail.com", external: false },
              { label: "Instagram", value: "@saarthak.design", href: "https://www.instagram.com/saarthak.design/", external: true },
              { label: "Behance", value: "behance.net/saarthagaming", href: "https://www.behance.net/saarthagaming", external: true },
              { label: "YouTube", value: "youtube.com/@390", href: "https://www.youtube.com/channel/UCP7JoU8EVxl6XAF-ILGunSA", external: true },
              { label: "LinkedIn", value: "linkedin.com/in/saarthak-humbe", href: "https://linkedin.com/in/saarthak-humbe-4662253a0", external: true },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                  aria-label={`${s.label}: ${s.value}`}
                  className="group relative flex min-w-0 flex-col gap-2 border-b border-border/60 py-6 hover:border-signal transition-colors sm:flex-row sm:items-baseline sm:justify-between md:py-8"
                >
                  <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-muted-foreground group-hover:text-signal transition-colors">
                    {s.label}
                  </span>
                  <span className="min-w-0 break-all font-display text-xl tracking-tight text-foreground transition-all duration-500 group-hover:text-signal sm:break-normal sm:text-right sm:group-hover:translate-x-[-6px] md:text-3xl">
                    {s.value} <span className="opacity-50 ml-2">↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-5 md:px-10 py-10">
      <div className="max-w-[1600px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        <div>
          <div className="text-foreground/40">© MMXXVI</div>
          <div className="text-foreground mt-1">390 / Saarthak Humbe</div>
        </div>
        <div>
          <div className="text-foreground/40">Location</div>
          <div className="text-foreground mt-1">Mumbai, India</div>
        </div>
        <div>
          <div className="text-foreground/40">Status</div>
          <div className="text-signal mt-1">● Open to work</div>
        </div>
        <div className="text-right">
          <div className="text-foreground/40">Designed by</div>
          <div className="text-foreground mt-1">390 — with care</div>
        </div>
      </div>
    </footer>
  );
}

function CinematicCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || reduceMotion) return;
    setEnabled(true);
    document.documentElement.style.cursor = "none";

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      const target = e.target as HTMLElement | null;
      const hov = target?.closest('a, button, [data-cursor]') as HTMLElement | null;
      const label = hov?.getAttribute('data-cursor') ?? (hov?.tagName === 'A' ? 'view' : hov?.tagName === 'BUTTON' ? 'enter' : '');
      if (ringRef.current) ringRef.current.dataset.hover = hov ? "1" : "0";
      if (labelRef.current) labelRef.current.textContent = label;
    };
    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.style.cursor = "";
    };
  }, [reduceMotion]);

  if (!enabled) return null;
  return (
    <>
      <div ref={dotRef} className="pointer-events-none fixed top-0 left-0 z-[300] w-1.5 h-1.5 rounded-full bg-signal mix-blend-difference" />
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[299] flex items-center justify-center rounded-full border border-signal/60 backdrop-blur-[2px] transition-[width,height,background-color,opacity] duration-300 data-[hover='1']:w-20 data-[hover='1']:h-20 data-[hover='1']:bg-signal/15 w-9 h-9"
        style={{ boxShadow: "0 0 30px -8px var(--signal)" }}
      >
        <span ref={labelRef} className="font-mono text-[9px] uppercase tracking-[0.25em] text-foreground" />
      </div>
    </>
  );
}

function Index() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (sessionStorage.getItem("390-intro-seen")) setReady(true);
    } catch {
      setReady(true);
    }
  }, []);

  const handleDone = () => {
    try {
      sessionStorage.setItem("390-intro-seen", "1");
    } catch {
      // Ignore storage-denied browsers; the intro should still resolve.
    }
    setReady(true);
  };

  return (
    <div className="relative">
      <AnimatePresence>{!ready && <Intro onDone={handleDone} />}</AnimatePresence>
      <CinematicCursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Perspective />
        <Disciplines />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
