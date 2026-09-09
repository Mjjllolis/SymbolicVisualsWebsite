// Blog / resources.
//
// This section exists for one reason: local search intent the service pages
// cannot answer without going off-topic ("how much do senior photos cost in
// Baton Rouge", "best LSU photo spots", seasonal mini-session announcements).
// Pixieset had no usable blog tooling, which is a large part of why the site
// moved.
//
// Posts are typed objects with the body as an array of blocks, so a post can
// move to Firestore later without changing the rendering component. Every post
// carries its own title/description — the same SEO contract as any other page.
//
// Only publish posts that are actually written. An empty section outranks a
// section full of thin stubs.

export type BlockNode =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  /** The on-page H1. Usually the plain-language version of the search query. */
  h1: string;
  seoTitle: string;
  seoDescription: string;
  /** ISO date. Drives sitemap lastModified and the Article schema. */
  date: string;
  updated?: string;
  /** One line under the H1 and on the index card. */
  excerpt: string;
  body: BlockNode[];
  /** Related service slug from lib/pricing.ts — renders a CTA at the foot. */
  relatedService?: string;
};

export const posts: Post[] = [
  {
    slug: "how-much-do-senior-photos-cost-in-baton-rouge",
    title: "How much do senior photos cost in Baton Rouge?",
    h1: "How Much Do Senior Photos Cost in Baton Rouge?",
    seoTitle: "How Much Do Senior Photos Cost in Baton Rouge?",
    seoDescription:
      "Real senior portrait prices in Baton Rouge — what a $225 mini, a $375 full session and a $550 extended session each get you, and what actually drives the difference.",
    date: "2026-09-09",
    excerpt:
      "A straight answer with real numbers: what each session length costs in Baton Rouge, what you get for it, and how to tell which one you actually need.",
    relatedService: "senior-portraits",
    body: [
      {
        type: "p",
        text: "Most photographers answer this with \"it depends,\" which helps nobody. Here are the actual numbers I charge in Baton Rouge, what each one includes, and how to work out which session fits before you spend anything.",
      },
      { type: "h2", text: "The short answer" },
      {
        type: "p",
        text: "Senior sessions in Baton Rouge run from $225 to $550 depending on length. A 30-minute mini is $225 and delivers 25+ edited images. A full hour is $375 with 45+ images. The extended session is $550 for 90 minutes and 65+ images. All three include professional editing, an online gallery, and tax.",
      },
      { type: "h2", text: "What actually changes between them" },
      {
        type: "p",
        text: "Time and outfit changes, mostly — and those two drive everything else. A mini is one outfit at one location; you get a clean, well-shot set and you're done. A full session gives room for two to three outfits, which usually means one dressed-up look and one that's actually you. The extended session is the one to book if you want a second location, because moving across town eats fifteen minutes of any session that has to include it.",
      },
      { type: "h2", text: "What to budget beyond the session fee" },
      {
        type: "ul",
        items: [
          "Prints: individual prints run $2.50 to $22.50; packages start at $27.50.",
          "Graduation cards: 4x6 from $30, 5x7 from $35, plus a $25–$50 design fee.",
          "Rush editing: $50 to move delivery from 4–7 days down to 2–3.",
          "Travel: sessions well outside the Baton Rouge area carry a travel fee agreed before booking.",
        ],
      },
      { type: "h2", text: "Where the money actually shows up" },
      {
        type: "p",
        text: "Not in gear — everyone shooting professionally in this city has capable cameras. It shows up in direction. The reason a session runs an hour rather than twenty minutes is that most people need the first ten to stop feeling watched, and everything worth keeping happens after that. Paying for a longer session is mostly paying for the part where you've forgotten the camera is there.",
      },
      { type: "h2", text: "Booking" },
      {
        type: "p",
        text: "A 10% non-refundable retainer holds your date and comes off the total, with the balance due the day of the session. Fall dates go first — if you want autumn light on the LSU Quad, that's a summer conversation, not an October one.",
      },
    ],
  },
];

export const postBySlug = new Map(posts.map((p) => [p.slug, p]));

export function getPost(slug: string): Post | undefined {
  return postBySlug.get(slug);
}
