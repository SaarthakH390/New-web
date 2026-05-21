import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import portrait from "@/assets/portrait.png";
import workObsys from "@/assets/work-obsys.jpg";
import workNull from "@/assets/work-null.jpg";
import workEthos from "@/assets/work-ethos.jpg";
import workIgnite from "@/assets/work-ignite.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { property: "og:url", content: "https://gpt-390.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://gpt-390.lovable.app/" }],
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
  "Branding",
  "Web Experiences",
];

const FEATURED = [
  { id: "ignite", title: "IGNITE", category: "Brand Identity", blurb: "A bold identity inspired by heat, energy, and modern desert aesthetics — sharp typography and powerful contrast.", href: "https://www.behance.net/gallery/211579151/IGNITE-LOGO-DESIGN-German-Desert-Brand", image: workIgnite },
  { id: "obsys", title: "Obsys", category: "Identity System", blurb: "An identity system exploring controlled chaos and digital mythology.", href: "https://www.behance.net/saarthagaming", image: workObsys },
  { id: "null-theory", title: "Null Theory", category: "Creative Direction", blurb: "A visual essay on absence, signal loss, and the architecture of silence.", href: "https://www.behance.net/saarthagaming", image: workNull },
  { id: "ethos", title: "Ethos", category: "Brand World", blurb: "A philosophical brand world built on restraint, repetition, and ritual.", href: "https://www.behance.net/saarthagaming", image: workEthos },
];

