import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/site/Layout";
import ScrollFX from "@/components/site/ScrollFX";
import ApertureIntro from "@/components/site/ApertureIntro";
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
 * Keeps the current site's section order — introduction, testimonial, "check
 * out my work below", portfolio, studio map — because that sequence introduces a
 * person before it sells a service, which is right for a photographer.
 *
 * The visual language is the one shared by the reference sites: warm cream
 * ground, overlapping offset photographs that break the grid, a didone display
 * face against letterspaced caps with a script accent, and one deep solid block.
 *
 * On top of that, a camera runs through the whole page as the motion idea — a
 * shutter opening on arrival, a viewfinder HUD over the hero, images racking
 * into focus as they enter view, layers drifting at different depths, and a
 * shutter flash when you point at a frame. All of it is driven by one ~1KB
 * client component (ScrollFX) and degrades to a static, fully legible page.
 */

const HERO_MAIN = {
  src: "https://images-pw.pixieset.com/site/N4mzyK/pEDdvy/ML__6994-319328c8-1000.jpg",
  alt: "LSU graduate in a navy gown and yellow sundress laughing on campus during a Baton Rouge graduation photoshoot",
};
const HERO_LEFT = {
  src: "https://images-pw.pixieset.com/elementfield/141Zwp/R5__2090BW-4257564c-1000.jpg",
  alt: "Black and white close-up of hands holding Mr and Mrs champagne glasses with wedding rings",
};
const HERO_RIGHT = {
  src: "https://images-pw.pixieset.com/site/N4mzyK/AdGJdr/R5__0219-b6072645-1000.jpg",
  alt: "Wedding venue set with a lush greenery arch and wooden crossback chairs in south Louisiana",
};

const PORTRAIT_OF_MISHAWN = {
  src: "https://images-pw.pixieset.com/site/N4mzyK/mek6dm/IMG_3593-b6b1afc3-1000.jpg",
  alt: `${OWNER_NAME}, Baton Rouge photographer and videographer, leaning against a wall with his camera gear`,
};

const BAND = {
  src: "https://images-pw.pixieset.com/elementfield/5R1Zeo/R5__2171-96731e77-1000.jpg",
  alt: "Wedding party in grey and sage green attire walking a tree-lined path at a south Louisiana wedding",
};

const TALL = {
  src: "https://images-pw.pixieset.com/site/N4mzyK/yED1l4/R5__0679-a702e3bb-1000.jpg",
  alt: "Model in a dramatic black tulle dress standing in water during a sunset portrait session",
};
const STACKED = [
  {
    src: "https://images-pw.pixieset.com/site/N4mzyK/AdGJkJ/ML__5472-bb38e69b-1000.jpg",
    alt: "LSU graduate in a navy gown walking confidently through a campus archway in Baton Rouge",
  },
  {
    src: "https://images-pw.pixieset.com/elementfield/MzEZM6/R5__0143-622f9d60-1000.jpg",
    alt: "A couple outdoors with their baby against an autumn backdrop of orange foliage",
  },
];

/** Marquee content, doubled in the markup so the loop is seamless. */
const MARQUEE = [
  "Weddings",
  "Senior Portraits",
  "LSU Graduation",
  "Events",
  "Branding",
  "Headshots",
  "Real Estate",
];

const featured = testimonials[0];

