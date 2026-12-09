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
  const label = "text-[11px] font-medium uppercase tracking-[0.28em] text-sage";
  const link = "text-sand/80 transition-colors hover:text-background";

  return (
    <footer className="bg-espresso text-sand">
      <div className="mx-auto max-w-6xl px-6 pt-20 sm:px-10">
        <div className="flex flex-col gap-8 border-b border-sand/15 pb-14 md:flex-row md:items-end md:justify-between">
          <p className="max-w-2xl font-serif text-4xl leading-tight text-background sm:text-5xl">
            Honest, beautiful photographs <em className="text-sand">of the days that matter.</em>
          </p>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-sienna px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-background hover:text-espresso md:self-auto"
          >
            Check your date <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-4">
          {/* NAP */}
          <div className="md:col-span-2">
            <p className="font-serif text-2xl text-background">{SITE_NAME}</p>
            <p className="mt-1 text-sm text-sand/70">
              {SITE_TAGLINE} — {OWNER_NAME}
            </p>

            <address className="mt-6 space-y-1 text-sm not-italic text-sand/85">
              <p>{NAP.streetAddress}</p>
              <p>
                {NAP.addressLocality}, {NAP.addressRegion} {NAP.postalCode}
              </p>
              {NAP.telephone ? (
                <p>
                  <a href={`tel:${NAP.telephone.replace(/[^\d+]/g, "")}`} className={link}>
                    {NAP.telephone}
                  </a>
                </p>
              ) : null}
              <p>
                <a href={`mailto:${NAP.email}`} className={link}>
                  {NAP.email}
                </a>
              </p>
            </address>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-sand/60">
              Photography and videography in {SERVICE_AREAS.slice(0, 5).join(", ")} and the
              surrounding areas.
            </p>

            <div className="mt-6 flex gap-5 text-sm">
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className={link}>
                Instagram
              </a>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className={link}>
                Facebook
              </a>
            </div>
          </div>

          {/* Sitemap columns */}
          <nav aria-label="Footer">
            <p className={`${label} mb-5`}>Explore</p>
            <ul className="space-y-2.5 text-sm">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
              {utilityNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={link}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <p className={`${label} mb-5`}>Services</p>
            <ul className="space-y-2.5 text-sm">
              {(primaryNav.find((n) => n.href === "/pricing")?.children ?? []).map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className={link}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-sand/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-sand/55 sm:flex-row sm:items-center sm:justify-between sm:px-10">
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
