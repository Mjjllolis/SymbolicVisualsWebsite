import Link from "next/link";
import type { PkgGroup } from "@/lib/pricing";

/**
 * Package cards. Reads straight from lib/pricing.ts — no prices are written in
 * this file, so a rate change never means touching a component.
 */
export function PricingGroups({ groups }: { groups: PkgGroup[] }) {
  return (
    <div className="space-y-16">
      {groups.map((group) => (
        <div key={group.title}>
          <h3 className="font-serif text-2xl">{group.title}</h3>
          {group.intro ? (
            <p className="mt-2 max-w-prose text-muted">{group.intro}</p>
          ) : null}

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {group.packages.map((pkg) => (
              <article
                key={pkg.name}
                className={`flex flex-col rounded-2xl border bg-surface p-6 ${
                  pkg.featured ? "border-accent shadow-[0_0_0_1px_var(--accent)]" : "border-border"
                }`}
              >
                {pkg.featured ? (
                  <p className="eyebrow mb-2">Most booked</p>
                ) : null}
                <h4 className="font-serif text-xl">{pkg.name}</h4>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-accent">
                  {pkg.priceLabel}
                </p>
                {pkg.tagline ? (
                  <p className="mt-3 text-sm leading-relaxed text-muted">{pkg.tagline}</p>
                ) : null}

                <ul className="mt-5 space-y-2 text-sm text-foreground/85">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex gap-2">
                      <span aria-hidden="true" className="mt-[0.45em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="mt-6 inline-block rounded-full bg-foreground px-5 py-2.5 text-center text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Check availability
                </Link>
              </article>
            ))}
          </div>

          {group.addOns?.length ? (
            <div className="mt-6 rounded-xl border border-border bg-accent-soft/60 p-5">
              <p className="eyebrow mb-3">Add-ons</p>
              <ul className="grid gap-2 text-sm text-foreground/85 sm:grid-cols-2">
                {group.addOns.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export default PricingGroups;
