"use client";

import Link from "next/link";
import { useState, type MouseEvent, type PointerEvent } from "react";
import { pic, type LibraryId } from "@/lib/library";
import { Kicker, Pic, price } from "./kit";

type S = { slug: string; title: string; photo: LibraryId; line: string };

const SERVICES: S[] = [
  {
    slug: "weddings",
    title: "Weddings",
    photo: "wedding-jaelah-x-lucas-1",
    line: "Photo and video coverage of the whole day, from getting ready to the send-off.",
  },
  {
    slug: "senior-portraits",
    title: "Seniors & Grads",
    photo: "senior-dianas-1",
    line: "High school and LSU seniors on campus, under the oaks or in the studio.",
  },
  {
    slug: "portraits",
    title: "Engagements",
    photo: "engagement-chau-2",
    line: "Engagements, proposals and anniversaries, wherever the two of you feel at home.",
  },
  {
    slug: "portraits",
    title: "Families",
    photo: "family-paynes-family-2",
    line: "Growing families, maternity and new arrivals, with plenty of time to settle in.",
  },
  {
    slug: "events",
    title: "Events",
    photo: "wedding-the-gaspies-2",
    line: "Parties, showers and celebrations, covered quietly from start to finish.",
  },
];

/**
 * Services: a row of photo panels on moss. The open panel widens to show its
 * words and price; the others stay slim with just a name. Hover opens a panel
 * with a mouse; on touch the first tap opens it and the second follows the link.
 */
export default function Services() {
  const [open, setOpen] = useState(0);

  const onPointerEnter = (i: number) => (e: PointerEvent) => {
    if (e.pointerType === "mouse") setOpen(i);
  };
  const onClick = (i: number) => (e: MouseEvent) => {
    if (i !== open) {
      e.preventDefault();
      setOpen(i);
    }
  };

  return (
    <section className="bg-moss px-6 py-24 text-background sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <Kicker className="text-sage">What we photograph</Kicker>
            <h2 className="mt-3 font-serif text-5xl sm:text-6xl">
              Five ways <em className="text-sand">to remember it</em>
            </h2>
          </div>
          <p className="max-w-md text-sm text-background/75 md:justify-self-end">
            Every session includes planning help, gentle direction and a private online gallery of
            finished photographs.
          </p>
        </div>

        <ul className="mt-14 flex h-[760px] flex-col gap-2 md:h-[580px] md:flex-row md:gap-3">
          {SERVICES.map((s, i) => {
            const isOpen = i === open;
            return (
              <li
                key={s.title}
                className={`relative min-h-0 min-w-0 overflow-hidden rounded-sm transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] ${
                  isOpen ? "grow-[5]" : "grow"
                } basis-0`}
              >
                <Link
                  href={`/pricing/${s.slug}`}
                  onPointerEnter={onPointerEnter(i)}
                  onFocus={() => setOpen(i)}
                  onClick={onClick(i)}
                  aria-label={`${s.title}, ${price(s.slug)}`}
                  className="group absolute inset-0 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand"
                >
                  <Pic
                    p={pic(s.photo)}
                    className={`absolute inset-0 transition-transform duration-[1200ms] ${isOpen ? "scale-100" : "scale-110"}`}
                    sizes="(min-width: 768px) 60vw, 100vw"
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-700 ${
                      isOpen ? "bg-gradient-to-t from-espresso/80 via-espresso/10 to-transparent" : "bg-espresso/45"
                    }`}
                  />

                  {/* Slim state: number + name (sideways on desktop). */}
                  <div
                    className={`absolute inset-0 flex items-center justify-between px-5 transition-opacity duration-500 md:flex-col md:justify-end md:px-0 md:py-6 ${
                      isOpen ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    <span className="font-serif text-2xl md:order-2 md:mt-5 md:text-lg">0{i + 1}</span>
                    <span className="whitespace-nowrap font-serif text-2xl md:rotate-180 md:text-3xl md:[writing-mode:vertical-rl]">
                      {s.title}
                    </span>
                  </div>

                  {/* Open state: the words. */}
                  <div
                    className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-700 sm:p-8 ${
                      isOpen ? "translate-y-0 opacity-100 delay-200" : "translate-y-6 opacity-0"
                    }`}
                  >
                    <p className="font-serif text-lg text-sand">0{i + 1}</p>
                    <h3 className="mt-1 font-serif text-4xl sm:text-5xl">{s.title}</h3>
                    <p className="mt-3 max-w-sm text-sm text-background/85">{s.line}</p>
                    <p className="mt-5 flex items-center gap-4 text-sm">
                      <span>{price(s.slug)}</span>
                      <span className="h-px w-8 bg-background/50" />
                      <span className="border-b border-current pb-0.5 transition-opacity group-hover:opacity-70">
                        Details <span aria-hidden="true">→</span>
                      </span>
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