function Intro({ onDone }: { onDone: () => void }) {
  const line = INTRO_LINE;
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
        <span>390 — saarthak humbe</span>
        <span className="text-signal">● now loading</span>
        <span>mumbai, india</span>
      </div>

      <div className="text-center px-6">
        <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground mb-8">
          [ a creative portfolio ]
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
          <span>entering 390</span>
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
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % ROTATING.length), 3800);
    return () => clearInterval(t);
  }, []);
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
    <section id="about" aria-labelledby="about-heading" className="relative py-32 md:py-48 px-5 md:px-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-8">
          / 002 — identity
        </div>
        <motion.h2
          id="about-heading"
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
                alt="Portrait of Saarthak Humbe — designer, 390"
                width={1024}
                height={1280}
                loading="lazy"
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
            <p>I'm Saarthak — a 17-year-old <span className="text-foreground">brand identity designer and graphic designer from Mumbai</span>. I work on visual identity systems, experimental web design, and cinematic digital experiences that try to feel something instead of just look like something.</p>
            <p>My practice sits between modern branding, editorial, motion, and the quieter parts of the internet. I care about <span className="text-foreground">restraint, atmosphere, and the small details</span> that make an identity stay with you.</p>
            <p>Available for freelance brand identity, logo design, and visual systems work. The goal is simple: build identities that feel intentional, calm, and human.</p>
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
      rel="noreferrer"
      aria-label={`${p.title} — ${p.category} project on Behance`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative block border border-border bg-card overflow-hidden"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-background">
        <img
          src={p.image}
          alt={`${p.title} — ${p.category} by Saarthak Humbe (390)`}
          width={1024}
          height={1280}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-overlay" style={{ background: "radial-gradient(circle at 50% 60%, color-mix(in oklch, var(--signal) 35%, transparent), transparent 70%)" }} />
        <div className="absolute inset-0 scanlines opacity-60" />
        <div className="absolute top-4 left-4 right-4 flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span>0{i + 1}</span>
          <span>{p.category}</span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-display font-medium text-3xl md:text-4xl tracking-tight">{p.title}</h3>
          <div className="mt-2 text-sm text-muted-foreground max-w-md">{p.blurb}</div>
        </div>
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] bg-signal text-background px-2 py-1">↗ Behance</span>
        </div>
      </div>
    </motion.a>
  );
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="relative py-32 md:py-48 px-5 md:px-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
              / 003 — archive
            </div>
            <h2 id="work-heading" className="font-display font-medium text-[10vw] md:text-[6vw] leading-[0.95] tracking-tight">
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
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], i % 2 ? [20, -20] : [-20, 20]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.35, 1, 1, 0.35]);
  return (
    <motion.div ref={ref} style={{ x, opacity }} className="border-b border-border py-6 md:py-10">
      <div className="flex items-baseline gap-4 md:gap-6">
        <span className="text-muted-foreground font-mono text-[10px] md:text-xs flex-shrink-0">0{i + 1}</span>
        <p className="font-display font-medium text-[7vw] md:text-[4.5vw] leading-[1.02] tracking-tight break-words">
          {text}
        </p>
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
                <li key={d} className="group flex items-center justify-between py-5 md:py-6 cursor-default">
                  <div className="flex items-center gap-6">
                    <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">0{i + 1}</span>
                    <span className="font-display text-2xl md:text-3xl font-medium tracking-tight text-foreground group-hover:text-signal transition-colors">
                      {d}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground group-hover:text-signal transition-colors">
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

const SOCIALS = [
  { label: "Email", value: "saarthakgaming390@gmail.com", href: "mailto:saarthakgaming390@gmail.com" },
  { label: "Instagram", value: "@saarthak.design", href: "https://www.instagram.com/saarthak.design/" },
  { label: "Behance", value: "behance.net/saarthagaming", href: "https://www.behance.net/saarthagaming" },
  { label: "LinkedIn", value: "saarthak-humbe", href: "https://linkedin.com/in/saarthak-humbe-4662253a0" },
  { label: "YouTube", value: "youtube channel", href: "https://www.youtube.com/channel/UCP7JoU8EVxl6XAF-ILGunSA" },
];

type FormState = "idle" | "loading" | "success" | "error";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "loading") return;
    setErrorMsg(null);
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedEmail || trimmedMessage.length < 5) {
      setErrorMsg("Please fill in all fields with a real message.");
      setState("error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      setState("error");
      return;
    }
    setState("loading");
    // Open user's email client prefilled — delivers reliably to saarthakgaming390@gmail.com
    const subject = encodeURIComponent(`New message from ${trimmedName} — 390 portfolio`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}\n\n— sent from 390 portfolio`,
    );
    const mailto = `mailto:saarthakgaming390@gmail.com?subject=${subject}&body=${body}`;
    try {
      window.location.href = mailto;
      setTimeout(() => {
        setState("success");
        setName(""); setEmail(""); setMessage("");
      }, 400);
    } catch (err) {
      console.error(err);
      setErrorMsg("Could not open your email client. Please email saarthakgaming390@gmail.com directly.");
      setState("error");
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-32 md:py-48 px-5 md:px-10 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] rounded-full bg-signal/[0.08] blur-[200px]" />
      </div>
      <div className="relative max-w-[1600px] mx-auto">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-8">
          / 006 — contact
        </div>
        <h2 id="contact-heading" className="font-display font-medium text-[12vw] md:text-[9vw] leading-[0.95] tracking-tight">
          LET'S MAKE<br />
          SOMETHING <span className="text-signal">QUIET</span>.
        </h2>
        <p className="mt-10 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
          Open to brand identity work, freelance design collaborations, and slow conversations about modern branding. Write below, or reach out through any channel.
        </p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Form */}
          <form onSubmit={onSubmit} className="md:col-span-7 space-y-7" noValidate>
            <div className="border-t border-border pt-5">
              <label htmlFor="contact-name" className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground block mb-3">your name</label>
              <input
                id="contact-name"
                type="text"
                required
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                autoComplete="name"
                disabled={state === "loading"}
                className="w-full bg-transparent border-0 border-b border-border/60 focus:border-signal outline-none py-3 font-display text-xl md:text-2xl tracking-tight placeholder:text-muted-foreground/40 transition-colors"
              />
            </div>
            <div className="border-t border-border pt-5">
              <label htmlFor="contact-email" className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground block mb-3">your email</label>
              <input
                id="contact-email"
                type="email"
                required
                maxLength={255}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@somewhere.com"
                autoComplete="email"
                disabled={state === "loading"}
                className="w-full bg-transparent border-0 border-b border-border/60 focus:border-signal outline-none py-3 font-display text-xl md:text-2xl tracking-tight placeholder:text-muted-foreground/40 transition-colors"
              />
            </div>
            <div className="border-t border-border pt-5">
              <label htmlFor="contact-message" className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground block mb-3">your message</label>
              <textarea
                id="contact-message"
                required
                maxLength={2000}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me what you're working on…"
                disabled={state === "loading"}
                className="w-full bg-transparent border-0 border-b border-border/60 focus:border-signal outline-none py-3 font-display text-lg md:text-xl tracking-tight placeholder:text-muted-foreground/40 resize-none transition-colors"
              />
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={state === "loading" || state === "success"}
                className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] bg-foreground text-background px-5 py-4 hover:bg-signal hover:shadow-[0_0_30px_-5px_var(--signal)] disabled:opacity-60 disabled:cursor-not-allowed transition-all"
              >
                {state === "loading" ? "Transmitting…" : state === "success" ? "Signal transmitted" : "Send message"}
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em]" aria-live="polite">
                {state === "success" && <span className="text-signal">● Signal transmitted successfully.</span>}
                {state === "error" && <span className="text-destructive">● {errorMsg ?? "Something went wrong."}</span>}
                {(state === "idle" || state === "loading") && (
                  <span className="text-muted-foreground">
                    {state === "loading" ? "Sending transmission…" : "Usually replies within 48h"}
                  </span>
                )}
              </span>
            </div>
          </form>

          {/* Channels */}
          <nav aria-label="Social channels" className="md:col-span-5 space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4 border-t border-border pt-5">
              elsewhere
            </div>
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={`${s.label}: ${s.value}`}
                className="group flex items-baseline justify-between gap-4 border-b border-border/60 py-4 hover:border-signal transition-colors"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground group-hover:text-signal transition-colors">{s.label}</span>
                <span className="font-display text-base md:text-lg tracking-tight text-foreground group-hover:text-signal transition-colors text-right truncate">
                  {s.value} <span className="opacity-60">↗</span>
                </span>
              </a>
            ))}
          </nav>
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
        <Perspective />
        <Disciplines />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}