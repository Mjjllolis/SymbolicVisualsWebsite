import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/site/Layout";
import InstagramFeed from "@/components/site/InstagramFeed";
import MapEmbed from "@/components/site/MapEmbed";
import { galleries } from "@/lib/portfolio";
import { services } from "@/lib/pricing";
import { testimonials } from "@/lib/testimonials";
import { ADDRESS_LINE, OWNER_NAME } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Baton Rouge Photographer & Videographer",
  description:
    "Baton Rouge photography and video studio — weddings from $1,200, senior and LSU graduation portraits from $225, plus events, branding, headshots and real estate.",
  path: "/",
});

/**
 * Homepage.
 *
 * Follows the current site's section order — introduction, testimonial, "check
 * out my work below", portfolio link, studio map — because that sequence works:
 * it introduces a person before it sells a service, which is the right order for
 * a photographer. What changes is the execution: cream rather than a builder's
 * default white, Bodoni set large, brass hairlines, and photographs given room
 * to be the content instead of decoration around it.
 *
 * Ships no client JavaScript. Every piece of motion is CSS in globals.css.
 */

// Frames carried over from the current homepage, with the alt text rewritten
// from its captions. Ordered for rhythm — wide, tall, wide.
const HERO = {
  src: "https://images-pw.pixieset.com/site/N4mzyK/pEDdvy/ML__6994-319328c8-1000.jpg",
  alt: "LSU graduate in a navy gown and yellow sundress laughing on campus during a Baton Rouge graduation photoshoot",
};

const PORTRAIT_OF_MISHAWN = {
  src: "https://images-pw.pixieset.com/site/N4mzyK/mek6dm/IMG_3593-b6b1afc3-1000.jpg",
  alt: `${OWNER_NAME}, Baton Rouge photographer and videographer, leaning against a wall with his camera gear`,
};

const BAND = {
  src: "https://images-pw.pixieset.com/elementfield/5R1Zeo/R5__2171-96731e77-1000.jpg",
  alt: "Wedding party in grey and sage green attire walking a tree-lined path at a south Louisiana wedding",
};

// An editorial block: one tall portrait beside two stacked landscapes.
//
// The ratios are the sources' real ones (these files are 2:3 and 3:2) — forcing
// three frames to a single ratio crops the subject out of the landscape ones,
// and a detail shot like the champagne glasses does not survive that. The
// column widths are chosen so the two stacked landscapes come out very close to
// the height of the single portrait, which is what keeps the block from ending
// in a hole.
const TALL = {
  src: "https://images-pw.pixieset.com/site/N4mzyK/yED1l4/R5__0679-a702e3bb-1000.jpg",
  alt: "Model in a dramatic black tulle dress standing in water during a sunset portrait session",
};

const STACKED = [
  {
    src: "https://images-pw.pixieset.com/elementfield/141Zwp/R5__2090BW-4257564c-1000.jpg",
    alt: "Black and white close-up of hands holding Mr and Mrs champagne glasses with wedding rings",
  },
  {
    src: "https://images-pw.pixieset.com/elementfield/MzEZM6/R5__0143-622f9d60-1000.jpg",
    alt: "A couple outdoors with their baby against an autumn backdrop of orange foliage",
  },
];

const featured = testimonials[0];

