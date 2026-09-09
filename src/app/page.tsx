import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Container, LocationChips, Section, SectionHeading } from "@/components/site/Layout";
import { CoverGrid } from "@/components/site/GalleryGrid";
import Testimonials from "@/components/site/Testimonials";
import InstagramFeed from "@/components/site/InstagramFeed";
import CtaBand from "@/components/site/CtaBand";
import MapEmbed from "@/components/site/MapEmbed";
import { galleries } from "@/lib/portfolio";
import { services } from "@/lib/pricing";
import { testimonials } from "@/lib/testimonials";
import { ADDRESS_LINE, OWNER_NAME, SERVICE_AREAS } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Baton Rouge Photographer & Videographer",
  description:
    "Baton Rouge photography and video studio — weddings from $1,200, senior and LSU graduation portraits from $225, plus events, branding, headshots and real estate.",
  path: "/",
});

const HERO = {
  src: "https://images-pw.pixieset.com/site/N4mzyK/pEDdvy/ML__6994-319328c8-1000.jpg",
  alt: "Graduate in a navy gown poses joyfully on the LSU campus during a Baton Rouge graduation photoshoot",
};

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="band-ink">
        <Container wide className="grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="eyebrow mb-4">Baton Rouge, Louisiana</p>
            {/* The single most important H1 on the site: service + city, in the
                words people actually search. */}
            <h1 className="text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
              Photography &amp; Videography in Baton Rouge, LA
            </h1>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-white/75">
              I&apos;m {OWNER_NAME} — a photographer and videographer based in the heart of Baton
              Rouge. Weddings, senior and LSU graduation portraits, events, branding content,
              headshots and real estate media, shot across Baton Rouge and south Louisiana.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-accent px-7 py-3 font-medium text-[#14110d] transition-opacity hover:opacity-90"
              >
                Check availability
              </Link>
              <Link
                href="/pricing"
                className="rounded-full border border-white/25 px-7 py-3 font-medium text-white transition-colors hover:border-accent hover:text-accent"
              >
                See pricing
              </Link>
            </div>

            <p className="mt-8 text-sm text-white/50">{ADDRESS_LINE}</p>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:aspect-[3/4]">
            <Image
              src={HERO.src}
              alt={HERO.alt}
              fill
              // The LCP element on the site's most-visited page — eager, and
              // sized so phones never download the desktop file.
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      {/* --------------------------------------------------------------- About */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <SectionHeading
                eyebrow="Hi, my name is Mishawn"
                title="Photographer, videographer, friend."
              />
              <div className="mt-6 max-w-prose space-y-5 text-[1.0625rem] leading-relaxed text-foreground/85">
                <p>
                  My mission is simple — to capture beautiful memories, spark joy, and have an
                  amazing time doing it. I love this work, and I&apos;m passionate about creating
                  images that catch your actual personality rather than a version of you holding
                  still.
                </p>
                <p>
                  Every session gets my whole attention, from planning the locations to the last
                  edit. Shoots happen all over Baton Rouge — the LSU campus and lakes, downtown,
                  parks across the parish, wedding venues out toward Zachary and Prairieville — and
                  at the studio on Picardy Ave when the weather isn&apos;t cooperating or the look
                  calls for controlled light.
                </p>
                <p>
                  Turnaround is typically 4–7 days through an online gallery, with rush editing
                  available. Thanks for considering me as your photographer — let&apos;s make magic
                  together.
                </p>
              </div>
              <div className="mt-8">
                <LocationChips locations={[...SERVICE_AREAS]} />
              </div>
            </div>

            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-accent-soft">
              <Image
                src="https://images-pw.pixieset.com/site/N4mzyK/mek6dm/IMG_3593-b6b1afc3-1000.jpg"
                alt={`${OWNER_NAME}, Baton Rouge photographer and videographer, leaning against a wall with his camera gear`}
                fill
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------ Portfolio */}
      <Section tone="soft">
        <Container>
          <SectionHeading
            eyebrow="Check out my work"
            title="Portfolio"
            lead="Four bodies of work, shot across Baton Rouge and south Louisiana."
          />
          <div className="mt-10">
            <CoverGrid
              items={galleries.map((g) => ({
                href: `/portfolio/${g.slug}`,
                label: g.label,
                kicker: g.kicker,
                photo: g.cover,
              }))}
            />
          </div>
          <Link
            href="/portfolio"
            className="mt-8 inline-block font-medium text-accent underline underline-offset-4"
          >
            See the full portfolio
          </Link>
        </Container>
      </Section>

      {/* -------------------------------------------------------------- Pricing */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Services & Pricing"
            title="What a session costs in Baton Rouge"
            lead="Transparent, tiered pricing with tax included. Every package is delivered through an online gallery."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/pricing/${s.slug}`}
                  className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent"
                >
                  <p className="font-serif text-xl">{s.navLabel}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.cardBlurb}</p>
                  <p className="mt-4 text-sm font-semibold text-accent">{s.cardPrice}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Testimonials items={testimonials} />

      {/* -------------------------------------------------------------- Studio */}
      <Section>
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="The studio"
                title="7931 Picardy Ave, Baton Rouge"
                lead="Just off Bluebonnet, minutes from the Mall of Louisiana and about fifteen minutes from LSU. Headshots, portraits, product and content days — and available to rent by the hour."
              />
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Get directions &amp; contact
                </Link>
                <Link
                  href="/studio-rental"
                  className="rounded-full border border-border px-6 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  Rent the studio
                </Link>
              </div>
            </div>
            <MapEmbed />
          </div>
        </Container>
      </Section>

      <InstagramFeed />
      <CtaBand />
    </>
  );
}
