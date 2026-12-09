import { pic } from "@/lib/library";
import { testimonials } from "@/lib/testimonials";
import { Pic } from "./kit";

// Only one verified review is on file (lib/testimonials.ts). Every option below
// shows that same review; add more there and they can rotate.
const t = testimonials[0];

const Stars = () => (
  <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-sienna">Client review</p>
);

export default function Testimonial() {
  return (
    <figure className="relative px-6 py-32 text-center text-background sm:px-10">
      <Pic p={pic("engagement-pittmans-proposal-1")} className="absolute inset-0" sizes="100vw" />
      <div className="absolute inset-0 bg-espresso/65" />
      <div className="relative">
        <Stars />
        <blockquote className="mx-auto mt-6 max-w-3xl font-serif text-3xl leading-snug sm:text-4xl">
          “{t.quote}”
        </blockquote>
        <figcaption className="mt-8 text-sm uppercase tracking-[0.2em] text-background/80">
          {t.author}
        </figcaption>
      </div>
    </figure>
  );
}
