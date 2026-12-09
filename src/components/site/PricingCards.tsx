import Link from "next/link";
import type { PkgGroup } from "@/lib/pricing";

/**
 * Package cards. Reads straight from lib/pricing.ts — no prices are written in
 * this file, so a rate change never means touching a component. The "most
 * booked" package sits on moss; the rest on cream.
 */
export function PricingGroups({ groups }: { groups: PkgGroup[] }) {
  return (
    <div className="space-y-20">
      {groups.map((group) => (
        <div key={group.title}>
          <div className="grid gap-4 border-b border-border pb-6 md:grid-cols-[1fr_1fr] md:items-end">
            <h3 className="font-serif text-3xl text-espresso sm:text-4xl">{group.title}</h3>
            {group.intro ? <p className="max-w-md text-muted md:justify-self-end">{group.intro}</p> : null}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {group.packages.map((pkg) => {
              const dark = !!pkg.featured;
              return (
                <article
                  key={pkg.name}
                  className={`flex flex-col p-8 ${
                    dark ? "bg-moss text-background" : "border border-border bg-surface"
                  }`}
                >
                  <p className={`text-[11px] font-medium uppercase tracking-[0.28em] ${dark ? "text-sand" : "text-moss"}`}>
                    {dark ? "Most booked" : "Package"}
                  </p>
                  <h4 className={`mt-3 font-serif text-2xl ${dark ? "" : "text-espresso"}`}>{pkg.name}</h4>
                  <p className={`mt-1 font-serif text-4xl italic ${dark ? "text-sand" : "text-sienna"}`}>
                    {pkg.priceLabel}
                  </p>
                  {pkg.tagline ? (
                    <p className={`mt-4 text-sm leading-relaxed ${dark ? "text-background/80" : "text-muted"}`}>
                      {pkg.tagline}
                    </p>
                  ) : null}

                  <ul className={`mt-6 flex-1 space-y-2.5 border-t pt-6 text-sm ${dark ? "border-background/20" : "border-border"}`}>
                    {pkg.includes.map((inc) => (
                      <li key={inc} className="flex gap-3">
                        <span aria-hidden="true" className={dark ? "text-sand" : "text-sienna"}>
                          —
                        </span>
                        <span className={dark ? "text-background/90" : "text-foreground/85"}>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors ${
                      dark ? "bg-background text-espresso hover:bg-sand" : "bg-sienna text-background hover:bg-espresso"
                    }`}
                  >
                    Check availability <span aria-hidden="true">→</span>
                  </Link>
                </article>
              );
            })}
          </div>

          {group.addOns?.length ? (
            <div className="mt-6 bg-sand p-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-moss">Add-ons</p>
              <ul className="mt-4 grid gap-x-8 gap-y-2 text-sm text-foreground/85 sm:grid-cols-2">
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
