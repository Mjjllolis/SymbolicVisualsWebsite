import Link from "next/link";
import { primaryNav, utilityNav } from "@/lib/nav";
import {
  ADDRESS_LINE,
  NAP,
  OWNER_NAME,
  SERVICE_AREAS,
  SITE_NAME,
  SITE_TAGLINE,
  SOCIAL,
} from "@/lib/site";

/**
 * The footer carries the full NAP block on every page — one of the audit's
 * flat-out-missing items. The strings come from lib/site.ts so they match the
 * Google Business Profile character for character; do not retype them here.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
        {/* NAP */}
        <div className="md:col-span-2">
          <p className="font-serif text-xl">{SITE_NAME}</p>
          <p className="mt-1 text-sm text-muted">
            {SITE_TAGLINE} — {OWNER_NAME}
          </p>

          <address className="mt-5 space-y-1 text-sm not-italic text-foreground/80">
            <p>{NAP.streetAddress}</p>
            <p>
              {NAP.addressLocality}, {NAP.addressRegion} {NAP.postalCode}
            </p>
            {NAP.telephone ? (
              <p>
                <a href={`tel:${NAP.telephone.replace(/[^\d+]/g, "")}`} className="hover:text-accent">
                  {NAP.telephone}
                </a>
              </p>
            ) : null}
            <p>
              <a href={`mailto:${NAP.email}`} className="hover:text-accent">
                {NAP.email}
              </a>
            </p>
          </address>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
            Photography and videography in {SERVICE_AREAS.slice(0, 5).join(", ")} and the
            surrounding areas.
          </p>

          <div className="mt-5 flex gap-4 text-sm">
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              Instagram
            </a>
            <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              Facebook
            </a>
          </div>
        </div>

        {/* Sitemap columns */}
        <nav aria-label="Footer">
          <p className="eyebrow mb-4">Explore</p>
          <ul className="space-y-2 text-sm">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-foreground/80 hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
            {utilityNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-foreground/80 hover:text-accent"
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <p className="eyebrow mb-4">Services</p>
          <ul className="space-y-2 text-sm">
            {(primaryNav.find((n) => n.href === "/pricing")?.children ?? []).map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="text-foreground/80 hover:text-accent">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} {SITE_NAME}. All rights reserved.
          </p>
          <p>{ADDRESS_LINE}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
