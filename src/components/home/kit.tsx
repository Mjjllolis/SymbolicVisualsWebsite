import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Photo } from "@/lib/portfolio";
import { services } from "@/lib/pricing";

/** "From $1,200" for a service slug in lib/pricing.ts. */
export const price = (slug: string) =>
  services.find((s) => s.slug === slug)?.cardPrice.replace("Starting at ", "From ") ?? "";

/** A photo that fills its box. Give the box its size with className. */
export function Pic({
  p,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  position,
}: {
  p: Photo;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
}) {
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative "}overflow-hidden bg-sand ${className}`}>
      <Image
        src={p.src}
        alt={p.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  );
}

/** Small caramel pill: the one call to action style used across the page. */
export function Btn({
  href,
  children,
  tone = "solid",
}: {
  href: string;
  children: ReactNode;
  tone?: "solid" | "outline" | "light";
}) {
  const styles = {
    solid: "bg-sienna text-background hover:bg-espresso",
    outline: "border border-current hover:bg-foreground/5",
    light: "bg-background text-espresso hover:bg-sand",
  }[tone];
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors ${styles}`}
    >
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 border-b border-current pb-0.5 text-sm font-medium transition-opacity hover:opacity-70"
    >
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}

/** Small caps label above a heading. */
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] font-medium uppercase tracking-[0.28em] opacity-70 ${className}`}>
      {children}
    </p>
  );
}
