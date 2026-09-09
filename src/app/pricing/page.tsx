import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { Container, Section, SectionHeading } from "@/components/site/Layout";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import FaqSection from "@/components/site/FaqSection";
import CtaBand from "@/components/site/CtaBand";
import { services } from "@/lib/pricing";
import { generalFaqs } from "@/lib/faqs";

export const metadata = pageMetadata({
  title: "Photography Pricing in Baton Rouge, LA",
  description:
    "Photography and video pricing in Baton Rouge — weddings from $1,200, senior portraits from $225, headshots from $125 and real estate from $165. Tax included.",
  path: "/pricing",
});

const trail = [
  { name: "Home", path: "/" },
  { name: "Services & Pricing", path: "/pricing" },
];

export default function PricingIndex() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(trail), faqPageSchema(generalFaqs, "/pricing")]} />

      <Section>
        <Container>
          <Breadcrumbs trail={trail} />
          <div className="mt-6">
            <SectionHeading
              as="h1"
              eyebrow="Investment"
              title="Photography & Video Pricing in Baton Rouge, LA"
              lead="Every package below includes professional editing, an online gallery, and tax. Turnaround is typically 4–7 days, with rush editing available."
            />
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/pricing/${s.slug}`}
                  className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent"
                >
                  <h2 className="font-serif text-xl">{s.navLabel}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.cardBlurb}</p>
                  <p className="mt-5 text-sm font-semibold text-accent">{s.cardPrice}</p>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm text-muted">*All prices include tax.</p>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <FaqSection faqs={generalFaqs} title="Booking, turnaround and the practical stuff" />
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
