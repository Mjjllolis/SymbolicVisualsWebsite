import type { ReactNode } from "react";

/** Standard page gutter. Everything on the site sits inside one of these. */
export function Container({
  children,
  className = "",
  wide = false,
}: {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div className={`mx-auto w-full px-5 sm:px-8 ${wide ? "max-w-[1400px]" : "max-w-6xl"} ${className}`}>
      {children}
    </div>
  );
}

/** Vertical rhythm wrapper. `tone="ink"` gives the full-bleed dark treatment. */
export function Section({
  children,
  className = "",
  tone = "default",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "soft" | "ink";
  id?: string;
}) {
  const tones = {
    default: "",
    soft: "bg-sand",
    ink: "band-ink",
  } as const;
  return (
    <section id={id} className={`py-16 sm:py-24 ${tones[tone]} ${className}`}>
      {children}
    </section>
  );
}

/** Section heading with the brass eyebrow above it. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  as: As = "h2",
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
}) {
  return (
    <header className={align === "center" ? "text-center" : ""}>
      {eyebrow ? (
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-moss">{eyebrow}</p>
      ) : null}
      <As className="font-serif text-4xl leading-tight text-espresso sm:text-5xl">{title}</As>
      {lead ? (
        <p
          className={`mt-5 text-lg leading-relaxed text-muted ${
            align === "center" ? "mx-auto max-w-prose" : "max-w-prose"
          }`}
        >
          {lead}
        </p>
      ) : null}
    </header>
  );
}

/** Body copy block — the 150–300 words every service page owes. */
export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="max-w-prose space-y-5 text-[1.0625rem] leading-relaxed text-foreground/85">
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

/** Location chips. A small, honest local-SEO surface — real places only. */
export function LocationChips({ locations }: { locations: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Locations used for sessions">
      {locations.map((l) => (
        <li
          key={l}
          className="rounded-full border border-moss/30 px-4 py-1.5 text-xs uppercase tracking-[0.14em] text-moss"
        >
          {l}
        </li>
      ))}
    </ul>
  );
}
