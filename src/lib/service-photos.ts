// Which photographs lead each service page and its card on /pricing. Services
// with no library photos yet (branding, headshots, real estate…) fall back to
// the hero photo set in lib/pricing.ts.

import type { Photo } from "./portfolio";
import { pic, type LibraryId } from "./library";
import { getService } from "./pricing";

const MAP: Record<string, LibraryId[]> = {
  weddings: ["wedding-marissa-x-dylan-1", "wedding-averetts-2", "bridal-victorias-3"],
  "senior-portraits": ["senior-isabelles-1", "senior-enlows-1", "senior-thus-1"],
  portraits: ["engagement-malynns-1", "family-lydias-family-1", "engagement-teagans-2"],
};

/** Photos for a service, best first. Always at least one when the service has a hero. */
export function servicePhotos(slug: string): Photo[] {
  const lib = (MAP[slug] ?? []).map(pic);
  const hero = getService(slug)?.hero;
  if (lib.length) return lib;
  return hero ? [hero] : [];
}
