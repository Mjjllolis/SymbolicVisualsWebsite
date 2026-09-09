import type { Testimonial } from "@/lib/testimonials";
import { Container, Section } from "./Layout";

export function Testimonials({
  items,
  title = "What clients say",
}: {
  items: Testimonial[];
  title?: string;
}) {
  if (!items.length) return null;

  return (
    <Section tone="ink">
      <Container>
        <p className="eyebrow mb-3">Reviews</p>
        <h2 className="text-3xl sm:text-4xl">{title}</h2>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((t) => (
            <li key={t.author}>
              <figure className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                <blockquote className="font-serif text-xl leading-relaxed text-[#f5f0e8]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-sm text-white/60">
                  {t.author}
                  {t.context ? ` — ${t.context}` : ""}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export default Testimonials;
