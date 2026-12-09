import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { Container, Section } from "@/components/site/Layout";
import PageHero from "@/components/site/PageHero";
import FaqSection from "@/components/site/FaqSection";
import CtaBand from "@/components/site/CtaBand";
import { Pic } from "@/components/home/kit";
import { services } from "@/lib/pricing";
import { generalFaqs } from "@/lib/faqs";
import { pic } from "@/lib/library";
import { servicePhotos } from "@/lib/service-photos";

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

      <PageHero
        trail={trail}
        eyebrow="Investment"
        title="Photography & Video Pricing in Baton Rouge, LA"
        lead="Every package includes professional editing, an online gallery, and tax. Turnaround is typically 4–7 days, with rush editing available."
        photos={[pic("wedding-jessicas-1"), pic("senior-dianas-2")]}
      />

      <section className="bg-sand px-6 py-24 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-4xl text-espresso sm:text-5xl">Choose a session</h2>
            <p className="text-sm text-muted">*All prices include tax.</p>
          </div>

          <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const [photo] = servicePhotos(s.slug);
              return (
                <li key={s.slug}>
                  <Link href={`/pricing/${s.slug}`} className="group block">
                    {photo ? (
                      <div className="overflow-hidden">
                        <Pic
                          p={photo}
                          className="aspect-[4/5] transition-transform duration-700 group-hover:scale-[1.03]"
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        />
                      </div>
                    ) : null}
                    <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-espresso/15 pb-3">
                      <h3 className="font-serif text-2xl text-espresso">{s.navLabel}</h3>
                      <span className="shrink-0 font-serif italic text-sienna">
                        {s.cardPrice.replace("Starting at ", "from ")}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{s.cardBlurb}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Section>
        <Container>
          <FaqSection faqs={generalFaqs} title="Booking, turnaround and the practical stuff" />
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
