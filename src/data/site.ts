export interface NavItem {
  label: string;
  to: "/work" | "/about" | "/photography" | "/services" | "/contact";
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const SITE = {
  brand: "390",
  brandOriginNote:
    "390 began as a random number that grew into an ongoing creative identity — representing an evolving individual design practice rather than a traditional agency.",
  owner: "Saarthak Humbe",
  role: "Graphic Designer",
  location: {
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    display: "Mumbai, India",
    full: "Mumbai, Maharashtra, India",
  },
  education: {
    degree: "Bachelor of Design (B.Des)",
    specialization: "Communication Design",
    year: "First Year",
    institution: "ISDI, Atlas SkillTech University",
    expectedGraduation: "2030",
  },
  domain: "https://390ai.vercel.app",
  email: "saarthak.design@gmail.com",
  availability: "Currently available for select projects.",
  portrait: {
    src: "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779430843/PFP_2_2-min_so9h9o.webp",
    alt: "Portrait of Saarthak Humbe, graphic designer based in Mumbai",
    width: 1024,
    height: 1280,
  },
  ogImage: "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779430843/PFP_2_2-min_so9h9o.webp",
  github: "https://github.com/SaarthakH390/active-web",
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Photography", to: "/photography" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    label: "Behance",
    handle: "behance.net/saarthagaming",
    href: "https://www.behance.net/saarthagaming",
  },
  {
    label: "Instagram",
    handle: "@saarthak.design",
    href: "https://www.instagram.com/saarthak.design/",
  },
  {
    label: "LinkedIn",
    handle: "in/saarthak-humbe",
    href: "https://linkedin.com/in/saarthak-humbe-4662253a0",
  },
  {
    label: "YouTube",
    handle: "youtube.com/@390",
    href: "https://www.youtube.com/channel/UCP7JoU8EVxl6XAF-ILGunSA",
  },
];

export const EXPERTISE_DISCIPLINES = [
  {
    name: "Brand Identity",
    note: "Visual systems, typography, colour direction, and brand guidelines.",
    href: "/services/brand-identity" as const,
  },
  {
    name: "Logo Design",
    note: "Distinctive wordmarks, symbols, and scalable mark construction.",
    href: "/services/logo-design" as const,
  },
  {
    name: "Graphic Design",
    note: "Editorial layouts, print collateral, and visual communication.",
    href: "/services" as const,
  },
  {
    name: "Packaging Design",
    note: "Tactile shelf presence, dieline graphics, and product typography.",
    href: "/services/packaging-design" as const,
  },
  {
    name: "Poster Design",
    note: "Typographic compositions, cultural prints, and event visuals.",
    href: "/services/poster-design" as const,
  },
  {
    name: "Visual Communication",
    note: "Cohesive storytelling across digital and physical formats.",
    href: "/services" as const,
  },
] as const;

export const CREATIVE_INTERESTS = [
  "Photography",
  "Visual storytelling",
  "Graphic design",
  "Music",
  "Creative experimentation",
  "Technology and digital creativity",
] as const;
