import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";

export const Route = createFileRoute("/")({
  component: Index,
});

const INTRO_LINES = [
  "The internet forgot how to feel.",
  "Design should leave a psychological afterimage.",
  "Broadcasting visual systems from the underground internet.",
];

const ROTATING = [
  "DESIGNING DIGITAL ATMOSPHERES FOR THE NEXT INTERNET ERA.",
  "NOT JUST VISUALS. MEMORY.",
  "DESIGN AS WORLD-BUILDING.",
  "BUILDING IDENTITIES PEOPLE REMEMBER.",
  "THE INTERNET NEEDS ATMOSPHERE.",
];

const KEYWORDS = ["IDENTITY", "ATMOSPHERE", "MEMORY", "SYSTEMS", "CULTURE", "MOTION", "WORLD-BUILDING"];

const MANIFESTO = [
  "GOOD DESIGN CREATES MEMORY.",
  "THE INTERNET DOESN'T NEED MORE NOISE.",
  "IDENTITY IS ATMOSPHERE.",
  "DESIGN SHOULD FEEL ALIVE.",
  "CREATIVITY WITHOUT EMOTION IS DECORATION.",
  "THE FUTURE OF DESIGN IS CULTURAL.",
  "VISUALS SHOULD LEAVE AFTERIMAGES.",
];

const DISCIPLINES = [
  "Brand Identity",
  "Creative Direction",
  "Motion Design",
  "Visual Storytelling",
  "Experimental Web Design",
  "Digital World-Building",
  "Content Design",
  "Creative Systems",
];

const FEATURED = [
  { id: "obsys", title: "Obsys", category: "Identity System", blurb: "An identity system exploring controlled chaos and digital mythology.", href: "https://behance.net/" },
  { id: "null-theory", title: "Null Theory", category: "Creative Direction", blurb: "A visual essay on absence, signal loss, and the architecture of silence.", href: "https://behance.net/" },
  { id: "ethos", title: "Ethos", category: "Brand World", blurb: "A philosophical brand world built on restraint, repetition, and ritual.", href: "https://behance.net/" },
];

