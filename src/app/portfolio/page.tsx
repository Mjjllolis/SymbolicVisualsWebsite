import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Container, Section, SectionHeading } from "@/components/site/Layout";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { CoverGrid } from "@/components/site/GalleryGrid";
import CtaBand from "@/components/site/CtaBand";
import { galleries } from "@/lib/portfolio";

export const metadata = pageMetadata({
  title: "Photography Portfolio — Baton Rouge, LA",
  description:
    "Wedding, senior portrait, LSU graduation, portrait and event photography from Baton Rouge, Louisiana — browse the full Symbolic Visuals portfolio by category.",
  path: "/portfolio",
});

const trail = [
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/portfolio" },
];

export default function PortfolioIndex() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />

      <Section>
        <Container>
          <Breadcrumbs trail={trail} />
          <div className="mt-6">
            <SectionHeading
              as="h1"
              eyebrow="Portfolio"
              title="Photography Portfolio — Baton Rouge, LA"
              lead="Weddings, senior and LSU graduation portraits, general portraits and events, shot across Baton Rouge and south Louisiana."
            />
          </div>

          <div className="mt-12">
            <CoverGrid
              items={galleries.map((g) => ({
                href: `/portfolio/${g.slug}`,
                label: g.label,
                kicker: g.kicker,
                photo: g.cover,
              }))}
            />
          </div>

          <p className="mt-10 max-w-prose text-muted">
            Looking for a specific kind of session?{" "}
            <Link href="/pricing" className="text-accent underline underline-offset-4">
              See services and pricing
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="text-accent underline underline-offset-4">
              check availability
            </Link>
            .
          </p>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
