import type { ReactNode } from "react";
import type { Photo } from "@/lib/portfolio";
import { Kicker, Pic } from "@/components/home/kit";
import Breadcrumbs from "./Breadcrumbs";

/**
 * The opening of every inner page, in the homepage's language: breadcrumbs, a
 * small label, a big Bodoni heading and a short lead on the left; a large
 * photograph with a smaller one overlapping it on the right (the layout the
 * owner liked on the homepage). With no photos it collapses to a text header.
 */
export function PageHero({
  trail,
  eyebrow,
  title,
  lead,
  photos = [],
  tone = "cream",
  children,
}: {
  trail: { name: string; path: string }[];
  eyebrow?: string;
  title: string;
  lead?: string;
  photos?: Photo[];
  tone?: "cream" | "sand";
  children?: ReactNode;
}) {
  const [main, inset] = photos;
  return (
    <section className={`${tone === "sand" ? "bg-sand" : "bg-background"} px-6 pb-20 pt-10 sm:px-10`}>
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs trail={trail} />
        <div
          className={`mt-10 grid gap-14 ${main ? "lg:grid-cols-[1fr_1.05fr] lg:items-center" : ""}`}
        >
          <div>
            {eyebrow ? <Kicker className="text-moss">{eyebrow}</Kicker> : null}
            <h1 className="mt-4 font-serif text-[2.6rem] leading-[1.05] text-espresso sm:text-6xl">
              {title}
            </h1>
            {lead ? <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{lead}</p> : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </div>

          {main ? (
            <div className={`relative ${inset ? "pb-16 lg:pl-10" : ""}`}>
              <Pic
                p={main}
                className="aspect-[4/5] w-full"
                sizes="(min-width: 1024px) 45vw, 100vw"
                priority
              />
              {inset ? (
                <Pic
                  p={inset}
                  className={`absolute bottom-0 left-0 aspect-[4/5] w-[38%] border-[10px] ${tone === "sand" ? "border-sand" : "border-background"}`}
                  sizes="240px"
                />
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default PageHero;
