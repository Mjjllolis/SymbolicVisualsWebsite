import Image from "next/image";
import type { Photo } from "@/lib/portfolio";

/**
 * Masonry gallery.
 *
 * Performance notes, because galleries are the reason this site had a Core Web
 * Vitals problem in the first place:
 *   - CSS columns, so there is no layout JS and nothing reflows as images decode.
 *   - `priority` on the first `eagerCount` images only; everything else is lazy.
 *   - `sizes` matches the column count at each breakpoint, so a phone downloads
 *     a phone-sized file rather than a 1000px one.
 */
export function GalleryGrid({
  photos,
  eagerCount = 3,
}: {
  photos: Photo[];
  eagerCount?: number;
}) {
  return (
    <div className="gallery-columns">
      {photos.map((p, i) => (
        <figure key={p.src} className="overflow-hidden rounded-lg bg-accent-soft">
          <Image
            src={p.src}
            alt={p.alt}
            width={1000}
            height={p.orientation === "landscape" ? 667 : 1500}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            priority={i < eagerCount}
            loading={i < eagerCount ? undefined : "lazy"}
            className="h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
          />
        </figure>
      ))}
    </div>
  );
}

/** Fixed-ratio grid, used for category covers on the portfolio index. */
export function CoverGrid({
  items,
}: {
  items: { href: string; label: string; kicker: string; photo: Photo }[];
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((item, i) => (
        <li key={item.href}>
          <a href={item.href} className="group relative block overflow-hidden rounded-xl">
            <div className="relative aspect-[4/5] w-full bg-accent-soft">
              <Image
                src={item.photo.src}
                alt={item.photo.alt}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                priority={i < 2}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white/70">
                {item.kicker}
              </p>
              <p className="mt-1 font-serif text-2xl">{item.label}</p>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default GalleryGrid;
