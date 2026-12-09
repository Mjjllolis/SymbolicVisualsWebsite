import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { Container, Prose, Section } from "@/components/site/Layout";
import PageHero from "@/components/site/PageHero";
import { Kicker } from "@/components/home/kit";
import { servicePhotos } from "@/lib/service-photos";
import FaqSection from "@/components/site/FaqSection";
import MapEmbed from "@/components/site/MapEmbed";
import { studioRentalFaqs } from "@/lib/faqs";
import { ADDRESS_LINE, STUDIO_RENTAL_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Photo Studio Rental in Baton Rouge, LA",
  description:
    "Rent a photography studio in Baton Rouge at 7931 Picardy Ave, Suite A — hourly bookings for headshots, portraits, product and content days, booked through Peerspace.",
  path: "/studio-rental",
});

const trail = [
  { name: "Home", path: "/" },
  { name: "Studio Rental", path: "/studio-rental" },
];

const body = [
  "The studio sits at 7931 Picardy Ave, Suite A — just off Bluebonnet, minutes from the Mall of Louisiana and about fifteen minutes from LSU's campus. It's the same space I shoot headshots and product work in, available by the hour when I'm not using it.",
  "It suits headshots and portraits, product and content days, small-team video, and podcast or interview setups. If you're shooting something with a lot of gear or a large crew, message me before booking so I can tell you honestly whether the space will work for it — a rental that doesn't fit helps nobody.",
  "Booking, current hourly rates, availability and the full amenity list all live on the Peerspace listing, which is also where the calendar is kept up to date. Book the block there and it's yours.",
  // TODO(content): once Peerspace rates and the amenity list are confirmed,
  // surface them here as well. Right now the listing is the single source of
  // truth for pricing, and duplicating a rate that can drift would be worse
  // than linking out.
];

export default function StudioRentalPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(trail), faqPageSchema(studioRentalFaqs, "/studio-rental")]} />

      <PageHero
        trail={trail}
        eyebrow="Rent the studio"
        title="Photo Studio Rental in Baton Rouge, LA"
        lead={`A working photography studio at ${ADDRESS_LINE}, available by the hour for headshots, portraits, product and content days.`}
        photos={[...servicePhotos("headshots"), ...servicePhotos("branding")]}
      >
        <a
          href={STUDIO_RENTAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-sienna px-6 py-3 text-sm font-medium tracking-wide text-background transition-colors hover:bg-espresso"
        >
          Check availability on Peerspace <span aria-hidden="true">→</span>
        </a>
      </PageHero>

      <section className="bg-sand px-6 py-24 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Kicker className="text-moss">The space</Kicker>
            <h2 className="mb-8 mt-3 font-serif text-4xl text-espresso sm:text-5xl">Yours by the hour</h2>
            <Prose paragraphs={body} />
          </div>
          <div className="lg:pt-24">
            <MapEmbed />
          </div>
        </div>
      </section>

      <Section>
        <Container>
          <FaqSection faqs={studioRentalFaqs} title="Studio rental questions" />
        </Container>
      </Section>
    </>
  );
}
