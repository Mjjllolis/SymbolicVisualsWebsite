import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import PageHero from "@/components/site/PageHero";
import { TextLink } from "@/components/home/kit";
import { pic } from "@/lib/library";
import type { Photo } from "@/lib/portfolio";
import { CoverGrid } from "@/components/site/GalleryGrid";
import CtaBand from "@/components/site/CtaBand";
import { galleries } from "@/lib/portfolio";

export const metadata = pageMetadata({
  title: "Photography Portfolio — Baton Rouge, LA",
  description:
    "Wedding, senior portrait, LSU graduation, portrait and event photography from Baton Rouge, Louisiana — browse the full Symbolic Visuals portfolio by category.",
  path: "/portfolio",
});

/** Cover photos from the new library; categories not listed keep their old cover. */
const COVERS: Record<string, Photo> = {
  weddings: pic("wedding-the-gaspies-1"),
  "senior-portraits": pic("senior-nguyen-2"),
  portraits: pic("engagement-chau-3"),
};

const trail = [
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/portfolio" },
];

export default function PortfolioIndex() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />

      <PageHero
        trail={trail}
        eyebrow="Portfolio"
        title="Photography Portfolio — Baton Rouge, LA"
        lead="Weddings, senior and LSU graduation portraits, couples, families and events, photographed across Baton Rouge and south Louisiana."
      >
        <p className="text-muted">
          Looking for something specific?{" "}
          <TextLink href="/pricing">Services &amp; pricing</TextLink>
        </p>
      </PageHero>

      <section className="px-2 pb-24 sm:px-3">
        <CoverGrid
          items={galleries.map((g) => ({
            href: `/portfolio/${g.slug}`,
            label: g.label,
            kicker: g.kicker,
            photo: COVERS[g.slug] ?? g.cover,
          }))}
        />
      </section>

      <CtaBand />
    </>
  );
}
