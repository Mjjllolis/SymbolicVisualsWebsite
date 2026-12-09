import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import PageHero from "@/components/site/PageHero";
import { pic } from "@/lib/library";
import { CLIENT_GALLERY_URL, NAP, PORTAL_URL } from "@/lib/site";

/**
 * Gallery delivery stays on Pixieset — only the marketing site is migrating —
 * so this page is a signposted hand-off rather than an embed. It exists as a
 * real page (instead of a bare external nav link) so /galleries has somewhere
 * to 301 to and clients have a findable, branded entry point.
 */
export const metadata = pageMetadata({
  title: "Client Galleries — Baton Rouge, LA",
  description:
    "Sign in to your Symbolic Visuals client gallery to view, download, share and order prints from your Baton Rouge photography session.",
  path: "/client-galleries",
});

const trail = [
  { name: "Home", path: "/" },
  { name: "Client Galleries", path: "/client-galleries" },
];

export default function ClientGalleriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />

      <PageHero
        trail={trail}
        eyebrow="Already shot with me?"
        title="Client Galleries — Baton Rouge, LA"
        lead="Your finished images live in a private online gallery. Sign in with the email address you booked with to view, download, share and order prints."
        photos={[pic("wedding-bells-4"), pic("family-paynes-family-1")]}
      />

      <section className="bg-sand px-6 py-24 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 md:grid-cols-2">
            <a
              href={CLIENT_GALLERY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between bg-moss p-10 text-background transition-transform duration-500 hover:-translate-y-1"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-sand">Sessions</p>
                <h2 className="mt-3 font-serif text-4xl">Photo galleries</h2>
                <p className="mt-4 max-w-sm leading-relaxed text-background/80">View and download your session, share it with family, and order prints and cards straight from the gallery.</p>
              </div>
              <p className="mt-10 inline-flex items-center gap-2 text-sm font-medium">
                Open your gallery <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </p>
            </a>
            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between bg-background p-10 text-espresso transition-transform duration-500 hover:-translate-y-1"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-moss">Projects</p>
                <h2 className="mt-3 font-serif text-4xl">Project portal</h2>
                <p className="mt-4 max-w-sm leading-relaxed text-muted">For branding, content and commercial clients: project status, invoices and file delivery in one place.</p>
              </div>
              <p className="mt-10 inline-flex items-center gap-2 text-sm font-medium">
                Open the portal <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </p>
            </a>
          </div>

          <p className="mt-12 max-w-prose text-muted">
            Can&apos;t find your gallery, or the link has expired?{" "}
            <Link href="/contact" className="text-sienna underline underline-offset-4">
              Send me a message
            </Link>{" "}
            or email{" "}
            <a href={`mailto:${NAP.email}`} className="text-sienna underline underline-offset-4">
              {NAP.email}
            </a>{" "}
            and I&apos;ll resend it.
          </p>
        </div>
      </section>
    </>
  );
}
