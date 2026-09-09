import Image from "next/image";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema, serviceSchema } from "@/lib/schema";
import {
  Container,
  LocationChips,
  Prose,
  Section,
  SectionHeading,
} from "@/components/site/Layout";
import Breadcrumbs from "@/components/site/Breadcrumbs";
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

      {/* ------------------------------------------------------------- Header */}
      <Section className="pb-0">
        <Container>
          <Breadcrumbs trail={trail} />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <div>
              <SectionHeading
                as="h1"
                eyebrow={service.eyebrow}
                title={service.h1}
                lead={service.intro}
              />
              {service.locations?.length ? (
                <div className="mt-7">
                  <LocationChips locations={service.locations} />
                </div>
              ) : null}
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-accent-soft lg:aspect-[4/5]">
              <Image
                src={service.hero.src}
                alt={service.hero.alt}
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* --------------------------------------------------------- Body copy */}
      <Section className="pb-0">
        <Container>
          <Prose paragraphs={service.body} />
        </Container>
      </Section>

      {/* ---------------------------------------------------------- Packages */}
      <Section>
        <Container>
          <h2 className="sr-only">{service.navLabel} packages and pricing</h2>
          <PricingGroups groups={service.groups} />
          <p className="mt-8 text-sm text-muted">*All prices include tax.</p>
        </Container>
      </Section>

      {/* ----------------------------------------------------------- Gallery */}
      {gallery ? (
        <Section tone="soft" className="py-14">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading eyebrow="Recent work" title={`${service.navLabel} portfolio`} />
              <Link
                href={`/portfolio/${gallery.slug}`}
                className="font-medium text-accent underline underline-offset-4"
              >
                See the full gallery
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {gallery.photos.slice(0, 4).map((p) => (
                <li key={p.src} className="overflow-hidden rounded-lg bg-accent-soft">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={600}
                    height={750}
                    loading="lazy"
                    sizes="(min-width: 640px) 25vw, 50vw"
                    className="h-full w-full object-cover"
                  />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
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
        lead="Send me the date and what you have in mind — I'll come back with availability and an exact quote."
      />
    </>
  );
}
