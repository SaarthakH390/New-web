import { SITE } from "@/data/site";
import type { PortfolioProject } from "@/data/projects";
import type { ServiceDetail } from "@/data/services";

export interface PageHeadOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "profile" | "article";
  noIndex?: boolean;
  jsonLd?: Record<string, unknown>[];
}

export function canonicalUrl(path: string): string {
  const normalized = path === "/" ? "/" : path.replace(/\/+$/, "");
  return `${SITE.domain}${normalized}`;
}

export function createPageHead({
  title,
  description,
  path,
  image = SITE.ogImage,
  type = "website",
  noIndex = false,
  jsonLd = [],
}: PageHeadOptions) {
  const url = canonicalUrl(path);

  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    {
      name: "robots",
      content: noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
    },
    { property: "og:site_name", content: `${SITE.brand} — ${SITE.owner}` },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:locale", content: "en_IN" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];

  const links = [{ rel: "canonical", href: url }];

  const scripts = jsonLd.map((schema) => ({
    type: "application/ld+json",
    children: JSON.stringify(schema),
  }));

  return { meta, links, scripts };
}

export function getPersonSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE.domain}/#person`,
    name: SITE.owner,
    alternateName: SITE.brand,
    jobTitle: SITE.role,
    description:
      "Saarthak Humbe (390) is a Graphic Designer based in Mumbai, India, studying Communication Design (B.Des) at ISDI, Atlas SkillTech University, working across brand identity, logo design, packaging, and poster design.",
    url: `${SITE.domain}/`,
    image: SITE.portrait.src,
    email: `mailto:${SITE.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.state,
      addressCountry: "IN",
    },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: SITE.education.institution,
    },
    knowsAbout: [
      "Brand Identity",
      "Logo Design",
      "Graphic Design",
      "Packaging Design",
      "Poster Design",
      "Visual Communication",
      "Photography",
    ],
    sameAs: [
      "https://www.behance.net/saarthagaming",
      "https://www.instagram.com/saarthak.design/",
      "https://linkedin.com/in/saarthak-humbe-4662253a0",
      "https://www.youtube.com/channel/UCP7JoU8EVxl6XAF-ILGunSA",
      SITE.github,
    ],
  };
}

export function getWebSiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.domain}/#website`,
    name: `${SITE.brand} — ${SITE.owner}`,
    alternateName: SITE.brand,
    url: `${SITE.domain}/`,
    inLanguage: "en-IN",
    author: { "@id": `${SITE.domain}/#person` },
  };
}

export function getPortfolioListSchema(
  projects: readonly PortfolioProject[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Selected Brand Identity & Graphic Design Work — 390",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        description: project.summary,
        genre: project.category,
        dateCreated: project.year,
        url: project.behanceUrl,
        image: project.image,
        creator: { "@id": `${SITE.domain}/#person` },
      },
    })),
  };
}

export function getServiceSchema(service: ServiceDetail): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: canonicalUrl(service.route),
    provider: { "@id": `${SITE.domain}/#person` },
    areaServed: {
      "@type": "City",
      name: "Mumbai",
      containedInPlace: {
        "@type": "Country",
        name: "India",
      },
    },
  };

  if (service.slug === "brand-identity") {
    schema.offers = {
      "@type": "Offer",
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: 11000,
        priceCurrency: "INR",
      },
      availability: "https://schema.org/InStock",
    };
  }

  return schema;
}
