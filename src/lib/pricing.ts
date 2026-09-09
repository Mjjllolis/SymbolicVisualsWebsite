// ---------------------------------------------------------------------------
// The pricing "CMS".
//
// Everything on a services & pricing page lives in this file: the H1, the SEO
// title and description, the body copy, the package cards, the add-ons and the
// FAQ reference. Layout code reads it and never hardcodes a number, so raising
// a price or renaming a package is a one-line edit here — no component touched,
// no schema left stale.
//
// All prices are drawn from the live symbolicvisuals.com pages as of the
// migration audit. Prices include tax, per the studio's standing note.
//
// If this ever needs to be editable without a deploy, the shape below maps 1:1
// onto a Firestore `pricing/{slug}` document — swap the import for a fetch and
// nothing else has to change.
// ---------------------------------------------------------------------------

import type { Faq } from "./faqs";
import {
  brandingFaqs,
  eventFaqs,
  headshotFaqs,
  homecomingFaqs,
  portraitFaqs,
  realEstateFaqs,
  seniorFaqs,
  studioRentalFaqs,
  virtualTourFaqs,
  weddingFaqs,
} from "./faqs";
import type { Photo } from "./portfolio";
import { photo } from "./portfolio";

export type Pkg = {
  name: string;
  /** Numeric USD, for Service/Offer schema. Omit when the package is quote-only. */
  price?: number;
  /** What the card shows. Kept separate so "Starting at" / ranges stay readable. */
  priceLabel: string;
  /** One or two sentences under the package name. */
  tagline?: string;
  includes: string[];
  /** Draws the accent border. At most one per page. */
  featured?: boolean;
};

export type PkgGroup = {
  title: string;
  intro?: string;
  packages: Pkg[];
  addOns?: string[];
};

export type Service = {
  slug: string;
  /** Label in nav and breadcrumbs. */
  navLabel: string;
  /** Short line for the pricing index card. */
  cardBlurb: string;
  /** What the index card shows, e.g. "Starting at $1,200". */
  cardPrice: string;

  // --- SEO. Enforced by pageMetadata(); see SEO-CHECKLIST.md. ---
  seoTitle: string;
  seoDescription: string;

  /** The on-page H1. Must name the service AND the location. */
  h1: string;
  /** Small caps line above the H1. */
  eyebrow: string;
  /** Lead paragraph, sits directly under the H1. */
  intro: string;
  /** Body paragraphs — the 150-300 words of substance every service page owes. */
  body: string[];
  /** Named shooting locations, rendered as a chip row. Local SEO surface. */
  locations?: string[];

  groups: PkgGroup[];
  faqs: readonly Faq[];
  hero: Photo;

  /** Lowest price on the page, in USD — feeds Service schema. */
  priceFrom?: number;
  /** Service schema `name`. No city; areaServed covers that. */
  schemaName: string;
};

// ---------------------------------------------------------------------------