export default function HomePage() {
  return (
    <>
      {/* ==================================================================
          Hero — cream, asymmetric, didone.

          Deliberately not a dark full-bleed overlay: the brand ground is warm
          cream, and setting the name large on it reads as an editorial title
          page rather than as a stock hero. The photograph bleeds off the right
          edge so the page starts inside an image rather than beside one.
          ================================================================== */}
      <section className="relative overflow-hidden">
        <Container wide className="grid items-center gap-12 pb-16 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-20 lg:pt-14">
          <div className="order-2 lg:order-1">
            <p className="label text-accent">Baton Rouge, Louisiana</p>

            {/* The site's single H1. Visually it reads as the introduction from
                the current site; semantically it has to carry service + city,
                so the service line is part of the heading, not a sibling. */}
            <h1 className="mt-6">
              <span className="block font-sans text-sm tracking-wide text-muted">
                Hi, my name is
              </span>
              <span className="display mt-2 block text-[clamp(3rem,11vw,7rem)]">
                Mishawn Lolis
              </span>
              <span className="display mt-3 block text-[clamp(1.5rem,4.2vw,2.6rem)] text-accent">
                <span className="role">
                  <span className="role-sizer" aria-hidden="true">
                    Videographer
                  </span>
                  <span>Photographer</span>
                  <span>Videographer</span>
                  <span>Friend</span>
                </span>
              </span>
              <span className="mt-5 block font-sans text-base font-normal tracking-wide text-muted sm:text-lg">
                Photography &amp; videography in Baton Rouge, LA
              </span>
            </h1>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                href="/contact"
                className="rounded-full bg-foreground px-8 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                Check availability
              </Link>
              <Link
                href="/portfolio"
                className="label border-b border-foreground/25 pb-1 transition-colors hover:border-accent hover:text-accent"
              >
                See the portfolio
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[3/4] lg:aspect-[4/5]">
              <Image
                src={HERO.src}
                alt={HERO.alt}
                fill
                // The LCP element. Eager, and sized so a phone never pulls the
                // desktop file.
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>

        {/* Hairline index of what the studio shoots — a quiet, scannable summary
            that doubles as internal links to the four galleries. */}
        <Container wide>
          <hr className="hairline" />
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 py-5">
            {galleries.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/portfolio/${g.slug}`}
                  className="label text-muted transition-colors hover:text-accent"
                >
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
          <hr className="hairline" />
        </Container>
      </section>

      {/* ==================================================================
          Introduction — the "Hi, my name is" copy from the current site,
          given the room it deserves.
          ================================================================== */}
      <section className="py-20 sm:py-28">
        <Container wide>
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="reveal relative aspect-[4/5] overflow-hidden bg-accent-soft">
              <Image
                src={PORTRAIT_OF_MISHAWN.src}
                alt={PORTRAIT_OF_MISHAWN.alt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="reveal self-center">
              <p className="label text-accent">The photographer</p>

              <p className="display mt-6 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.15]">
                My mission is simple — to capture beautiful memories, spark joy,
                and have an amazing time doing it.
              </p>

              <div className="mt-8 max-w-prose space-y-5 leading-relaxed text-foreground/80">
                <p>
                  I&apos;m a photographer and videographer based in the heart of Baton Rouge. I
                  love what I do, and I&apos;m passionate about making images that catch your
                  actual personality rather than a version of you holding still. Every session
                  gets my whole attention, from planning the locations to the last edit.
                </p>
                <p>
                  Shoots happen all over the city — the LSU campus and lakes, downtown, parks
                  across the parish, wedding venues out toward Zachary and Prairieville — and at
                  the studio on Picardy Ave when the weather isn&apos;t cooperating or the look
                  calls for controlled light. Galleries land in 4–7 days, with rush editing
                  available.
                </p>
                <p>
                  Thanks for considering me as your photographer — let&apos;s make magic together.
                </p>
              </div>

              <p className="mt-8">
                <Link
                  href="/contact"
                  className="label border-b border-foreground/25 pb-1 transition-colors hover:border-accent hover:text-accent"
                >
                  Start a conversation
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ==================================================================
          Full-bleed band — the page's one moment where a photograph is the
          entire viewport and nothing competes with it.
          ================================================================== */}
      <section className="relative h-[58vh] min-h-[380px] w-full overflow-hidden bg-ink sm:h-[72vh]">
        <Image
          src={BAND.src}
          alt={BAND.alt}
          fill
          loading="lazy"
          sizes="100vw"
          className="drift object-cover"
        />
      </section>

      {/* ==================================================================
          Work — "Check Out My Work Below" on the current site, rebuilt as a
          numbered editorial index.
          ================================================================== */}
      <section className="py-20 sm:py-28">
        <Container wide>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label text-accent">Selected work</p>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,3.25rem)]">
                Check out my work below
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="label border-b border-foreground/25 pb-1 transition-colors hover:border-accent hover:text-accent"
            >
              See my portfolio
            </Link>
          </div>

          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {galleries.map((gallery, i) => (
              <li key={gallery.slug} className="reveal">
                <Link href={`/portfolio/${gallery.slug}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-accent-soft">
                    <Image
                      src={gallery.cover.src}
                      alt={gallery.cover.alt}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>

                  <p className="label mt-6 text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="display mt-2 text-2xl">{gallery.label}</h3>
                  <p className="mt-1 text-sm text-muted">{gallery.kicker}</p>
                  <span className="card-rule mt-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ==================================================================
          Testimonial — one review, set large. A wall of quotes reads as
          marketing; a single one set like a pull quote reads as true.
          ================================================================== */}
      {featured ? (
        <section className="band-ink py-24 sm:py-32">
          <Container>
            <figure className="mx-auto max-w-3xl text-center">
              <p className="label text-accent">Kind words</p>
              <blockquote className="display mt-8 text-[clamp(1.6rem,3.6vw,2.6rem)] leading-[1.25]">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <figcaption className="label mt-10 text-white/50">
                {featured.author}
                {featured.context ? ` — ${featured.context}` : ""}
              </figcaption>
            </figure>
          </Container>
        </section>
      ) : null}

      {/* ==================================================================
          Editorial triptych — three frames at three heights, so the row reads
          as a spread rather than a grid of thumbnails.
          ================================================================== */}
      <section className="py-20 sm:py-28">
        <Container wide>
          <div className="reveal grid gap-6 sm:gap-8 lg:grid-cols-12">
            <figure className="lg:col-span-5">
              <div className="relative aspect-[2/3] overflow-hidden bg-accent-soft">
                <Image
                  src={TALL.src}
                  alt={TALL.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover"
                />
              </div>
            </figure>

            <div className="grid content-between gap-6 sm:gap-8 lg:col-span-6 lg:col-start-7">
              {STACKED.map((photo) => (
                <figure key={photo.src}>
                  <div className="relative aspect-[3/2] overflow-hidden bg-accent-soft">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 48vw, 92vw"
                      className="object-cover"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ==================================================================
          Investment — set as a menu: name, one line, price, hairline. Prices
          come from lib/pricing.ts, never typed here.
          ================================================================== */}
      <section className="pb-20 sm:pb-28">
        <Container wide>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label text-accent">Investment</p>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,3.25rem)]">
                What a session costs in Baton Rouge
              </h2>
            </div>
            <Link
              href="/pricing"
              className="label border-b border-foreground/25 pb-1 transition-colors hover:border-accent hover:text-accent"
            >
              All pricing
            </Link>
          </div>

          <ul className="mt-12 border-t border-border">
            {services.map((service) => (
              <li key={service.slug} className="border-b border-border">
                <Link
                  href={`/pricing/${service.slug}`}
                  className="group flex flex-wrap items-baseline gap-x-6 gap-y-1 py-5 transition-colors hover:text-accent sm:py-6"
                >
                  <h3 className="display w-full flex-none text-xl leading-tight sm:w-56 sm:text-2xl">
                    {service.navLabel}
                  </h3>
                  <p className="min-w-[14rem] flex-1 text-sm text-muted">{service.cardBlurb}</p>
                  <p className="label flex-none text-accent">{service.cardPrice}</p>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-muted">*All prices include tax.</p>
        </Container>
      </section>

      {/* ==================================================================
          Studio — the map and the address the current site closes on, with the
          address set in the same letterspaced caps it uses there.
          ================================================================== */}
      <section className="pb-20 sm:pb-28">
        <Container wide>
          <hr className="hairline" />
          <div className="grid items-center gap-12 pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="label text-accent">The studio</p>
              <h2 className="display mt-5 text-[clamp(1.75rem,4vw,2.75rem)]">
                7931 Picardy Ave, Baton Rouge
              </h2>
              <p className="mt-6 max-w-prose leading-relaxed text-foreground/80">
                Just off Bluebonnet, minutes from the Mall of Louisiana and about fifteen minutes
                from LSU. Headshots, portraits, product and content days — and available to rent
                by the hour when I&apos;m not shooting in it.
              </p>
              <p className="label mt-8 text-muted">{ADDRESS_LINE}</p>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
                <Link
                  href="/contact"
                  className="rounded-full bg-foreground px-8 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Contact &amp; directions
                </Link>
                <Link
                  href="/studio-rental"
                  className="label self-center border-b border-foreground/25 pb-1 transition-colors hover:border-accent hover:text-accent"
                >
                  Rent the studio
                </Link>
              </div>
            </div>
            <MapEmbed className="rounded-none border-0" />
          </div>
        </Container>
      </section>

      <InstagramFeed />
    </>
  );
}
