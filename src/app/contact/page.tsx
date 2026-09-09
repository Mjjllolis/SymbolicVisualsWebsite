import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Container, Section, SectionHeading } from "@/components/site/Layout";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import ContactForm from "@/components/site/ContactForm";
import MapEmbed from "@/components/site/MapEmbed";
import { ADDRESS_LINE, HOURS, NAP, SERVICE_AREAS, SITE_NAME, SOCIAL } from "@/lib/site";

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

      <Section>
        <Container>
          <Breadcrumbs trail={trail} />
          <div className="mt-6">
            <SectionHeading
              as="h1"
              eyebrow="Let's start your journey"
              title="Contact a Baton Rouge Photographer"
              lead="Tell me what you have in mind — the occasion, the date, the vibe, locations you like. If your idea sits outside the usual packages, say so; I'm always up for a creative challenge."
            />
          </div>

          <div className="mt-14 grid gap-14 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <h2 className="sr-only">Enquiry form</h2>
              <ContactForm />
            </div>

            <aside className="space-y-8">
              <div className="rounded-2xl border border-border bg-surface p-7">
                <p className="eyebrow mb-4">The studio</p>
                <h2 className="font-serif text-2xl">{SITE_NAME}</h2>

                <address className="mt-5 space-y-1 not-italic leading-relaxed">
                  <p>{NAP.streetAddress}</p>
                  <p>
                    {NAP.addressLocality}, {NAP.addressRegion} {NAP.postalCode}
                  </p>
                  {NAP.telephone ? (
                    <p className="pt-2">
                      <a
                        href={`tel:${NAP.telephone.replace(/[^\d+]/g, "")}`}
                        className="text-accent underline underline-offset-4"
                      >
                        {NAP.telephone}
                      </a>
                    </p>
                  ) : null}
                  <p className={NAP.telephone ? "" : "pt-2"}>
                    <a
                      href={`mailto:${NAP.email}`}
                      className="text-accent underline underline-offset-4"
                    >
                      {NAP.email}
                    </a>
                  </p>
                </address>

                <div className="mt-6 border-t border-border pt-5">
                  <p className="eyebrow mb-3">Hours</p>
                  <ul className="space-y-1 text-sm text-muted">
                    {HOURS.map((h) => (
                      <li key={h.days[0]}>
                        {h.days.length > 1
                          ? `${h.days[0]}–${h.days[h.days.length - 1]}`
                          : h.days[0]}
                        : {h.opens}–{h.closes}
                      </li>
                    ))}
                    <li>Sunday: by appointment</li>
                  </ul>
                </div>

                <div className="mt-6 border-t border-border pt-5">
                  <p className="eyebrow mb-3">Follow</p>
                  <div className="flex gap-4 text-sm">
                    <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                      Instagram
                    </a>
                    <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                      Facebook
                    </a>
                  </div>
                </div>
              </div>

              <MapEmbed />

              <p className="text-sm leading-relaxed text-muted">
                Sessions are shot across {SERVICE_AREAS.slice(0, 6).join(", ")} and the surrounding
                areas. Travel beyond the immediate Baton Rouge area carries a fee we&apos;ll agree
                before booking.
              </p>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
