import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, imageGallerySchema } from "@/lib/schema";
import PageHero from "@/components/site/PageHero";
import { TextLink } from "@/components/home/kit";
import GalleryGrid from "@/components/site/GalleryGrid";
import CtaBand from "@/components/site/CtaBand";
import { galleries, getGallery } from "@/lib/portfolio";
import { getService } from "@/lib/pricing";

type Params = { params: { category: string } };

/** Static params — every gallery is prerendered, so galleries serve from cache. */
export function generateStaticParams() {
  return galleries.map((g) => ({ category: g.slug }));
}

export function generateMetadata({ params }: Params) {
  const gallery = getGallery(params.category);
  if (!gallery) return {};
  return pageMetadata({
    title: gallery.seoTitle,
    description: gallery.seoDescription,
    path: `/portfolio/${gallery.slug}`,
    image: gallery.cover.src,
  });
}

export default function GalleryPage({ params }: Params) {
  const gallery = getGallery(params.category);
  if (!gallery) notFound();

  const service = getService(gallery.pricingSlug);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
    { name: gallery.label, path: `/portfolio/${gallery.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(trail),
          imageGallerySchema({
            name: gallery.h1,
            description: gallery.seoDescription,
            path: `/portfolio/${gallery.slug}`,
            images: gallery.photos.map((p) => ({ src: p.src, alt: p.alt })),
          }),
        ]}
      />

      <PageHero trail={trail} eyebrow={gallery.kicker} title={gallery.h1} lead={gallery.intro}>
        {service ? (
          <TextLink href={`/pricing/${service.slug}`}>
            {service.navLabel} from {service.cardPrice.replace(/^Starting at /, "")}
          </TextLink>
        ) : null}
      </PageHero>

      <section className="px-2 pb-24 sm:px-3">
        <GalleryGrid photos={gallery.photos} />
      </section>

      <CtaBand
        title={`Book a ${gallery.label.toLowerCase()} session`}
        lead="Tell me the date and what you have in mind, and I'll come back with availability and an exact quote."
      />
    </>
  );
}
