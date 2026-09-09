// The site's information architecture, in one place. The header, the footer and
// the XML sitemap all read from this — so a page that exists is linked, and a
// page that is linked exists.

export type NavItem = { label: string; href: string; children?: NavItem[]; external?: boolean };

import { services } from "./pricing";
import { galleries } from "./portfolio";
import { CLIENT_GALLERY_URL, STUDIO_RENTAL_URL } from "./site";

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Portfolio",
    href: "/portfolio",
    children: galleries.map((g) => ({ label: g.label, href: `/portfolio/${g.slug}` })),
  },
  {
    label: "Services & Pricing",
    href: "/pricing",
    children: services.map((s) => ({ label: s.navLabel, href: `/pricing/${s.slug}` })),
  },
  { label: "LSU Graduation", href: "/lsu-graduation-photos" },
  { label: "Studio Rental", href: "/studio-rental" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export const utilityNav: NavItem[] = [
  { label: "Client Galleries", href: "/client-galleries" },
  { label: "Rent The Studio", href: STUDIO_RENTAL_URL, external: true },
];
