import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema, serviceSchema } from "@/lib/schema";
import { Container, Prose, Section } from "@/components/site/Layout";
import PageHero from "@/components/site/PageHero";
import { Btn, Kicker, TextLink } from "@/components/home/kit";
import { pic } from "@/lib/library";
import GalleryGrid from "@/components/site/GalleryGrid";
import FaqSection from "@/components/site/FaqSection";
import Testimonials from "@/components/site/Testimonials";
import CtaBand from "@/components/site/CtaBand";
import { lsuGraduationPhotos } from "@/lib/portfolio";
import { graduationTestimonials } from "@/lib/testimonials";
import type { Faq } from "@/lib/faqs";

/**
 * The audit flagged "LSU graduation photos" as a distinct, high-intent local
 * search term the old site never targeted despite the work (and the reviews)
 * already existing. This page targets it directly.
 *
 * It is a real page with its own gallery, its own FAQ and its own testimonial —
 * not a doorway page. If the LSU work ever stops, delete it rather than let it
 * make a claim the portfolio can't back.
 */
export const metadata = pageMetadata({
  title: "LSU Graduation Photos in Baton Rouge, LA",
  description:
    "LSU graduation photography in Baton Rouge from $225 — cap and gown sessions at the Quad, Memorial Tower and the tiger statue, with 25–65+ edited images in 4–7 days.",
  path: "/lsu-graduation-photos",
});

const trail = [
  { name: "Home", path: "/" },
  { name: "LSU Graduation Photos", path: "/lsu-graduation-photos" },
];

const LSU_SPOTS = [
  "The Quad",
  "Memorial Tower",
  "Mike the Tiger statue",
  "The Parade Ground oaks",
  "Hill Memorial Library",
  "LSU Lakes",
];

const body = [
  "Graduation photos are one of the few sets you will genuinely still be looking at in twenty years, and LSU's campus does most of the work — late afternoon light through the live oaks on the Parade Ground is about as good as it gets in this city.",
  "Sessions run the same three lengths as any senior portrait booking. The 30-minute mini ($225) covers cap and gown at one or two spots with 25+ edited images. The full hour ($375) gives room for two to three looks — regalia, a dressed-up outfit, and something that just looks like you — with 45+ images. The extended session ($550) runs 90 minutes with 65+ images, which is what to book if you want the Quad, the Tower and the tiger statue without rushing between them.",
  "Timing matters more here than for most sessions. Campus is busiest in the two weeks either side of commencement, and the best light is the last ninety minutes before sunset. Booking early in the semester means getting a slot in that window rather than shooting at noon because it was the only time left.",
  "Everything is professionally edited and delivered through an online gallery, typically in 4–7 days — quick enough for announcements. Cards start at $30 for 4x6 and $35 for 5x7, plus a $25–$50 design fee, and print packages start at $27.50. All prices include tax.",
];

const lsuFaqs: readonly Faq[] = [
  {
    question: "How much do LSU graduation photos cost?",
    answer:
      "The same as any senior session: $225 for a 30-minute mini with 25+ images, $375 for a full hour with 45+, or $550 for a 90-minute extended session with 65+ images. All include professional editing, an online gallery and tax.",
  },
  {
    question: "Where on LSU's campus do you shoot graduation photos?",
    answer:
      "The Quad, Memorial Tower, the Mike the Tiger statue, the live oaks along the Parade Ground, Hill Memorial Library and the LSU lakes. A mini covers one or two of those; the extended session covers several without rushing.",
  },
  {
    question: "When should I book my LSU graduation session?",
    answer:
      "As early in the semester as you can. The two weeks either side of commencement fill first, and the golden-hour slots go before anything else — those are the ones worth planning around.",
  },
  {
    question: "Do I need to bring my cap and gown?",
    answer:
      "Yes, bring the full regalia including any cords, stoles and medallions you've earned — those details are the whole point. Bring a second outfit too if you've booked a full or extended session.",
  },
  {
    question: "How quickly will I get the photos for announcements?",
    answer:
      "Typical turnaround is 4–7 days through an online gallery. If announcements are already at the printer, rush editing is $50 and delivers in 2–3 days.",
  },
];

export default function LsuGraduationPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(trail),
          serviceSchema({
            name: "LSU Graduation Photography",
            description:
              "Cap and gown graduation photography on the LSU campus in Baton Rouge, Louisiana.",
            path: "/lsu-graduation-photos",
            priceFrom: 225,
            offers: [
              { name: "Mini Session", price: 225, description: "30 minutes, 25+ edited images" },
              { name: "Full Session", price: 375, description: "1 hour, 45+ edited images" },
              { name: "Extended Session", price: 550, description: "90 minutes, 65+ edited images" },
            ],
          }),
          faqPageSchema(lsuFaqs, "/lsu-graduation-photos"),
        ]}
      />

      <PageHero
        trail={trail}
        eyebrow="Geaux Tigers"
        title="LSU Graduation Photos in Baton Rouge, LA"
        lead="Cap and gown sessions on LSU’s campus (the Quad, Memorial Tower, the tiger statue and the oaks along the Parade Ground), from $225."
        photos={[pic("senior-elyses-1"), pic("senior-dianas-1")]}
      >
        <div className="flex flex-wrap items-center gap-6">
          <Btn href="/contact">Book your session</Btn>
          <TextLink href="/pricing/senior-portraits">Senior packages</TextLink>
        </div>
      </PageHero>

      <section className="bg-sand px-6 py-24 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Kicker className="text-moss">On campus</Kicker>
            <h2 className="mb-8 mt-3 font-serif text-4xl text-espresso sm:text-5xl">
              The photos you’ll keep looking at
            </h2>
            <Prose paragraphs={body} />
          </div>
          <aside className="lg:pt-24">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-moss">Favourite spots</p>
            <ul className="mt-5 divide-y divide-espresso/15 border-y border-espresso/15">
              {LSU_SPOTS.map((spot, n) => (
                <li key={spot} className="flex items-baseline gap-4 py-4">
                  <span className="font-serif italic text-sienna">0{n + 1}</span>
                  <span className="font-serif text-2xl text-espresso">{spot}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {lsuGraduationPhotos.length ? (
        <section className="py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <Kicker className="text-moss">Recent work</Kicker>
            <h2 className="mb-12 mt-3 font-serif text-4xl text-espresso sm:text-5xl">Recent graduation sessions</h2>
          </div>
          <div className="px-2 sm:px-3">
            <GalleryGrid photos={lsuGraduationPhotos} eagerCount={0} />
          </div>
        </section>
      ) : null}

      <Testimonials items={graduationTestimonials} title="From graduation clients" />

      <Section>
        <Container>
          <FaqSection faqs={lsuFaqs} title="LSU graduation photo questions" />
        </Container>
      </Section>

      <CtaBand
        title="Book your LSU graduation session"
        lead="Tell me your commencement date and I’ll find you a golden-hour slot on campus before they’re gone."
      />
    </>
  );
}
