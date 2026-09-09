// Single source of truth for NAP, brand strings and outbound links.
//
// NAP (Name / Address / Phone) is the load-bearing part: these exact strings
// must match the Google Business Profile and Facebook page character for
// character, or local ranking suffers. Change them here and nowhere else —
// the footer, contact page, LocalBusiness schema and every email all read from
// this file.

export const SITE_URL = "https://www.symbolicvisuals.com";
export const SITE_NAME = "Symbolic Visuals";
export const OWNER_NAME = "Mishawn Lolis";

/** Used as the default OG/description tail and in the footer. */
export const SITE_TAGLINE = "Baton Rouge Photographer & Videographer";

export const SITE_DESCRIPTION =
  "Symbolic Visuals is a Baton Rouge photography and video studio led by Mishawn Lolis — weddings, senior portraits, LSU graduation photos, events, branding content, headshots and real estate media, shot in and around Baton Rouge, LA.";

// --- NAP -------------------------------------------------------------------

type Nap = {
  name: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
  /** Empty until the Google Business Profile number is copied in; see below. */
  telephone: string;
  email: string;
};

export const NAP: Nap = {
  name: "Symbolic Visuals",
  streetAddress: "7931 Picardy Ave, Suite A",
  addressLocality: "Baton Rouge",
  addressRegion: "LA",
  postalCode: "70809",
  addressCountry: "US",
  // TODO(launch): the current Pixieset site publishes no phone number anywhere.
  // Google Business Profile almost certainly has one — copy it here in the exact
  // format GBP shows it, then this flows into schema, the footer and the contact
  // page automatically. Left empty on purpose: an invented number is worse than
  // a missing one, and every consumer below omits the field when it is blank.
  telephone: "",
  email: "contact@symbolicvisuals.com",
};

/** One-line address for footers and inline copy. */
export const ADDRESS_LINE = `${NAP.streetAddress}, ${NAP.addressLocality}, ${NAP.addressRegion} ${NAP.postalCode}`;

/** Studio coordinates (7931 Picardy Ave) — powers schema geo + the map embed. */
export const GEO = { latitude: 30.3907, longitude: -91.0736 } as const;

/** Rendered into LocalBusiness openingHoursSpecification. By appointment only. */
export const HOURS = [
  { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "19:00" },
  { days: ["Saturday"], opens: "09:00", closes: "20:00" },
] as const;

// --- Service area ----------------------------------------------------------
// Named in body copy and in schema `areaServed`. Keep these to places sessions
// are genuinely shot in — invented service areas read as spam to both Google
// and to clients.

export const SERVICE_AREAS = [
  "Baton Rouge",
  "LSU campus",
  "Downtown Baton Rouge",
  "Zachary",
  "Prairieville",
  "Gonzales",
  "Denham Springs",
  "New Orleans",
] as const;

// --- Outbound --------------------------------------------------------------

export const SOCIAL = {
  instagram: "https://www.instagram.com/symbolicvisuals",
  facebook: "https://www.facebook.com/symbolicvisuals",
} as const;

/** Instagram handle without the @, for the feed component and captions. */
export const INSTAGRAM_HANDLE = "symbolicvisuals";

/** Peerspace listing for the Picardy Ave studio. */
export const STUDIO_RENTAL_URL = "http://peerspace.com/l/symbolicvisuals";

/**
 * Where delivered client galleries live. Today this is still Pixieset's gallery
 * product (which is staying — only the marketing site is migrating). Point it at
 * the portal's gallery route instead once delivery moves in-house.
 */
export const CLIENT_GALLERY_URL = "https://symbolicvisuals.pixieset.com";

/** The client portal (separate Next app, symbolicvisuals-projects). */
export const PORTAL_URL = "https://projects.symbolicvisuals.com/portal";

// --- Analytics -------------------------------------------------------------
// Set NEXT_PUBLIC_GA_ID in .env.local to switch GA4 on. Left unset, the
// analytics component renders nothing at all — no wasted bytes in development.
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
