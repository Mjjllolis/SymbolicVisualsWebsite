import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import PageHero from "@/components/site/PageHero";
import { Kicker } from "@/components/home/kit";
import { pic } from "@/lib/library";
import ContactForm from "@/components/site/ContactForm";
import MapEmbed from "@/components/site/MapEmbed";
import { HOURS, NAP, SERVICE_AREAS, SITE_NAME, SOCIAL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact & Studio Location — Baton Rouge, LA",
  description:
    "Book a session with Symbolic Visuals at 7931 Picardy Ave, Suite A, Baton Rouge, LA 70809. Send an enquiry and get availability and a quote, usually within a day.",
  path: "/contact",
});

const trail = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

/**
 * The audit's "add a proper Contact/Location page" item. The full NAP block is
 * marked up with hCard-ish semantics and sits beside the map, rather than being
 * buried in a paragraph the way the old site had it.
 */
export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />

      <PageHero
        trail={trail}
        eyebrow="Let’s start your journey"
        title="Contact a Baton Rouge Photographer"
        lead="Tell me what you have in mind: the occasion, the date, the vibe, locations you like. If your idea sits outside the usual packages, say so. I’m always up for a creative challenge."
        photos={[pic("engagement-leahs-anniversary-1"), pic("senior-aubreys-1")]}
      />

      <section className="bg-sand px-6 py-24 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="bg-background p-8 sm:p-12">
            <h2 className="mb-10 font-serif text-4xl text-espresso">Send an enquiry</h2>
            <ContactForm />
          </div>

          <aside className="space-y-10">
            <div>
              <Kicker className="text-moss">The studio</Kicker>
              <h2 className="mt-3 font-serif text-3xl text-espresso">{SITE_NAME}</h2>
              <address className="mt-5 space-y-1 not-italic leading-relaxed text-foreground/85">
                <p>{NAP.streetAddress}</p>
                <p>
                  {NAP.addressLocality}, {NAP.addressRegion} {NAP.postalCode}
                </p>
                {NAP.telephone ? (
                  <p className="pt-2">
                    <a href={`tel:${NAP.telephone.replace(/[^\d+]/g, "")}`} className="text-sienna underline underline-offset-4">
                      {NAP.telephone}
                    </a>
                  </p>
                ) : null}
                <p className={NAP.telephone ? "" : "pt-2"}>
                  <a href={`mailto:${NAP.email}`} className="text-sienna underline underline-offset-4">
                    {NAP.email}
                  </a>
                </p>
              </address>
            </div>

            <div className="border-t border-espresso/15 pt-8">
              <Kicker className="text-moss">Hours</Kicker>
              <ul className="mt-4 space-y-1 text-sm text-muted">
                {HOURS.map((h) => (
                  <li key={h.days[0]}>
                    {h.days.length > 1 ? `${h.days[0]}–${h.days[h.days.length - 1]}` : h.days[0]}: {h.opens}–
                    {h.closes}
                  </li>
                ))}
                <li>Sunday: by appointment</li>
              </ul>
            </div>

            <div className="border-t border-espresso/15 pt-8">
              <Kicker className="text-moss">Follow</Kicker>
              <div className="mt-4 flex gap-5 text-sm">
                <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-sienna">
                  Instagram
                </a>
                <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-sienna">
                  Facebook
                </a>
              </div>
            </div>

            <MapEmbed />

            <p className="text-sm leading-relaxed text-muted">
              Sessions are shot across {SERVICE_AREAS.slice(0, 6).join(", ")} and the surrounding areas.
              Travel beyond the immediate Baton Rouge area carries a fee we&apos;ll agree before booking.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
