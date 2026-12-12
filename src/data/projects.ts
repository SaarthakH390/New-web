export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  behanceUrl: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  featured: boolean;
  aspectClass: string;
}

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: "kyo",
    index: "01",
    title: "KYO",
    category: "Brand Identity",
    year: "2025",
    summary:
      "Enter focus. Stay in flow. A calm, structured identity system built around clarity of attention and purposeful daily work.",
    behanceUrl: "https://www.behance.net/gallery/249820935/KYO",
    image: "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779429934/Artboard_6_k9vipm.webp",
    imageAlt: "KYO brand identity visual presentation by Saarthak Humbe",
    width: 1400,
    height: 1050,
    featured: true,
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "ignite",
    index: "02",
    title: "IGNITE",
    category: "Brand Identity",
    year: "2024",
    summary:
      "Logo and brand identity exploration for a German dessert brand — structured, distinctive, and grounded in contemporary restraint.",
    behanceUrl: "https://www.behance.net/gallery/211579151/IGNITE-LOGO-DESIGN-German-Desert-Brand",
    image:
      "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779429901/a228b6211579151.6725b90f2853f_wd8jrf.webp",
    imageAlt: "IGNITE German dessert brand logo and identity system by Saarthak Humbe",
    width: 1400,
    height: 1050,
    featured: true,
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "greenpulse",
    index: "03",
    title: "GreenPulse",
    category: "Brand Identity",
    year: "2024",
    summary:
      "Visual identity exploring the intersection of technology and sustainability — designed around clean geometry and resource-conscious clarity.",
    behanceUrl: "https://www.behance.net/gallery/207895769/GreenPulse-Logo-Design",
    image:
      "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779429910/13745d207895769.66e5506392610_rv8r0v.webp",
    imageAlt: "GreenPulse logo and brand identity design by Saarthak Humbe",
    width: 1400,
    height: 1050,
    featured: false,
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "street-spice",
    index: "04",
    title: "Street Spice",
    category: "Brand Identity",
    year: "2024",
    summary:
      "An energetic fast-food identity inspired by Mumbai street food culture — pairing warmth and everyday authenticity with modern type.",
    behanceUrl: "https://www.behance.net/gallery/206123275/Street-Spice-Logo-Design",
    image:
      "https://res.cloudinary.com/dejsjr4bq/image/upload/v1779429928/4d0b91206123275.66c700aee1c6b_afb1dh.webp",
    imageAlt: "Street Spice fast-food brand identity by Saarthak Humbe",
    width: 1400,
    height: 1050,
    featured: true,
    aspectClass: "aspect-[16/11]",
  },
];

// Homepage strictly showcases KYO, IGNITE, and Street Spice (in that order).
export const FEATURED_PROJECTS = PORTFOLIO_PROJECTS.filter((project) => project.featured);
