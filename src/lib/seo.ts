import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";

/**
 * The metadata contract every page in this app goes through.
 *
 * The audit that produced this rebuild found the old site reusing the business
 * name as the <title> on page after page, so the rules below are enforced in
 * code rather than left to discipline:
 *
 *   - `title` and `description` are required, non-empty, and unique per page.
 *   - `title` must name the location (default "Baton Rouge") unless the page
 *     opts out with `local: false` — legal pages, mostly.
 *   - `path` is required so every page emits its own canonical URL.
 *
 * Hard violations throw during `next build`; soft ones (length) warn. The
 * `npm run seo:audit` script re-checks the same rules across the whole route
 * tree and additionally catches pages that never called this function at all.
 */
export type PageSeo = {
  /** Full <title> minus the brand suffix. Lead with the service, then the city. */
  title: string;
  /** 70–165 chars. Search intent first: service + location + a concrete detail. */
  description: string;
  /** Route path, leading slash, no trailing slash. Becomes the canonical URL. */
  path: string;
  /** Absolute or root-relative OG image. Falls back to the site default. */
  image?: string;
  /** Set false on pages where naming the city would be nonsense (legal, 404). */
  local?: boolean;
  /** Keep out of the index — thin or utility pages only. */
  noIndex?: boolean;
};

const DEFAULT_OG_IMAGE = "/og-default.jpg";
const LOCATION_TOKENS = ["baton rouge", "lsu"];

const DESC_MIN = 70;
const DESC_MAX = 165;

function assertSeo(seo: PageSeo): void {
  const where = seo.path || "(unknown path)";

  if (!seo.title?.trim()) throw new Error(`[seo] ${where}: title is required.`);
  if (!seo.description?.trim()) throw new Error(`[seo] ${where}: description is required.`);
  if (!seo.path?.startsWith("/")) throw new Error(`[seo] ${where}: path must start with "/".`);
  if (seo.path.length > 1 && seo.path.endsWith("/")) {
    throw new Error(`[seo] ${where}: path must not end with "/" — canonical URLs are slash-free.`);
  }
  if (seo.title.trim() === SITE_NAME) {
    throw new Error(`[seo] ${where}: title is just the business name. Name the service and the city.`);
  }

  const local = seo.local ?? true;
  if (local && !LOCATION_TOKENS.some((t) => seo.title.toLowerCase().includes(t))) {
    throw new Error(
      `[seo] ${where}: title "${seo.title}" names no location. Add "Baton Rouge" (or set local: false).`
    );
  }

  // Soft rules — a warning, not a build break, so copy edits are never blocked.
  const len = seo.description.trim().length;
  if (len < DESC_MIN || len > DESC_MAX) {
    console.warn(`[seo] ${where}: description is ${len} chars (aim for ${DESC_MIN}–${DESC_MAX}).`);
  }
}

/**
 * Build a page's Metadata. Every `page.tsx` in this app must export either
 * `metadata = pageMetadata({...})` or a `generateMetadata` that returns it.
 */
export function pageMetadata(seo: PageSeo): Metadata {
  assertSeo(seo);

  const url = `${SITE_URL}${seo.path === "/" ? "" : seo.path}`;
  const image = seo.image ?? DEFAULT_OG_IMAGE;

  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: seo.path },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      title: seo.title,
      description: seo.description,
      locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: seo.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [image],
    },
    ...(seo.noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