function Intro({ onDone }: { onDone: () => void }) {
  const line = INTRO_LINES[1];
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const dur = 2600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 500);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(20px)" }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background scanlines overflow-hidden"
    >
      <div className="absolute inset-x-0 top-6 flex items-center justify-between px-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        <span>390 // archive</span>
        <span className="flicker text-signal">● transmission</span>
        <span>v.01 / mumbai</span>
      </div>

      <div className="text-center px-6">
        <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-8">
          [ initializing visual system ]
        </div>
        <motion.h1
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-2xl md:text-4xl lg:text-5xl font-light max-w-3xl mx-auto leading-tight tracking-tight"
        >
          “{line}”
        </motion.h1>
      </div>

      <div className="absolute bottom-10 inset-x-0 px-6">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">
          <span>booting transmission</span>
          <span>{Math.floor(progress * 100).toString().padStart(3, "0")}%</span>
        </div>
        <div className="h-px w-full bg-border relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 bg-signal" style={{ width: `${progress * 100}%` }} />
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
          <a href="#manifesto">Manifesto</a>
          <a href="#contact">Contact</a>
        </nav>
        <Link to="/archive" className="font-mono text-[11px] uppercase tracking-[0.25em] border border-foreground/40 px-3 py-1.5 hover:bg-foreground hover:text-background transition-colors">
          Enter Archive →
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % ROTATING.length), 3800);
    return () => clearInterval(t);
  }, []);
  const heading = ROTATING[idx];

  return (
    <section className="relative min-h-screen w-full overflow-hidden scanlines flex flex-col justify-between pt-28 pb-10 px-5 md:px-10">
      {/* Atmospheric backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[60vw] h-[60vw] rounded-full bg-signal/10 blur-[140px]" />
        <div className="absolute -bottom-40 -right-20 w-[50vw] h-[50vw] rounded-full bg-foreground/5 blur-[160px]" />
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
          <div>Mumbai / 19.0760°N</div>
        </div>
        <div className="hidden md:block">
          <div className="text-foreground/40 mb-1">[ 003 ]</div>
          <div>Est. MMXXIII</div>
        </div>
        <div className="hidden md:block text-right">
          <div className="text-foreground/40 mb-1">[ 004 ]</div>
          <div className="text-signal">● Online</div>
        </div>
      </div>

      {/* Headline */}
      <div className="relative max-w-[1600px]">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-6">
          / transmission 01 — manifesto
        </div>
        <h1 className="font-display font-medium leading-[0.92] tracking-tight text-[14vw] md:text-[10vw]">
          <AnimatePresence mode="wait">
            <motion.span
              key={heading}
              initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -40, filter: "blur(12px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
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
          Saarthak Humbe is a 17-year-old designer, creator, and visual thinker from Mumbai building cinematic brand identities, experimental web experiences, and emotionally immersive digital worlds.
        </p>
        <div className="md:col-span-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground leading-[2]">
          Brand Identity / Creative Direction /<br />
          Motion / Visual Systems / Experimental Web
        </div>
        <div className="md:col-span-3 flex flex-wrap gap-2 md:justify-end">
          <Link to="/archive" className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] bg-foreground text-background px-4 py-3 hover:bg-signal transition-colors">
            View Work
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
          <Link to="/archive" className="font-mono text-[11px] uppercase tracking-[0.25em] border border-foreground/30 text-foreground px-4 py-3 hover:border-signal hover:text-signal transition-colors">
            Enter Archive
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
  const items = ["VISUAL SYSTEMS", "ATMOSPHERE", "IDENTITY", "MEMORY", "WORLD-BUILDING", "MOTION", "ARCHIVE 390", "TRANSMISSION 01"];
  const loop = [...items, ...items, ...items];
  return (
    <div className="border-y border-border overflow-hidden py-5 bg-background">
      <div className="flex whitespace-nowrap marquee-track">
        {loop.map((t, i) => (
          <span key={i} className="font-display font-medium text-3xl md:text-5xl mx-8 flex items-center gap-8">
            {t}
            <span className="text-signal text-2xl">✷</span>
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
          390 IS NOT A STUDIO. IT'S AN <span className="text-stroke">EVOLVING</span> CREATIVE SYSTEM.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 md:col-start-2 space-y-6 text-base md:text-lg leading-relaxed text-muted-foreground">
            <p>Saarthak Humbe is a multidisciplinary designer and creator from Mumbai focused on identity, atmosphere, internet culture, and emotionally memorable visual experiences.</p>
            <p>His work exists between branding, storytelling, cinematic visuals, motion, internet aesthetics, and digital psychology.</p>
            <p>Rather than creating generic visuals, he is interested in building <span className="text-foreground">worlds, moods, tension, and memory</span> through design.</p>
          </div>
          <div className="md:col-span-5 space-y-6 text-base md:text-lg leading-relaxed text-muted-foreground">
            <p>Inspired by underground internet culture, editorial systems, cinema, philosophy, experimental branding, and modern digital movements — his work aims to feel emotionally immersive instead of commercially safe.</p>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/40 mb-3">currently exploring</div>
              <ul className="space-y-1 text-foreground">
                <li>— brand identity</li>
                <li>— creative direction</li>
                <li>— motion design</li>
                <li>— experimental websites</li>
                <li>— internet storytelling</li>
                <li>— digital atmosphere design</li>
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
      rel="noreferrer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative block border border-border bg-card overflow-hidden"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-background">
        {/* Poster visual */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute inset-0 opacity-[0.6] [background:radial-gradient(circle_at_30%_30%,rgba(255,120,60,0.15),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(255,255,255,0.06),transparent_60%)]" />
          <span className="font-display font-bold text-[28vw] md:text-[12vw] leading-none text-foreground/[0.08] group-hover:text-foreground/[0.18] group-hover:blur-[2px] transition-all duration-700">
            {p.title.slice(0, 2).toUpperCase()}
          </span>
        </div>
        <div className="absolute inset-0 scanlines" />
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
              <span className="text-stroke">TRANSMISSIONS</span>
            </h2>
          </div>
          <Link to="/archive" className="self-start md:self-end font-mono text-[11px] uppercase tracking-[0.25em] border border-foreground/30 px-4 py-3 hover:bg-foreground hover:text-background transition-colors">
            Enter Full Archive →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FEATURED.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}

function ManifestoLine({ text, i }: { text: string; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], i % 2 ? [60, -60] : [-60, 60]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.2, 1, 1, 0.2]);
  return (
    <motion.div ref={ref} style={{ x, opacity }} className="border-b border-border py-6 md:py-8 overflow-hidden">
      <div className="font-display font-medium text-[9vw] md:text-[7vw] leading-[0.95] tracking-tight whitespace-nowrap">
        <span className="text-muted-foreground font-mono text-sm mr-6 align-middle">0{i + 1}</span>
        {text}
      </div>
    </motion.div>
  );
}

function Manifesto() {
  return (
    <section id="manifesto" className="relative py-32 md:py-48 px-5 md:px-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-12">
          / 004 — manifesto
        </div>
        <div>
          {MANIFESTO.map((m, i) => <ManifestoLine key={m} text={m} i={i} />)}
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
              <div>$ ls ./390/disciplines</div>
              <div className="text-signal">→ {DISCIPLINES.length} active</div>
            </div>
          </div>
          <div className="md:col-span-8">
            <ul className="divide-y divide-border border-y border-border font-mono">
              {DISCIPLINES.map((d, i) => (
                <li key={d} className="group flex items-center justify-between py-5 md:py-6 cursor-default">
                  <div className="flex items-center gap-6">
                    <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">0{i + 1}</span>
                    <span className="font-display text-2xl md:text-3xl font-medium tracking-tight text-foreground group-hover:text-signal transition-colors">
                      {d}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground group-hover:text-signal transition-colors">
                    active →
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
  return (
    <section id="contact" className="relative py-32 md:py-48 px-5 md:px-10 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] rounded-full bg-signal/[0.06] blur-[180px]" />
      </div>
      <div className="relative max-w-[1600px] mx-auto">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-8">
          / 006 — signal
        </div>
        <h2 className="font-display font-medium text-[14vw] md:text-[10vw] leading-[0.9] tracking-tight">
          TRANSMIT<br />
          A <span className="text-signal">SIGNAL</span>.
        </h2>
        <p className="mt-10 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
          For collaborations, creative experiments, identity systems, or conversations about the future of digital culture.
        </p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <a href="mailto:hello@390.studio" className="group block border-t border-border pt-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">primary channel</div>
            <div className="font-display text-3xl md:text-5xl font-medium tracking-tight group-hover:text-signal transition-colors">
              hello@390.studio ↗
            </div>
          </a>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Instagram", href: "https://instagram.com/" },
              { label: "Behance", href: "https://behance.net/" },
              { label: "YouTube", href: "https://youtube.com/" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="group border-t border-border pt-6 hover:border-signal transition-colors">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">channel</div>
                <div className="font-display text-xl md:text-2xl font-medium tracking-tight group-hover:text-signal transition-colors">
                  {s.label} →
                </div>
              </a>
            ))}
          </div>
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
          <div className="text-signal mt-1 flicker">● Broadcasting</div>
        </div>
        <div className="text-right">
          <div className="text-foreground/40">End of transmission</div>
          <div className="text-foreground mt-1">[ EOF ]</div>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("390-intro-seen")) setReady(true);
  }, []);

  const handleDone = () => {
    sessionStorage.setItem("390-intro-seen", "1");
    setReady(true);
  };

  return (
    <div className="relative">
      <AnimatePresence>{!ready && <Intro onDone={handleDone} />}</AnimatePresence>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Manifesto />
        <Disciplines />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}