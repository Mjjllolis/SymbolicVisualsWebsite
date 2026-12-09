import { Btn, Kicker, price } from "./kit";

const CARDS: { slug: string; title: string }[] = [
  { slug: "weddings", title: "Weddings" },
  { slug: "senior-portraits", title: "Seniors" },
  { slug: "portraits", title: "Portraits & Couples" },
  { slug: "events", title: "Events" },
];

export default function Pricing() {
  return (
    <div className="bg-background px-6 py-20 text-center sm:px-10">
      <Kicker className="text-moss">Investment</Kicker>
      <p className="mx-auto mt-6 max-w-4xl font-serif text-3xl leading-relaxed text-espresso sm:text-4xl">
        {CARDS.map((c, i) => (
          <span key={c.slug}>
            {c.title} <em className="text-sienna">{price(c.slug).toLowerCase()}</em>
            {i < CARDS.length - 1 ? <span className="mx-3 text-sage">/</span> : ""}
          </span>
        ))}
      </p>
      <div className="mt-10 flex justify-center">
        <Btn href="/pricing">See every collection</Btn>
      </div>
    </div>
  );
}
