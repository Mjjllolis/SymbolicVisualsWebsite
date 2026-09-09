// JSON-LD builders. Every schema on the site is produced here so the NAP inside
// structured data can never drift from src/lib/site.ts (and therefore from the
// Google Business Profile listing).
//
// Emit them with <JsonLd data={...} /> from @/components/JsonLd.

import {
  ADDRESS_LINE,
  GEO,
  HOURS,
  NAP,
  OWNER_NAME,
  SERVICE_AREAS,
  SITE_NAME,
  SITE_URL,
  SOCIAL,
} from "./site";
import type { Faq } from "./faqs";

type Json = Record<string, unknown>;

/** Drop empty strings/arrays so we never publish a blank telephone or sameAs. */
function compact(obj: Json): Json {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => {
      if (v == null || v === "") return false;
      if (Array.isArray(v) && v.length === 0) return false;
      return true;
    })
  );
}

const ORG_ID = `${SITE_URL}/#business`;

/**
 * The sitewide LocalBusiness node, emitted once from the root layout.
 *
 * schema.org has no "Photographer" type, so this is a LocalBusiness +
 * ProfessionalService with `additionalType` pointing at the occupation — the
 * shape Google actually reads for photography studios.
 */
export function localBusinessSchema(): Json {
  return compact({
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": ORG_ID,
    additionalType: "https://en.wikipedia.org/wiki/Photographer",
    name: NAP.name,
    description:
      "Photography and videography studio in Baton Rouge, Louisiana — weddings, senior portraits, LSU graduation photos, events, branding content, headshots and real estate media.",
    url: SITE_URL,
    telephone: NAP.telephone,
    email: NAP.email,
    image: `${SITE_URL}/og-default.jpg`,
    logo: `${SITE_URL}/logo.png`,
    priceRange: "$$",
    currenciesAccepted: "USD",
    address: {
      "@type": "PostalAddress",
      streetAddress: NAP.streetAddress,
      addressLocality: NAP.addressLocality,
      addressRegion: NAP.addressRegion,
      postalCode: NAP.postalCode,
      addressCountry: NAP.addressCountry,
    },
    geo: { "@type": "GeoCoordinates", latitude: GEO.latitude, longitude: GEO.longitude },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_LINE)}`,
    areaServed: SERVICE_AREAS.map((name) => ({ "@type": "Place", name })),
    founder: { "@type": "Person", name: OWNER_NAME },
    sameAs: [SOCIAL.instagram, SOCIAL.facebook],
    openingHoursSpecification: HOURS.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
  });
}

/** Mishawn as a named entity, linked to the business. Helps knowledge-panel matching. */
export function personSchema(): Json {
  return compact({
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#owner`,
    name: OWNER_NAME,
    jobTitle: "Photographer & Videographer",
    worksFor: { "@id": ORG_ID },
    url: SITE_URL,
    sameAs: [SOCIAL.instagram, SOCIAL.facebook],
  });
}

export type ServiceSchemaArgs = {
  /** e.g. "Wedding Photography" — no city, `areaServed` carries that. */
  name: string;
  description: string;
  /** Route path, leading slash. */
  path: string;
  /** Lowest package price in USD. Omit if the service is quote-only. */
  priceFrom?: number;
  /** Individual packages, rendered as an OfferCatalog. */
  offers?: { name: string; price?: number; description?: string }[];
};

/** Goes on every pricing page. `offers` mirrors the package cards on screen. */
export function serviceSchema(args: ServiceSchemaArgs): Json {
  const { name, description, path, priceFrom, offers } = args;

  return compact({
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    description,
    serviceType: name,
    url: `${SITE_URL}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: SERVICE_AREAS.map((n) => ({ "@type": "Place", name: n })),
    ...(priceFrom
      ? {
          offers: compact({
            "@type": "Offer",
            priceCurrency: "USD",
            price: priceFrom,
            url: `${SITE_URL}${path}`,
            availability: "https://schema.org/InStock",
          }),
        }
      : {}),
    ...(offers?.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${name} packages`,
            itemListElement: offers.map((o) =>
              compact({
                "@type": "Offer",
                name: o.name,
                description: o.description ?? "",
                ...(o.price ? { price: o.price, priceCurrency: "USD" } : {}),
              })
            ),
          },
        }
      : {}),
  });
}

/** FAQPage. Only emit it where the same questions are visible on the page. */
export function faqPageSchema(faqs: readonly Faq[], path: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** Breadcrumbs for anything below the top level. */
export function breadcrumbSchema(trail: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === "/" ? "" : c.path}`,
    })),
  };
}

/** Portfolio galleries — gives Google image context beyond the alt text. */
export function imageGallerySchema(args: {
  name: string;
  description: string;
  path: string;
  images: { src: string; alt: string }[];
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${SITE_URL}${args.path}#gallery`,
    name: args.name,
    description: args.description,
    url: `${SITE_URL}${args.path}`,
    author: { "@id": `${SITE_URL}/#owner` },
    associatedMedia: args.images.map((img) => ({
      "@type": "ImageObject",
      contentUrl: img.src,
      caption: img.alt,
      creator: { "@id": `${SITE_URL}/#owner` },
      creditText: SITE_NAME,
      copyrightNotice: `© ${SITE_NAME}`,
    })),
  };
}
