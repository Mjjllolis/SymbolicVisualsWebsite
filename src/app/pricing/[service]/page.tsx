import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema, serviceSchema } from "@/lib/schema";
import { Container, LocationChips, Prose, Section } from "@/components/site/Layout";
import PageHero from "@/components/site/PageHero";
import { Kicker, Pic } from "@/components/home/kit";
import { servicePhotos } from "@/lib/service-photos";
import PricingGroups from "@/components/site/PricingCards";
import FaqSection from "@/components/site/FaqSection";
import CtaBand from "@/components/site/CtaBand";
import { getService, services } from "@/lib/pricing";
import { getGallery } from "@/lib/portfolio";
import Link from "next/link";

type Params = { params: { service: string } };

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export function generateMetadata({ params }: Params) {
  const service = getService(params.service);
  if (!service) return {};
  return pageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/pricing/${service.slug}`,
    image: service.hero.src,
  });
}

export default function ServicePage({ params }: Params) {
  const service = getService(params.service);
  if (!service) notFound();

  const gallery = getGallery(service.slug);
  const photos = servicePhotos(service.slug);
  const sidePhoto = photos[2] ?? gallery?.photos[0];
  const trail = [
    { name: "Home", path: "/" },
    { name: "Services & Pricing", path: "/pricing" },
    { name: service.navLabel, path: `/pricing/${service.slug}` },
  ];

  // Flatten every package on the page into the Service schema's offer catalog,
  // so what Google reads matches what a visitor can see, card for card.
  const offers = service.groups.flatMap((g) =>
    g.packages.map((p) => ({ name: p.name, price: p.price, description: p.tagline }))
  );

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(trail),
          serviceSchema({
            name: service.schemaName,
            description: service.seoDescription,
            path: `/pricing/${service.slug}`,
            priceFrom: service.priceFrom,
            offers,
          }),
          ...(service.faqs.length
            ? [faqPageSchema(service.faqs, `/pricing/${service.slug}`)]
            : []),
        ]}
      />

      <PageHero
        trail={trail}
        eyebrow={service.eyebrow}
        title={service.h1}
        lead={service.intro}
        photos={photos.slice(0, 2)}
      >
        {service.locations?.length ? <LocationChips locations={service.locations} /> : null}
      </PageHero>

      {/* --------------------------------------------------------- Body copy */}
      <section className="bg-sand px-6 py-24 sm:px-10">
        <div className={`mx-auto grid max-w-6xl gap-14 ${sidePhoto ? "lg:grid-cols-[1.2fr_0.8fr]" : ""}`}>
          <div>
            <Kicker className="text-moss">The details</Kicker>
            <h2 className="mb-8 mt-3 font-serif text-4xl text-espresso sm:text-5xl">What to expect</h2>
            <Prose paragraphs={service.body} />
          </div>
          {sidePhoto ? (
            <div className="hidden lg:block">
              <Pic p={sidePhoto} className="sticky top-28 aspect-[3/4]" sizes="35vw" />
            </div>
          ) : null}
        </div>
      </section>

      {/* ---------------------------------------------------------- Packages */}
      <Section>
        <Container>
          <div className="mb-14 text-center">
            <Kicker className="text-moss">Investment</Kicker>
            <h2 className="mt-3 font-serif text-4xl text-espresso sm:text-5xl">
              {service.navLabel} packages
            </h2>
          </div>
          <PricingGroups groups={service.groups} />
          <p className="mt-8 text-sm text-muted">*All prices include tax.</p>
        </Container>
      </Section>

      {/* ----------------------------------------------------------- Gallery */}
      {gallery ? (
        <section className="bg-moss py-24 text-background">
          <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-6 sm:px-10">
            <div>
              <Kicker className="text-sage">Recent work</Kicker>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">{service.navLabel} portfolio</h2>
            </div>
            <Link
              href={`/portfolio/${gallery.slug}`}
              className="inline-flex items-center gap-2 border-b border-current pb-0.5 text-sm font-medium transition-opacity hover:opacity-70"
            >
              See the full gallery <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-2 px-2 sm:grid-cols-4">
            {gallery.photos.slice(0, 8).map((p, i) => (
              <li key={p.src} className={i > 3 ? "hidden sm:block" : ""}>
                <Pic p={p} className="aspect-[3/4]" sizes="(min-width: 640px) 25vw, 50vw" />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* --------------------------------------------------------------- FAQ */}
      {service.faqs.length ? (
        <Section>
          <Container>
            <FaqSection faqs={service.faqs} />
          </Container>
        </Section>
      ) : null}

      <CtaBand
        title={`Book ${service.navLabel.toLowerCase()} in Baton Rouge`}
        lead="Send me the date and what you have in mind, and I’ll come back with availability and an exact quote."
      />
    </>
  );
}
