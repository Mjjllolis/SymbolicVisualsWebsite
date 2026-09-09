import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Container, Section, SectionHeading } from "@/components/site/Layout";
import Breadcrumbs from "@/components/site/Breadcrumbs";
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

      <Section>
        <Container>
          <Breadcrumbs trail={trail} />
          <div className="mt-6">
            <SectionHeading
              as="h1"
              eyebrow="Already shot with me?"
              title="Client Galleries — Baton Rouge, LA"
              lead="Your finished images live in a private online gallery. Sign in with the email address you booked with to view, download, share and order prints."
            />
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <a
              href={CLIENT_GALLERY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-accent"
            >
              <h2 className="font-serif text-xl">Photo galleries</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                View and download your session, share it with family, and order prints and cards
                straight from the gallery.
              </p>
              <p className="mt-4 text-sm font-medium text-accent">Open your gallery →</p>
            </a>

            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-accent"
            >
              <h2 className="font-serif text-xl">Project portal</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                For branding, content and commercial clients — project status, invoices and file
                delivery in one place.
              </p>
              <p className="mt-4 text-sm font-medium text-accent">Open the portal →</p>
            </a>
          </div>

          <p className="mt-10 max-w-prose text-muted">
            Can&apos;t find your gallery, or the link has expired?{" "}
            <Link href="/contact" className="text-accent underline underline-offset-4">
              Send me a message
            </Link>{" "}
            or email{" "}
            <a href={`mailto:${NAP.email}`} className="text-accent underline underline-offset-4">
              {NAP.email}
            </a>{" "}
            and I&apos;ll resend it.
          </p>
        </Container>
      </Section>
    </>
  );
}
