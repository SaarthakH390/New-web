import { H as jsxRuntimeExports } from "./server-D-OX5ikh.mjs";
import { L as Link } from "./router-BLJVov7P.mjs";
import { j as motion } from "./proxy-BeK2-DkV.mjs";
import "node:async_hooks";
import "node:stream";
import "node:stream/web";
import "util";
import "crypto";
import "async_hooks";
import "stream";
const PROJECTS = [{
  id: "kyo",
  title: "KYO",
  year: "2025",
  category: "Brand Identity",
  blurb: "Enter focus. Stay in flow. KYO is the switch that helps you take control of your attention and step into your best state of work.",
  tags: ["Identity", "Brand", "Focus"],
  href: "https://www.behance.net/gallery/249820935/KYO"
}, {
  id: "ignite",
  title: "IGNITE",
  year: "2024",
  category: "Brand Identity",
  blurb: "A German dessert brand identity — premium, structured, and recognizable, built for adults with a sense of fame grounded in realism.",
  tags: ["Identity", "Logo", "Brand"],
  href: "https://www.behance.net/gallery/211579151/IGNITE-LOGO-DESIGN-German-Desert-Brand"
}, {
  id: "greenpulse",
  title: "GreenPulse",
  year: "2024",
  category: "Brand Identity",
  blurb: "An identity for a brand where technology and sustainability coexist — innovative solutions that minimize waste and promote eco-friendly practices.",
  tags: ["Identity", "Sustainable"],
  href: "https://www.behance.net/gallery/207895769/GreenPulse-Logo-Design"
}, {
  id: "street-spice",
  title: "Street Spice",
  year: "2024",
  category: "Brand Identity",
  blurb: "A vibrant fast-food identity for an authentic Mumbai street food chain — quality, authenticity, and a modern twist on the everyday.",
  tags: ["Identity", "F&B"],
  href: "https://www.behance.net/gallery/206123275/Street-Spice-Logo-Design"
}];
function Archive() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "fixed top-0 inset-x-0 z-50 mix-blend-difference", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 md:px-10 py-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "font-display text-xl font-semibold tracking-tight", children: [
        "390",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-signal", children: "." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "font-mono text-[11px] uppercase tracking-[0.25em] border border-foreground/40 px-3 py-1.5 hover:bg-foreground hover:text-background transition-colors", children: "← Return to surface" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative pt-36 pb-16 px-5 md:px-10 border-b border-border scanlines overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-20 right-0 w-[40vw] h-[40vw] rounded-full bg-signal/[0.08] blur-[140px] pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1600px] mx-auto relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/40 mb-1", children: "[ archive ]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "390 / VOL 01" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/40 mb-1", children: "[ entries ]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              PROJECTS.length,
              " transmissions"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:block", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/40 mb-1", children: "[ index ]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: "2023 — 2025" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:block text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/40 mb-1", children: "[ status ]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-signal", children: "● live feed" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.h1, { initial: {
          opacity: 0,
          y: 30,
          filter: "blur(10px)"
        }, animate: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)"
        }, transition: {
          duration: 1,
          ease: [0.22, 1, 0.36, 1]
        }, className: "font-display font-medium text-[12vw] md:text-[8vw] leading-[0.9] tracking-tight", children: [
          "ARCHIVE OF",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-stroke", children: "VISUAL SYSTEMS" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed", children: "A continuously evolving index of identities, atmospheres, and experiments. Each entry redirects externally to its full case on Behance." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative max-w-[1600px] mx-auto px-5 md:px-10 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:grid grid-cols-12 gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground border-b border-border pb-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-1", children: "#" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-3", children: "Title" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2", children: "Year" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-3", children: "Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-3 text-right", children: "Tags / Link" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children: PROJECTS.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.li, { initial: {
        opacity: 0,
        y: 20
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true,
        margin: "-50px"
      }, transition: {
        duration: 0.5,
        delay: i * 0.05
      }, className: "border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: p.href, target: "_blank", rel: "noreferrer", className: "group block py-8 md:py-10 relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-12 gap-4 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2 md:col-span-1 font-mono text-[11px] text-muted-foreground", children: String(i + 1).padStart(3, "0") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-10 md:col-span-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl md:text-5xl font-medium tracking-tight group-hover:text-signal group-hover:translate-x-2 transition-all duration-500", children: p.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:hidden mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: [
              p.category,
              " / ",
              p.year
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block col-span-2 font-mono text-[11px] text-muted-foreground", children: p.year }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block col-span-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground", children: p.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-12 md:col-span-3 flex flex-wrap md:justify-end gap-2 mt-3 md:mt-0", children: [
            p.tags.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.25em] px-2 py-1 border border-border text-muted-foreground", children: t }, t)),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.25em] px-2 py-1 bg-foreground/5 text-foreground group-hover:bg-signal group-hover:text-background transition-colors", children: "↗ Behance" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden max-h-0 group-hover:max-h-40 transition-[max-height] duration-700 ease-out", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-2xl text-sm md:text-base text-muted-foreground leading-relaxed", children: p.blurb }) })
      ] }) }, p.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-20 mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-t border-border pt-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground", children: "[ end of archive — vol 01 ]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "font-mono text-[11px] uppercase tracking-[0.25em] border border-foreground/30 px-4 py-3 hover:bg-foreground hover:text-background transition-colors", children: "← Return to transmission" })
      ] })
    ] })
  ] });
}
export {
  Archive as component
};
