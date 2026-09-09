import type { Faq } from "@/lib/faqs";

/**
 * FAQ accordion built on <details>, so every answer is in the DOM on first
 * paint. That is not a stylistic choice: Google requires FAQPage markup to
 * match content the user can actually see, and JS-gated answers fail that test.
 */
export function FaqSection({
  faqs,
  title = "Frequently asked questions",
  eyebrow = "FAQ",
}: {
  faqs: readonly Faq[];
  title?: string;
  eyebrow?: string;
}) {
  if (!faqs.length) return null;

  return (
    <div>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl">{title}</h2>

      <div className="mt-8 divide-y divide-border border-y border-border">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="flex items-center justify-between gap-4 text-left font-medium">
              <span>{faq.question}</span>
              <span
                aria-hidden="true"
                className="shrink-0 text-accent transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 max-w-prose leading-relaxed text-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export default FaqSection;
