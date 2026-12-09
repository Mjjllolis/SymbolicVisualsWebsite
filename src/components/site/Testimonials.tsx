import type { Testimonial } from "@/lib/testimonials";
import { pic } from "@/lib/library";
import { Kicker, Pic } from "@/components/home/kit";

/** Client reviews over a dimmed photograph, like the homepage quote. */
export function Testimonials({
  items,
  title = "Kind words",
}: {
  items: Testimonial[];
  title?: string;
}) {
  if (!items.length) return null;

  return (
    <section className="relative px-6 py-28 text-background sm:px-10">
      <Pic p={pic("senior-juliannas-1")} className="absolute inset-0" sizes="100vw" />
      <div className="absolute inset-0 bg-espresso/75" />
      <div className="relative mx-auto max-w-5xl text-center">
        <Kicker className="text-sand">Client reviews</Kicker>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl">{title}</h2>
        <ul className={`mt-14 grid gap-12 ${items.length > 1 ? "md:grid-cols-2 lg:grid-cols-3 md:text-left" : ""}`}>
          {items.map((t) => (
            <li key={t.author}>
              <figure>
                <blockquote
                  className={`font-serif leading-snug ${items.length > 1 ? "text-xl" : "mx-auto max-w-3xl text-3xl sm:text-4xl"}`}
                >
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 text-xs uppercase tracking-[0.22em] text-background/75">
                  {t.author}
                  {t.context ? ` · ${t.context}` : ""}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Testimonials;