/** Corner brackets, reticle and exposure readout — the viewfinder overlay. */
function Viewfinder({ label }: { label: string }) {
  return (
    <div className="viewfinder">
      <span className="vf-corner tl" />
      <span className="vf-corner tr" />
      <span className="vf-corner bl" />
      <span className="vf-corner br" />
      <span className="vf-reticle" />
      <div className="vf-readout">
        <span>ƒ/1.2</span>
        <span>1/200</span>
        <span>ISO 400</span>
      </div>
      <div className="vf-rec">
        <span className="vf-dot" />
        <span>{label}</span>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <ApertureIntro />
      <ScrollFX />

      {/* ==================================================================
          Hero — an overlapping collage rather than a single framed image, so
          the page opens inside the work. Three layers drift at three speeds;
          the centre frame carries the viewfinder.
          ================================================================== */}
      <section className="relative overflow-hidden pb-10 pt-10 sm:pb-16 lg:pb-24 lg:pt-14">
        {/* Decorative hairline, echoing the flourishes on the reference sites.
            Purely ornamental, so it is hidden from assistive tech. */}
        <svg
          className="wave right-[-6%] top-[18%] hidden h-[420px] w-[46%] lg:block"
          viewBox="0 0 600 400"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 300C120 300 140 120 280 120S440 260 600 200" stroke="currentColor" strokeWidth="1.5" />
          <path d="M0 340C120 340 140 160 280 160S440 300 600 240" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        <Container wide className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
            {/* --- Type ---------------------------------------------------- */}
            <div className="relative z-20">
              <p className="label text-accent">Baton Rouge, Louisiana</p>

              {/* The site's single H1. It reads as the introduction from the
                  current site, but has to carry service + city, so the service
                  line is inside the heading rather than beside it. */}
              <h1 className="mt-5">
                <span className="script block text-[clamp(1.6rem,3.4vw,2.4rem)] leading-none text-muted">
                  Hi, my name is
                </span>
                <span className="display mt-1 block text-[clamp(3rem,10vw,6.5rem)]">
                  Mishawn Lolis
                </span>
                <span className="display mt-3 block text-[clamp(1.4rem,3.8vw,2.3rem)] text-accent">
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

              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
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

            {/* --- Collage ------------------------------------------------- */}
            <div className="relative">
              {/* Centre frame. `priority` because this is the LCP element. */}
              <div
                className="relative z-10 ml-auto aspect-[4/5] w-[82%] overflow-hidden sm:w-[74%] lg:w-[78%]"
                data-parallax="-0.12"
              >
                <Image
                  src={HERO_MAIN.src}
                  alt={HERO_MAIN.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 42vw, 74vw"
                  className="object-cover"
                />
                <Viewfinder label="Baton Rouge, LA" />
              </div>

              {/* Flanking frames, offset and drifting at different rates. The
                  overlap is the point — a tidy grid reads as a template. */}
              <div
                className="absolute -bottom-6 left-0 z-20 aspect-[3/2] w-[46%] overflow-hidden shadow-[0_18px_50px_-24px_rgba(31,27,22,0.55)] sm:w-[40%] lg:-bottom-12 lg:w-[44%]"
                data-parallax="0.22"
              >
                <Image
                  src={HERO_LEFT.src}
                  alt={HERO_LEFT.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, 44vw"
                  className="object-cover"
                />
              </div>

              <div
                className="absolute -top-4 right-0 z-0 hidden aspect-[3/2] w-[34%] overflow-hidden sm:block lg:-top-10"
                data-parallax="-0.3"
              >
                <Image
                  src={HERO_RIGHT.src}
                  alt={HERO_RIGHT.alt}
                  fill
                  sizes="(min-width: 1024px) 18vw, 34vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ==================================================================
          Marquee — a slow letterspaced strip of what the studio shoots. The
          list is rendered twice so the loop has no seam.
          ================================================================== */}
      <section className="overflow-hidden border-y border-border py-4">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
              {MARQUEE.map((item) => (
                <li key={item} className="label flex items-center gap-10 pr-10 text-muted">
                  <span>{item}</span>
                  <span aria-hidden="true" className="text-accent">
                    ✦
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* ==================================================================
          Introduction — the "Hi, my name is" copy, with the portrait drifting
          against the text as you scroll.
          ================================================================== */}
      <section className="py-20 sm:py-28">
        <Container wide>
          <div className="grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <div className="relative">
              <div
                className="relative aspect-[4/5] overflow-hidden bg-accent-soft"
                data-parallax="-0.1"
                data-focus
              >
                <Image
                  src={PORTRAIT_OF_MISHAWN.src}
                  alt={PORTRAIT_OF_MISHAWN.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="self-center" data-rise>
              <p className="label text-accent">The photographer</p>

              <p className="display mt-5 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.15]">
                My mission is simple — to capture beautiful memories,{" "}
                <span className="script text-accent">spark joy</span>, and have an amazing time
                doing it.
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
          Full-bleed band — the photograph is oversized and drifts against the
          frame, so the crop you see changes as you scroll past it.
          ================================================================== */}
      <section className="relative h-[62vh] min-h-[400px] w-full overflow-hidden bg-ink sm:h-[76vh]">
        <div className="absolute inset-x-0 -top-[12%] h-[124%]" data-parallax="0.28">
          <Image
            src={BAND.src}
            alt={BAND.alt}
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <Viewfinder label="Frame 07" />
      </section>

      {/* ==================================================================
          Work — "Check Out My Work Below", set as a strip of film: sprocket
          holes down the edges, a frame number under each image, and a shutter
          flash when you point at one.
          ================================================================== */}
      <section className="py-20 sm:py-28">
        <Container wide>
          <div className="flex flex-wrap items-end justify-between gap-6" data-rise>
            <div>
              <p className="label text-accent">Selected work</p>
              <h2 className="display mt-4 text-[clamp(2rem,5vw,3.25rem)]">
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

          <div className="mt-12 flex gap-3">
            <div className="sprockets w-3.5 shrink-0 rounded-sm" aria-hidden="true" />

            <ul className="grid flex-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {galleries.map((gallery, i) => (
                <li key={gallery.slug} data-rise>
                  <Link href={`/portfolio/${gallery.slug}`} className="group block">
                    <div className="frame-flash relative aspect-[3/4] overflow-hidden bg-accent-soft">
                      <Image
                        src={gallery.cover.src}
                        alt={gallery.cover.alt}
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 46vw, 92vw"
                        className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      />
                    </div>

                    <p className="label mt-5 flex items-center gap-2 text-muted">
                      <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <span aria-hidden="true" className="h-px w-5 bg-border" />
                      <span>{gallery.kicker}</span>
                    </p>
                    <h3 className="display mt-2 text-2xl leading-tight">{gallery.label}</h3>
                    <span className="card-rule mt-3" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="sprockets w-3.5 shrink-0 rounded-sm" aria-hidden="true" />
          </div>
        </Container>
      </section>

      {/* ==================================================================
          Testimonial — one review on the deep block the reference sites all
          use to break up a cream page.
          ================================================================== */}
      {featured ? (
        <section className="band-ink py-24 sm:py-32">
          <Container>
            <figure className="mx-auto max-w-3xl text-center" data-rise>
              <p className="script text-[clamp(1.6rem,3vw,2.1rem)] leading-none text-accent">
                Kind words
              </p>
              <blockquote className="display mt-7 text-[clamp(1.5rem,3.4vw,2.5rem)] leading-[1.25]">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <figcaption className="label mt-9 text-white/50">
                {featured.author}
                {featured.context ? ` — ${featured.context}` : ""}
              </figcaption>
            </figure>
          </Container>
        </section>
      ) : null}

      {/* ==================================================================
          Editorial block — a tall portrait beside two stacked landscapes, each
          racking into focus as it enters view.
          ================================================================== */}
      <section className="py-20 sm:py-28">
        <Container wide>
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
            <figure className="lg:col-span-5" data-parallax="-0.08">
              <div className="relative aspect-[2/3] overflow-hidden bg-accent-soft" data-focus>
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
                  <div className="relative aspect-[3/2] overflow-hidden bg-accent-soft" data-focus>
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
          Investment — set as a menu. Prices come from lib/pricing.ts.
          ================================================================== */}
      <section className="pb-20 sm:pb-28">
        <Container wide>
          <div className="flex flex-wrap items-end justify-between gap-6" data-rise>
            <div>
              <p className="label text-accent">Investment</p>
              <h2 className="display mt-4 text-[clamp(2rem,5vw,3.25rem)]">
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
          Studio — the map and the address the current site closes on.
          ================================================================== */}
      <section className="pb-20 sm:pb-28">
        <Container wide>
          <hr className="hairline" />
          <div className="grid items-center gap-12 pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div data-rise>
              <p className="label text-accent">The studio</p>
              <h2 className="display mt-4 text-[clamp(1.75rem,4vw,2.75rem)]">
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