export const services: Service[] = [
  // ------------------------------------------------------------------ WEDDINGS
  {
    slug: "weddings",
    navLabel: "Weddings",
    cardBlurb: "Full-day photo and video coverage, three or six hours.",
    cardPrice: "Starting at $1,200",
    seoTitle: "Wedding Photography in Baton Rouge, LA",
    seoDescription:
      "Baton Rouge wedding photography and videography from $1,200 for 3 hours — 45+ edited images per hour, online gallery, plus bridal and engagement add-ons from $300.",
    h1: "Wedding Photography & Videography in Baton Rouge, LA",
    eyebrow: "Wedding Investment",
    intro:
      "Choosing the right photographer is the difference between remembering your wedding day and reliving it. I shoot Baton Rouge weddings with an eye for the joy and the emotion — the parts of the day you'll want back every time you open the gallery.",
    body: [
      "Coverage comes in two shapes. Three hours ($1,200) is built for a focused day — getting ready through the ceremony, or ceremony through the first dances. Six hours ($1,900) covers the majority of a full wedding, from the last details of getting ready to a good stretch of the reception. Additional hours are $250 each, and every hour of coverage delivers 45+ professionally edited digital images.",
      "Video is booked the same way and at the same rates, so you can have both without guessing at a bundle. A three-hour film runs 3–5 minutes, six hours runs 5–7 minutes, and every video package includes a short 15–30 second recap reel — the one you'll actually post the week after.",
      "Bridal and engagement sessions are available as add-ons whether or not you book the wedding with me: $300 for 30 minutes with 25+ images, or $425 for a full hour with 45+. I shoot them all over the area — the LSU lakes, downtown Baton Rouge, chapels and barn venues out toward Zachary and Prairieville, and further afield when the venue is worth the drive.",
      "Everything is delivered through an online gallery, typically within 4–7 days, with rush editing available for $50. A 10% non-refundable retainer holds your date; the balance is due the day of the wedding. All prices include tax.",
    ],
    locations: [
      "Baton Rouge",
      "LSU campus & lakes",
      "Downtown Baton Rouge",
      "Zachary",
      "Prairieville",
      "New Orleans",
    ],
    priceFrom: 1200,
    schemaName: "Wedding Photography",
    hero: photo(
      "https://images-pw.pixieset.com/elementfield/rAWVqz/R5__2396-b32aec29-1000.jpg",
      "Newlyweds walk down a wooden chapel aisle after their Baton Rouge wedding ceremony"
    ),
    groups: [
      {
        title: "Photography Packages",
        intro:
          "Full coverage of a classic wedding day, with planning help from the moment you book.",
        packages: [
          {
            name: "Package 1 — 3 Hours",
            price: 1200,
            priceLabel: "$1,200",
            tagline: "Three hours of coverage, anywhere from getting ready through the reception.",
            includes: [
              "3 hours of wedding coverage",
              "45+ digital images per hour",
              "Professionally edited",
              "Online gallery",
              "$250 per additional hour",
            ],
          },
          {
            name: "Package 2 — 6 Hours",
            price: 1900,
            priceLabel: "$1,900",
            tagline: "Six hours — long enough to cover the majority of the day.",
            includes: [
              "6 hours of wedding coverage",
              "45+ digital images per hour",
              "Professionally edited",
              "Online gallery",
              "$250 per additional hour",
            ],
            featured: true,
          },
        ],
      },
      {
        title: "Videography Packages",
        intro:
          "Prefer to capture the day in motion? Video is priced identically to photography, and every package includes a short recap reel.",
        packages: [
          {
            name: "Package 1 — 3 Hours",
            price: 1200,
            priceLabel: "$1,200",
            tagline: "Three hours of coverage, from getting ready to reception.",
            includes: [
              "3 hours of coverage",
              "Final film 3–5 minutes",
              "15–30 second recap reel",
              "$250 per additional hour (adds ~1 min to the film)",
            ],
          },
          {
            name: "Package 2 — 6 Hours",
            price: 1900,
            priceLabel: "$1,900",
            tagline: "Six hours — the majority of the day, start to finish.",
            includes: [
              "6 hours of coverage",
              "Final film 5–7 minutes",
              "15–30 second recap reel",
              "$250 per additional hour (adds ~1 min to the film)",
            ],
          },
        ],
      },
      {
        title: "Add-On Sessions",
        intro:
          "Bridals and engagements can be booked alongside a wedding package or entirely on their own.",
        packages: [
          {
            name: "Bridals — 30 Minutes",
            price: 300,
            priceLabel: "$300",
            includes: ["30 minutes of photography", "25+ digital images", "Online gallery"],
          },
          {
            name: "Bridals — 1 Hour",
            price: 425,
            priceLabel: "$425",
            includes: ["1 hour of photography", "45+ digital images", "Online gallery"],
          },
          {
            name: "Engagements — 30 Minutes",
            price: 300,
            priceLabel: "$300",
            includes: ["30 minutes of photography", "25+ digital images", "Online gallery"],
          },
          {
            name: "Engagements — 1 Hour",
            price: 425,
            priceLabel: "$425",
            includes: ["1 hour of photography", "45+ digital images", "Online gallery"],
          },
        ],
      },
    ],
    faqs: weddingFaqs,
  },

  // ---------------------------------------------------------- SENIOR PORTRAITS
  {
    slug: "senior-portraits",
    navLabel: "Senior Portraits",
    cardBlurb: "High school and LSU seniors, on campus or in the studio.",
    cardPrice: "Starting at $225",
    seoTitle: "Senior Portraits in Baton Rouge, LA",
    seoDescription:
      "Senior portraits in Baton Rouge from $225 — 30-minute minis through 90-minute extended sessions with 65+ edited images. Shot on LSU's campus, downtown and in-studio.",
    h1: "Senior Portrait Photography in Baton Rouge, LA",
    eyebrow: "Senior Portraits Investment",
    intro:
      "This session is about you. Being in front of a camera can feel intimidating — that's normal, and it's my job to get you past it. I direct the whole way through so you're never guessing what to do next.",
    body: [
      "Three ways to book. The mini session ($225) is 30 minutes, one outfit and 25+ edited images — a clean, affordable way to mark the year. The full session ($375) runs an hour with two to three outfits and 45+ images. The extended session ($550) gives you 90 minutes, three to four outfits and 65+ images, which is what you want if you're adding a second location or a full wardrobe change.",
      "Location is half the photograph. LSU's campus is far and away the most requested — the Quad, Memorial Tower, the tiger statue and the live oaks along the parade ground all shoot beautifully in late afternoon light. Beyond campus I shoot downtown Baton Rouge, the lakes, and the studio on Picardy Ave when we want a controlled, weather-proof look.",
      "Every session is professionally edited and delivered through an online gallery, usually in 4–7 days. If a yearbook deadline is tighter than that, rush editing is $50 and turns it around in 2–3. Prints, cards and print packages are available separately from the à la carte menu.",
      "Fall dates go first, so book early if you want autumn light. A 10% non-refundable retainer holds the date and comes off the total; the balance is due the day of the session. All prices include tax.",
    ],
    locations: [
      "LSU campus",
      "LSU lakes",
      "Downtown Baton Rouge",
      "Picardy Ave studio",
      "Baton Rouge parks",
    ],
    priceFrom: 225,
    schemaName: "Senior Portrait Photography",
    hero: photo(
      "https://images-pw.pixieset.com/elementfield/44jbvx/SVI_3794-db9aa935-1000.jpg",
      "Graduate in cap and gown blows sparkling glitter during a Baton Rouge senior portrait session"
    ),
    groups: [
      {
        title: "Senior Sessions",
        packages: [
          {
            name: "Mini Session",
            price: 225,
            priceLabel: "$225",
            tagline: "Streamlined and simple — the joy of a real shoot without the full commitment.",
            includes: [
              "Starting at 30 minutes of photography",
              "Recommended 1 outfit",
              "Professionally edited photos",
              "25+ digital images",
              "Online gallery",
            ],
          },
          {
            name: "Full Session",
            price: 375,
            priceLabel: "$375",
            tagline: "The core session — images that capture who you are right now.",
            includes: [
              "Starting at 1 hour of photography",
              "Recommended 2–3 outfits",
              "Professionally edited photos",
              "45+ digital images",
              "Online gallery",
            ],
            featured: true,
          },
          {
            name: "The Extended Package",
            price: 550,
            priceLabel: "$550",
            tagline: "More time, more outfit changes, or a second location.",
            includes: [
              "Starting at 1½ hours of photography",
              "Recommended 3–4 outfits",
              "Professionally edited photos",
              "65+ digital images",
              "Online gallery",
            ],
          },
        ],
      },
    ],
    faqs: seniorFaqs,
  },

  // --------------------------------------------------------- GENERAL PORTRAITS
  {
    slug: "portraits",
    navLabel: "Portraits",
    cardBlurb: "Families, couples, birthdays and creative concept shoots.",
    cardPrice: "Starting at $225",
    seoTitle: "Portrait Photography in Baton Rouge, LA",
    seoDescription:
      "Portrait photography in Baton Rouge from $225 — families, couples, birthdays, maternity and creative concept shoots, with 25–45+ edited images and an online gallery.",
    h1: "Portrait Photography in Baton Rouge, LA",
    eyebrow: "General Portraits Investment",
    intro:
      "Looking for something outside the usual categories? This is where it lives. I shoot everything from straightforward family portraits to stylised concept work — including images with actual fire in them.",
    body: [
      "Two session lengths. The mini ($225) is 30 minutes with one outfit and 25+ edited images — right for birthdays, quick family updates and single-look portraits. The full session ($375) runs an hour with two to three outfits and 45+ images, which gives us room to move between setups and locations.",
      "The most common bookings are families, couples, maternity, milestone birthdays and friend groups, but the interesting ones are the concepts nobody's brought me before. If you have an idea, bring it. Growing into new work with people who are excited about it is the best part of this job.",
      "Sessions happen wherever the idea fits: parks and lakes around Baton Rouge, downtown, LSU's campus, your own home, or the Picardy Ave studio when the weather isn't cooperating or the look needs controlled light. Locations well outside the immediate Baton Rouge area may carry a travel fee, which we'd agree on before booking.",
      "Everything is professionally edited and delivered through an online gallery in 4–7 days, with $50 rush editing available for 2–3 day turnaround. Prints and print packages are on the à la carte menu. All prices include tax.",
    ],
    locations: [
      "Baton Rouge parks",
      "LSU lakes",
      "Downtown Baton Rouge",
      "Picardy Ave studio",
      "In-home sessions",
    ],
    priceFrom: 225,
    schemaName: "Portrait Photography",
    hero: photo(
      "https://images-pw.pixieset.com/elementfield/901730501/94e1944629e35b30d52af233448d2b4c-fc37e324-1000.jpg",
      "A young family shares a joyful moment outdoors with their baby during an autumn Baton Rouge portrait session"
    ),
    groups: [
      {
        title: "Portrait Sessions",
        packages: [
          {
            name: "Mini Session",
            price: 225,
            priceLabel: "$225",
            tagline: "Simple, affordable and fun — without the fuss of a full session.",
            includes: [
              "Starting at 30 minutes of photography",
              "Recommended 1 outfit",
              "Professionally edited photos",
              "25+ digital images",
              "Online gallery",
            ],
          },
          {
            name: "Full Session",
            price: 375,
            priceLabel: "$375",
            tagline: "Timeless portraits with room to move between looks and locations.",
            includes: [
              "Starting at 1 hour of photography",
              "Recommended 2–3 outfits",
              "Professionally edited photos",
              "45+ digital images",
              "Online gallery",
            ],
            featured: true,
          },
        ],
      },
    ],
    faqs: portraitFaqs,
  },

  // ------------------------------------------------------------------- EVENTS
  {
    slug: "events",
    navLabel: "Events",
    cardBlurb: "Parties, showers, recitals, banquets and corporate events.",
    cardPrice: "Starting at $225",
    seoTitle: "Event Photography in Baton Rouge, LA",
    seoDescription:
      "Event photography in Baton Rouge from $225 — birthdays, showers, recitals, banquets and corporate events, delivered in 4–7 days through an online gallery.",
    h1: "Event Photography in Baton Rouge, LA",
    eyebrow: "Events Investment",
    intro:
      "The best event photos are the ones nobody posed for. I work the room quietly, catching the toast, the dance floor and the details you spent months planning — then hand you back the night.",
    body: [
      "Event coverage starts at $225. Because events vary so widely in length, venue and headcount, the exact quote depends on what you need — send the date, the venue and the hours you want covered, and I'll come back with a firm number rather than a range.",
      "I regularly shoot birthdays and milestone parties, baby and bridal showers, dance recitals and stage performances, corporate events, banquets, reunions and community celebrations across Baton Rouge. Recitals and performances in particular benefit from a photographer who knows how to work in low, coloured stage light without a flash killing the mood.",
      "Coverage includes the setup and details before guests arrive — the cake, the florals, the signage, the table settings — because those are the things that disappear first and the things you'll want to see again. From there it's candid coverage of the event itself, plus posed group shots if you want them.",
      "Photos are professionally edited and delivered through an online gallery, typically within 4–7 days. Rush editing is $50 and delivers in 2–3 days, which is what most people want when the photos need to go out while the event is still current. Events outside the immediate Baton Rouge area carry a travel fee. All prices include tax.",
    ],
    locations: [
      "Baton Rouge event venues",
      "Downtown Baton Rouge",
      "LSU campus",
      "Corporate offices",
      "Private residences",
    ],
    priceFrom: 225,
    schemaName: "Event Photography",
    hero: photo(
      "https://images-pw.pixieset.com/elementfield/693110201/Events-04-1fbd045d.jpg",
      "Guests dancing and laughing under string lights at a Baton Rouge event"
    ),
    groups: [
      {
        title: "Event Coverage",
        intro:
          "Every event is quoted to its actual length and scale. The starting rate below covers a short single-location event.",
        packages: [
          {
            name: "Event Coverage",
            price: 225,
            priceLabel: "Starting at $225",
            tagline: "Quoted by hours, venue and headcount — message me with the details.",
            includes: [
              "Candid coverage of the event",
              "Detail and setup photography",
              "Posed group shots on request",
              "Professionally edited photos",
              "Online gallery",
            ],
            featured: true,
          },
        ],
        addOns: ["Rush editing (2–3 day delivery): +$50", "Travel outside Baton Rouge: quoted per event"],
      },
    ],
    faqs: eventFaqs,
  },

  // ---------------------------------------------------------------- BRANDING
  {
    slug: "branding",
    navLabel: "Branding",
    cardBlurb: "Photo and short-form video content built for social.",
    cardPrice: "Starting at $425",
    seoTitle: "Branding Photography in Baton Rouge, LA",
    seoDescription:
      "Brand photography and short-form video in Baton Rouge from $425 — styled product shots, lifestyle imagery, Reels and TikToks, plus content strategy.",
    h1: "Branding Photography & Content in Baton Rouge, LA",
    eyebrow: "Branding Investment",
    intro:
      "In today's digital landscape your content is your first impression. Whether you're a small business owner, a content creator or an established brand, high-quality visual content isn't nice to have — it's how you grow.",
    body: [
      "Branded content is photography and video made specifically to tell your brand's story, show your product or service, and connect with the people scrolling past. Content that stops the scroll, drives engagement, and turns viewers into customers — not just pictures that happen to be of your business.",
      "On the photo side that means styled product photography, lifestyle brand imagery, flat lays and creative compositions, behind-the-scenes content, and team and workspace photography, all shot to one consistent visual identity. On the video side: Instagram Reels and TikToks, product demonstrations and tutorials, brand story films, process and how-it's-made content, and testimonial or interview video.",
      "Larger packages include a content strategy session — platform-specific planning, visual brand consistency guidance, content calendar development, fresh creative direction and performance optimisation. The point is that you leave with a plan for the content, not just a folder of files.",
      "Every engagement runs the same four steps: a discovery call, content planning, the content creation day itself, then editing and delivery through an online gallery. Shoots happen at your location, on site around Baton Rouge, or at the Picardy Ave studio. All prices include tax.",
    ],
    locations: [
      "Picardy Ave studio",
      "On-site in Baton Rouge",
      "Downtown Baton Rouge",
      "Client offices & storefronts",
    ],
    priceFrom: 425,
    schemaName: "Brand Photography and Content Creation",
    hero: photo(
      "https://images-pw.pixieset.com/site/N4mzyK/aYoQOm/SVI_0410-35f13535-1000.jpg",
      "Four dynamic poses against a vibrant orange background in a Baton Rouge branding content shoot"
    ),
    groups: [
      {
        title: "Content Packages",
        packages: [
          {
            name: "Starter Package",
            price: 425,
            priceLabel: "$425",
            tagline: "Product launches, seasonal campaigns and one-time content needs.",
            includes: [
              "30-minute photoshoot",
              "2× short-form videos (under 30 seconds)",
              "Online gallery delivery",
            ],
          },
          {
            name: "Growth Package",
            price: 725,
            priceLabel: "$725",
            tagline: "Building a content library, or batching a quarter at a time.",
            includes: [
              "1-hour photoshoot",
              "3× short-form videos (under 30 seconds)",
              "Content planning consultation",
              "Platform optimisation guidance",
              "Online gallery delivery",
            ],
            featured: true,
          },
          {
            name: "Brand Partnership",
            price: 950,
            priceLabel: "Starting at $950 / month",
            tagline: "Brands ready to scale, with consistent monthly content needs.",
            includes: [
              "Monthly content creation (customisable)",
              "1.5-hour photoshoot",
              "6+ short-form videos (under 30 seconds)",
              "Strategic content planning",
              "Priority scheduling",
              "Discounted rates for ongoing partnership",
            ],
          },
        ],
      },
    ],
    faqs: brandingFaqs,
  },

  // ---------------------------------------------------------------- HEADSHOTS
  {
    slug: "headshots",
    navLabel: "Headshots",
    cardBlurb: "Studio headshots for LinkedIn, casting and company sites.",
    cardPrice: "Starting at $125",
    seoTitle: "Professional Headshots in Baton Rouge, LA",
    seoDescription:
      "Professional headshots in Baton Rouge from $125 for three finished images — for LinkedIn, company sites and casting profiles, shot at the Picardy Ave studio.",
    h1: "Professional Headshot Photography in Baton Rouge, LA",
    eyebrow: "Headshot Investment",
    intro:
      "A headshot should look like you on a good day — not like a stock photo of someone in your job. Whether it's for work, for casting, or just to finally replace the one from four jobs ago, that's what we're going for.",
    body: [
      "Headshots start at $125 for three finished, retouched images. Sessions are shot at the studio on Picardy Ave in Baton Rouge, where the light is controlled and the whole thing takes far less time than people expect.",
      "You choose the background: navy blue, gray, dark gray, black or white. Navy and gray are the safe defaults for LinkedIn and corporate directories; black reads more editorial and works well for casting and personal branding; white is what most company style guides ask for. If you need to match an existing house style, send it over and I'll shoot to it.",
      "These are made for LinkedIn profiles, company websites, casting profiles, speaker bios and personal branding. Solid colours photograph best and busy patterns fight with your face, so bring a second option if you're torn between formal and business-casual — there's time to shoot both inside the session.",
      "Team headshot days work well too, either at the studio or on site at your office; message me with a headcount and I'll quote the day rather than the per-person rate. Turnaround is 4–7 days through an online gallery, with $50 rush editing available. All prices include tax.",
    ],
    locations: ["Picardy Ave studio", "On-site at Baton Rouge offices"],
    priceFrom: 125,
    schemaName: "Headshot Photography",
    hero: photo(
      "https://images-pw.pixieset.com/elementfield/eXAvRq/SV-58of68-6bf1bdba-1000.jpg",
      "Professional headshot in a teal blazer against a soft-focus modern office background in Baton Rouge"
    ),
    groups: [
      {
        title: "Headshot Sessions",
        packages: [
          {
            name: "General Headshots",
            price: 125,
            priceLabel: "$125 / 3 headshots",
            tagline:
              "Clean, high-quality headshots for LinkedIn, company websites, casting profiles and personal branding.",
            includes: [
              "3 finished, retouched headshots",
              "Choice of navy, gray, dark gray, black or white background",
              "Studio lighting at the Picardy Ave studio",
              "Online gallery",
            ],
            featured: true,
          },
        ],
        addOns: [
          "Additional finished headshots: quoted on request",
          "Team headshot days (studio or on-site): quoted per day",
          "Rush editing (2–3 day delivery): +$50",
        ],
      },
    ],
    faqs: headshotFaqs,
  },

  // -------------------------------------------------------- HOMECOMING / PROM
  {
    slug: "homecoming-prom",
    navLabel: "Homecoming & Prom",
    cardBlurb: "Group and couple portraits before the dance.",
    cardPrice: "Starting at $200",
    seoTitle: "Prom & Homecoming Photos in Baton Rouge, LA",
    seoDescription:
      "Prom and homecoming portraits in Baton Rouge for $200 — 30 minutes, 25+ edited images, couple, group and individual poses, delivered to an online and mobile gallery.",
    h1: "Prom & Homecoming Photography in Baton Rouge, LA",
    eyebrow: "Homecoming / Prom Investment",
    intro:
      "Prom night is a milestone you'll remember for the rest of your life. Whether you're going with your date, your best friend, or a group of fifteen, everybody gets their moment in front of the camera.",
    body: [
      "The session is $200 for 30 minutes, which is the right amount of time before everyone needs to leave. You get 25+ professionally edited images delivered through both an online gallery and a mobile app gallery, so the photos are on your phone and shareable the same way everything else is.",
      "Groups are where these get fun. The half hour is structured so nobody gets lost in the crowd: classic couple poses, interactive candid shots of the whole group, and individual portraits that actually look like you rather than like a row of people in formalwear.",
      "Locations are usually wherever the group is already meeting — a family home with good light, a park, downtown Baton Rouge, or the studio on Picardy Ave. Tell me where everyone's gathering and I'll work around the schedule; the shoot is built to fit into the night, not to take it over.",
      "Turnaround is 4–7 days, with $50 rush editing available if you want them up over the weekend. Prints, cards and print packages are available separately on the à la carte menu. All prices include tax.",
    ],
    locations: ["Baton Rouge", "Downtown Baton Rouge", "Baton Rouge parks", "Picardy Ave studio"],
    priceFrom: 200,
    schemaName: "Prom and Homecoming Photography",
    hero: photo(
      "https://images-pw.pixieset.com/elementfield/yAx7Pa/R5__0858-b41acccf-1000.jpg",
      "Formal group portrait in pink and gray attire under a tree canopy in Baton Rouge"
    ),
    groups: [
      {
        title: "Homecoming & Prom Portraits",
        packages: [
          {
            name: "Homecoming Portraits",
            price: 200,
            priceLabel: "$200",
            tagline:
              "From silly and youthful to serious and important — I'll be there to catch all of it.",
            includes: [
              "30 minutes of photography",
              "Professionally edited photos",
              "25+ digital images",
              "Couple, group and individual poses",
              "Online gallery",
              "Mobile app gallery",
            ],
            featured: true,
          },
        ],
        addOns: ["Rush editing (2–3 day delivery): +$50"],
      },
    ],
    faqs: homecomingFaqs,
  },

  // -------------------------------------------------------------- REAL ESTATE
  {
    slug: "real-estate",
    navLabel: "Real Estate",
    cardBlurb: "Listing photos, walkthrough video and drone coverage.",
    cardPrice: "Starting at $165",
    seoTitle: "Real Estate Photography in Baton Rouge, LA",
    seoDescription:
      "Real estate photography in Baton Rouge from $165 — 15 to 45 edited listing images, cinematic walkthrough video, drone and twilight, delivered in 2–3 days.",
    h1: "Real Estate Photography & Video in Baton Rouge, LA",
    eyebrow: "Real Estate Investment",
    intro:
      "Let the property speak for itself. Listing media that shows the layout honestly, holds the windows without blowing them out, and gives buyers a reason to book the showing.",
    body: [
      "Photo packages scale with the property. Fifteen images ($165) covers interior and exterior on a straightforward listing. Twenty-five ($225) adds detail shots — the updates and finishes a listing description can only claim. Thirty-five ($300) adds lifestyle framing and community amenities like pools and tennis courts, which is what larger homes and developments need.",
      "Video comes in three shapes: a 30–60 second cinematic highlight ($200) built for social and the top of a listing page, a 1–2 minute room-to-room walkthrough ($350) that gives buyers the real layout, or both together as a combo ($450). Video is delivered in horizontal or vertical format — vertical matters more than most agents expect.",
      "Listing bundles pair the two and are the better value on anything above entry level: Basic ($325), Standard ($450), Premium ($575) and Luxury ($700), the last of which includes a combo video, drone photo and video, and full property plus community coverage.",
      "Add-ons across all packages: drone photo (+$75), drone video (+$75), twilight edits (+$50, photo only), both horizontal and vertical video formats (+$50), a talking agent segment (+$100), and 24-hour rush delivery (+$50 photo, +$75 video). Standard turnaround is 2–3 days. Based in Baton Rouge and serving the surrounding areas; travel fees may apply outside the immediate area.",
    ],
    locations: [
      "Baton Rouge",
      "Prairieville",
      "Gonzales",
      "Zachary",
      "Denham Springs",
      "Greater Baton Rouge",
    ],
    priceFrom: 165,
    schemaName: "Real Estate Photography and Videography",
    hero: photo(
      "https://images-pw.pixieset.com/elementfield/4y0YMbV/DJI_0028-90081bb2-1000.jpg",
      "Aerial drone view of a white French Provincial home with manicured lawn and circular driveway near Baton Rouge"
    ),
    groups: [
      {
        title: "Photo Packages",
        packages: [
          {
            name: "15 Photo Package",
            price: 165,
            priceLabel: "$165",
            includes: [
              "15+ professionally edited images",
              "Interior + exterior coverage",
              "2–3 day turnaround",
            ],
          },
          {
            name: "25 Photo Package",
            price: 225,
            priceLabel: "$225",
            includes: [
              "25+ professionally edited images",
              "Interior + exterior",
              "Detail shots (updates, finishes)",
              "2–3 day turnaround",
            ],
          },
          {
            name: "35 Photo Package",
            price: 300,
            priceLabel: "$300",
            includes: [
              "35+ professionally edited images",
              "Interior + exterior",
              "Detail + lifestyle shots",
              "Amenities included (pool, tennis, etc.)",
              "2–3 day turnaround",
            ],
          },
        ],
        addOns: ["Drone photos: +$75", "Twilight edits: +$50", "Rush delivery (24 hr): +$50"],
      },
      {
        title: "Video Packages",
        packages: [
          {
            name: "Highlight Video",
            price: 200,
            priceLabel: "$200",
            includes: [
              "30–60 second cinematic video",
              "Focus on key features + flow",
              "Music + clean transitions",
              "Horizontal or vertical formats",
              "2–3 day turnaround",
            ],
          },
          {
            name: "Full Walkthrough Video",
            price: 350,
            priceLabel: "$350",
            includes: [
              "1–2 minute walkthrough",
              "Room-to-room coverage",
              "Natural, steady pacing",
              "Full layout feel of the home",
              "2–3 day turnaround",
            ],
          },
          {
            name: "Combo Videos",
            price: 450,
            priceLabel: "$450",
            includes: ["Both highlight video and walkthrough video", "2–3 day turnaround"],
          },
        ],
        addOns: [
          "Drone video: +$75",
          "Horizontal & vertical format: +$50",
          "Rush delivery (24 hr): +$75",
        ],
      },
      {
        title: "Photo & Video Bundles",
        intro: "The better value on anything above an entry-level listing.",
        packages: [
          {
            name: "Basic Listing Bundle",
            price: 325,
            priceLabel: "$325",
            includes: [
              "25+ professionally edited images",
              "Highlight video (30–45 sec)",
              "Interior + exterior coverage",
            ],
          },
          {
            name: "Standard Listing Bundle",
            price: 450,
            priceLabel: "$450",
            includes: [
              "35+ professionally edited images",
              "Highlight video (45–60 sec)",
              "Detail shots (updates, finishes)",
              "Amenities included (pool, tennis, etc.)",
            ],
          },
          {
            name: "Premium Listing Bundle",
            price: 575,
            priceLabel: "$575",
            includes: [
              "35–45 professionally edited images",
              "Full walkthrough video (1–2 min)",
              "Cinematic + detail shots",
              "Amenities + neighbourhood coverage",
            ],
            featured: true,
          },
          {
            name: "Luxury Listing Bundle",
            price: 700,
            priceLabel: "$700",
            includes: [
              "45+ professionally edited images",
              "Combo video (highlight + walkthrough)",
              "Drone photo + video included",
              "Full property + community coverage",
            ],
          },
        ],
        addOns: [
          "Talking agent segment: +$100",
          "Twilight edits: +$50 (photo only)",
          "Rush delivery (24 hr): +$50",
        ],
      },
    ],
    faqs: realEstateFaqs,
  },

  // --------------------------------------------------------- 360 VIRTUAL TOURS
  {
    slug: "360-virtual-tours",
    navLabel: "360 Virtual Tours",
    cardBlurb: "Interactive walkthroughs for listings, venues and storefronts.",
    cardPrice: "Quoted per property",
    seoTitle: "360 Virtual Tours in Baton Rouge, LA",
    seoDescription:
      "360° virtual tours in Baton Rouge for listings, venues and storefronts — navigable walkthroughs that embed in MLS listings, Google Business Profiles or your site.",
    h1: "360 Virtual Tours in Baton Rouge, LA",
    eyebrow: "360 Virtual Tours",
    intro:
      "A 360 tour lets someone walk your property from their phone. For listings it filters out the showings that were never going to convert; for venues and storefronts it answers the question every enquiry starts with — what does it actually look like inside?",
    body: [
      "Tours are built from 360° captures at set points through the space, stitched into a navigable walkthrough a viewer moves through room to room. The finished tour embeds directly into an MLS listing, a Google Business Profile, a venue's booking page or your own website, and works on desktop and mobile without an app.",
      "The strongest use cases around Baton Rouge are residential listings above the entry level, event venues taking bookings from out-of-town clients, short-term rentals, and storefronts and offices that want a Street View–style interior on their Google listing.",
      "Capture time depends on square footage and how many points the space needs. On a typical single-family listing, plan on the tour adding roughly an hour on top of a standard photo shoot — which is why booking it alongside a photo or video package is meaningfully cheaper than a separate visit: the property is already clean, staged and lit.",
      "Because scope varies so much by square footage and point count, tours are quoted per property rather than sold from a fixed card. Send the address, the approximate square footage and where you plan to host the tour, and I'll come back with a firm number.",
    ],
    locations: ["Baton Rouge", "Greater Baton Rouge", "Prairieville", "Gonzales", "Denham Springs"],
    schemaName: "360 Virtual Tour Photography",
    hero: photo(
      "https://images-pw.pixieset.com/elementfield/edjKElA/SVI_1972-2f31541e-1000.jpg",
      "Interior of a Baton Rouge event venue photographed for a 360 virtual tour"
    ),
    groups: [
      {
        title: "Virtual Tour Coverage",
        intro:
          // TODO(pricing): this service line has no published rate card. Replace the
          // quote-only card below with real tiers once the pricing model is set —
          // the shape is identical to the real-estate packages above.
          "Pricing is quoted per property. Tell me the square footage and where the tour will be hosted and I'll send an exact figure.",
        packages: [
          {
            name: "360 Virtual Tour",
            priceLabel: "Quoted per property",
            tagline: "Navigable room-to-room walkthrough, hosted and embeddable.",
            includes: [
              "360° capture throughout the space",
              "Stitched, navigable walkthrough",
              "Embeds in MLS, Google Business Profile or your own site",
              "Desktop and mobile, no app required",
            ],
            featured: true,
          },
        ],
        addOns: [
          "Booked alongside a real estate photo or video package: reduced rate (single visit)",
          "Drone exterior to open the tour: +$75",
        ],
      },
    ],
    faqs: virtualTourFaqs,
  },

  // --------------------------------------------------------------- À LA CARTE
  {
    slug: "a-la-carte",
    navLabel: "À La Carte",
    cardBlurb: "Prints, print packages, cards and design.",
    cardPrice: "Prints from $2.50",
    seoTitle: "Photo Print Pricing in Baton Rouge, LA",
    seoDescription:
      "Print pricing from a Baton Rouge photographer — 4x6 prints from $2.50, print packages from $27.50, and 4x6 and 5x7 cards from $30. Custom sizes available on request.",
    h1: "Prints & À La Carte Pricing — Baton Rouge, LA",
    eyebrow: "À La Carte Menu",
    intro:
      "Every session is delivered digitally, but files sitting in a gallery aren't the same as something on a wall. These are the most popular print sizes and packages — a range of other sizes is available, so just tell me what you have in mind.",
    body: [
      "Individual prints run from $2.50 for a 4x6 up to $22.50 for a 13x19, with 5x7 and 8.5x11 in between. Print packages bundle the common combinations at a lower per-print cost: the Mini package ($27.50), the Full package ($45.00) and the Premium package ($60.00), which is the one most people land on when they're covering both a wall and a set of gifts.",
      "Cards are available for graduation announcements, holiday cards and save-the-dates — 4x6 cards start at $30 and 5x7 cards at $35, with a design fee of $25–$50 depending on how custom the layout is.",
      "These are the popular options rather than the complete list. If you want a size that isn't here, or a large format piece for a specific wall, ask — I can source most sizes, and it's easier to get it right before printing than after.",
      "Prints can be ordered from any delivered gallery, whether the session was last week or two years ago. All prices include tax.",
    ],
    schemaName: "Photographic Prints",
    hero: photo(
      "https://images-pw.pixieset.com/elementfield/911730501/SymbolicVisual-23-7befcaea.jpg",
      "Outdoor portrait of a person lying on concrete near green foliage in Baton Rouge"
    ),
    groups: [
      {
        title: "Individual Prints",
        packages: [
          {
            name: "Small Prints",
            price: 2.5,
            priceLabel: "From $2.50",
            includes: ["4x6 — $2.50", "5x7 — $4.50", "8.5x11 — $13.50", "13x19 — $22.50"],
          },
        ],
      },
      {
        title: "Print Packages",
        packages: [
          {
            name: "Mini Package",
            price: 27.5,
            priceLabel: "$27.50",
            includes: ["3× 4x6", "2× 5x7", "1× 8.5x11"],
          },
          {
            name: "Full Package",
            price: 45,
            priceLabel: "$45.00",
            includes: ["3× 5x7", "1× 8.5x11", "1× 13x19"],
          },
          {
            name: "Premium Package",
            price: 60,
            priceLabel: "$60.00",
            includes: ["3× 4x6", "3× 5x7", "2× 8.5x11", "1× 13x19"],
            featured: true,
          },
        ],
      },
      {
        title: "Cards & Design",
        packages: [
          {
            name: "Cards",
            price: 30,
            priceLabel: "From $30",
            tagline: "Graduation announcements, holiday cards and save-the-dates.",
            includes: ["4x6 cards starting at $30", "5x7 cards starting at $35"],
          },
          {
            name: "Design Fee",
            price: 25,
            priceLabel: "$25–$50",
            tagline: "Layout and design, priced by how custom the piece is.",
            includes: ["Card and announcement layout", "Custom design work"],
          },
        ],
      },
    ],
    faqs: [],
  },
];

export const serviceBySlug = new Map(services.map((s) => [s.slug, s]));

export function getService(slug: string): Service | undefined {
  return serviceBySlug.get(slug);
}

/** Re-exported so the studio rental page can pull its FAQ from one place. */
export { studioRentalFaqs };
