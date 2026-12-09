import type { Faq } from "@/lib/faqs";
import { Kicker } from "@/components/home/kit";

/**
 * FAQ accordion built on <details>, so every answer is in the DOM on first
 * paint. That is not a stylistic choice: Google requires FAQPage markup to
 * match content the user can actually see, and JS-gated answers fail that test.
 */
export function FaqSection({
  faqs,
  title = "Frequently asked questions",
  eyebrow = "Questions",
}: {
  faqs: readonly Faq[];
  title?: string;
  eyebrow?: string;
}) {
  if (!faqs.length) return null;

  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <Kicker className="text-moss">{eyebrow}</Kicker>
        <h2 className="mt-3 font-serif text-4xl leading-tight text-espresso sm:text-5xl">{title}</h2>
      </div>

      <div className="divide-y divide-border border-y border-border">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-serif text-xl text-espresso [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <span
                aria-hidden="true"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-sienna transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-4 max-w-prose leading-relaxed text-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export default FaqSection;
