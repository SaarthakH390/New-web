export type ServiceSlug =
  | "brand-identity"
  | "logo-design"
  | "packaging-design"
  | "poster-design";

export interface ServiceDetail {
  slug: ServiceSlug;
  route: `/services/${ServiceSlug}`;
  index: string;
  title: string;
  shortTitle: string;
  pricingLabel: string;
  pricingNote: string;
  headline: string;
  intro: string;
  audience: string;
  involves: readonly string[];
  deliverables: readonly string[];
  approach: readonly { title: string; detail: string }[];
  relatedProjectIds: readonly string[];
  relatedServiceSlugs: readonly ServiceSlug[];
  metaTitle: string;
  metaDescription: string;
}

export const SERVICES: readonly ServiceDetail[] = [
  {
    slug: "brand-identity",
    route: "/services/brand-identity",
    index: "01",
    title: "Brand Identity Design",
    shortTitle: "Brand Identity",
    pricingLabel: "Starting at ₹11,000",
    pricingNote:
      "₹11,000 is a starting point for foundational identity systems. Final pricing depends on project scope, deliverables, and timeline.",
    headline: "Cohesive visual systems built for clarity and longevity.",
    intro:
      "A brand identity is more than a standalone mark. It is the visual language—typography, colour, layout rhythm, and graphic rules—that allows a business, creator, or personal brand to look unmistakable wherever it appears.",
    audience:
      "Ideal for small businesses, emerging personal brands, content creators, and independent studios in Mumbai and beyond.",
    involves: [
      "Visual research and positioning clarity around what makes your brand distinct.",
      "Primary and secondary logo construction with clear usage rules.",
      "Curated typography hierarchy paired for digital and print legibility.",
      "Intentional colour palette with contrast and application guidance.",
      "Core graphic language, stationery or social templates, and a practical brand guide.",
    ],
    deliverables: [
      "Primary & secondary logo suite (SVG, PNG, PDF)",
      "Typography & colour system specification",
      "Brand identity guidelines document",
      "Starter application assets (social or print essentials)",
    ],
    approach: [
      {
        title: "01 / Context & Direction",
        detail:
          "Understanding what you are building, who it speaks to, and what visual territory feels honest rather than trendy.",
      },
      {
        title: "02 / Visual Exploration",
        detail:
          "Exploring typographic structures, form language, and restrained colour directions before narrowing down.",
      },
      {
        title: "03 / System Refinement",
        detail:
          "Testing the identity across real scales—from small profile avatars to full layouts—so every component holds together.",
      },
    ],
    relatedProjectIds: ["kyo", "ignite", "street-spice"],
    relatedServiceSlugs: ["logo-design", "packaging-design"],
    metaTitle: "Brand Identity Design Mumbai — 390 / Saarthak Humbe",
    metaDescription:
      "Brand identity design by Saarthak Humbe (390) in Mumbai, India. Complete visual systems, typography, colour, and brand guidelines starting at ₹11,000.",
  },
  {
    slug: "logo-design",
    route: "/services/logo-design",
    index: "02",
    title: "Logo Design",
    shortTitle: "Logo Design",
    pricingLabel: "Enquire for pricing",
    pricingNote:
      "Quoted individually based on complexity, exploration depth, and usage requirements.",
    headline: "Distinctive wordmarks and symbols engineered to work at any scale.",
    intro:
      "Whether launching a new venture or sharpening an existing presence, a strong logo gives your work a clear anchor. Every mark is designed to remain crisp from a tiny favicon to large-format print.",
    audience:
      "Well-suited for founders, local businesses, creators, and products seeking a focused mark without needing a full multi-touchpoint identity system.",
    involves: [
      "Concept exploration grounded in geometry, typography, and brand character.",
      "Custom wordmark lettering or bespoke symbol design.",
      "Optical balancing for legibility across light, dark, and monochrome backgrounds.",
      "Responsive variations (primary lockup, compact icon, horizontal/stacked).",
    ],
    deliverables: [
      "Master vector artwork (SVG, EPS, PDF)",
      "High-resolution exports for web and print (PNG)",
      "Light, dark, and monochrome colour variants",
      "Clear-space and minimum-size reference sheet",
    ],
    approach: [
      {
        title: "01 / Form & Meaning",
        detail:
          "Identifying a simple visual idea that feels specific to your subject without relying on decorative clutter.",
      },
      {
        title: "02 / Optical Craft",
        detail:
          "Refining curves, stroke weights, and spacing by eye so the mark reads cleanly at every size.",
      },
      {
        title: "03 / Practical Handoff",
        detail:
          "Delivering organized vector and raster files ready for web, packaging, and print production.",
      },
    ],
    relatedProjectIds: ["ignite", "greenpulse", "street-spice"],
    relatedServiceSlugs: ["brand-identity", "packaging-design"],
    metaTitle: "Logo Design Mumbai — 390 / Saarthak Humbe",
    metaDescription:
      "Custom logo design by Saarthak Humbe (390), Graphic Designer in Mumbai. Scalable wordmarks, symbols, and clean visual marks. Enquire for pricing.",
  },
  {
    slug: "packaging-design",
    route: "/services/packaging-design",
    index: "03",
    title: "Packaging Design",
    shortTitle: "Packaging Design",
    pricingLabel: "Enquire for pricing",
    pricingNote:
      "Quoted based on SKU count, structural format, and print preparation requirements.",
    headline: "Tactile product presentation designed for shelf clarity and memory.",
    intro:
      "Packaging is often the first physical interaction someone has with a brand. Thoughtful typography, clear hierarchy, and considered layout turn everyday containers, boxes, and labels into memorable objects.",
    audience:
      "Designed for independent food & beverage brands, consumer goods, skincare, and small-batch products.",
    involves: [
      "Surface hierarchy balancing brand expression with clear product information.",
      "Label, sleeve, pouch, or box artwork mapped accurately to printer dielines.",
      "Typography and colour choices suited to physical substrates and finishes.",
      "Consistent system planning if your product spans multiple variants or flavours.",
    ],
    deliverables: [
      "Print-ready artwork aligned to your supplied dieline",
      "Typography and colour specifications for print production",
      "Multi-SKU variant adaptation (where scoped)",
      "Digital presentation visuals for previewing the layout",
    ],
    approach: [
      {
        title: "01 / Shelf & Hand",
        detail:
          "Designing for both distance recognition and close-up readability when someone picks up the product.",
      },
      {
        title: "02 / Structural Alignment",
        detail:
          "Working directly with printer dielines, folds, bleeds, and safe zones to avoid production surprises.",
      },
      {
        title: "03 / Print-Ready Precision",
        detail:
          "Preparing clean, properly layered files with CMYK/spot colour discipline ready for press.",
      },
    ],
    relatedProjectIds: ["street-spice", "ignite"],
    relatedServiceSlugs: ["brand-identity", "logo-design"],
    metaTitle: "Packaging Design Mumbai — 390 / Saarthak Humbe",
    metaDescription:
      "Packaging design services in Mumbai by Saarthak Humbe (390). Thoughtful label, box, and product typography built for physical presence. Enquire for pricing.",
  },
  {
    slug: "poster-design",
    route: "/services/poster-design",
    index: "04",
    title: "Poster Design",
    shortTitle: "Poster Design",
    pricingLabel: "Enquire for pricing",
    pricingNote:
      "Quoted based on format count, print/digital adaptations, and campaign scope.",
    headline: "Editorial and typographic posters with strong rhythm and visual voice.",
    intro:
      "Rooted in Swiss typographic structure and contemporary visual experimentation, poster design brings focus to events, cultural initiatives, music releases, and brand announcements.",
    audience:
      "Suitable for independent musicians, cultural events, exhibitions, college festivals, creators, and brand launches.",
    involves: [
      "Expressive typographic composition with clear reading order.",
      "Grid-driven balance between headline, imagery, and event metadata.",
      "Custom visual treatments tailored to print and social media dimensions.",
      "Print-ready CMYK preparation alongside crisp digital adaptations.",
    ],
    deliverables: [
      "High-resolution print-ready PDF (with bleed and crop marks)",
      "Digital and social format adaptations (where scoped)",
      "Consistent visual direction across series posters (if applicable)",
    ],
    approach: [
      {
        title: "01 / Hierarchy First",
        detail:
          "Ensuring the core message, date, and visual hook register immediately from across a room or feed.",
      },
      {
        title: "02 / Grid & Tension",
        detail:
          "Using disciplined typographic grids and deliberate contrast to create energy without visual noise.",
      },
      {
        title: "03 / Format Translation",
        detail:
          "Adapting the composition cleanly between physical poster ratios and digital screens.",
      },
    ],
    relatedProjectIds: [],
    relatedServiceSlugs: ["brand-identity", "logo-design"],
    metaTitle: "Poster Design Mumbai — 390 / Saarthak Humbe",
    metaDescription:
      "Poster design by Saarthak Humbe (390) in Mumbai, India. Typographic, editorial, and event posters for print and digital formats. Enquire for pricing.",
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
