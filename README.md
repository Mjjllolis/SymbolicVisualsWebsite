# SymbolicVisualsWebsite

The public marketing site for **Symbolic Visuals** — Mishawn Lolis, photographer
and videographer, Baton Rouge, LA. Replaces the Pixieset-hosted site at
symbolicvisuals.com.

Next.js 14 (App Router) · TypeScript · Tailwind · deployed to Vercel.

```bash
npm install
cp .env.example .env.local     # optional — everything degrades gracefully
npm run dev                    # http://localhost:3000

npm run build && npm run seo:audit   # both must be clean before deploying
```

Nothing in `.env.local` is required to run the site. Each integration has a
documented fallback: no GA ID means no analytics script, no Instagram token
means the feed becomes a profile link, no Firebase key means leads are emailed
but not stored, no SMTP credentials means the contact form reports the failure
honestly instead of pretending to send.

---

## Why this exists

A site audit found the Pixieset build limited in the ways that matter for a
local service business: no subdirectory support, thin SEO controls, no schema or
blog tooling, the business name reused as the `<title>` across pages, no
LocalBusiness markup, no real contact/location page, and image-heavy galleries
dragging Core Web Vitals.

Every one of those is addressed here, and **`SEO-CHECKLIST.md` is the contract** —
read it before adding a page. Two automated guards keep it honest:

- `pageMetadata()` (`src/lib/seo.ts`) throws during `next build` on a missing,
  brand-only or location-free title, a missing description, or a non-canonical path.
- `npm run seo:audit` catches what a per-page check cannot: a page exporting no
  metadata at all, duplicate titles or descriptions across the tree, multiple
  `<h1>`s, raw `<img>`, non-lowercase slugs.

## Layout

```
src/
  app/
    layout.tsx                  root metadata, fonts, LocalBusiness + Person JSON-LD
    page.tsx                    home
    portfolio/[category]/       weddings · senior-portraits · portraits · events
    pricing/[service]/          10 service pages, all data-driven
    lsu-graduation-photos/      dedicated high-intent local page
    studio-rental/  contact/  client-galleries/  journal/[slug]/
    api/contact/route.ts        lead email + optional Firestore persistence
    sitemap.ts  robots.ts  not-found.tsx
  components/
    JsonLd.tsx                  emits one structured-data block
    site/                       Header, Footer, Layout primitives, GalleryGrid,
                                PricingCards, FaqSection, ContactForm, MapEmbed,
                                InstagramFeed, Testimonials, Breadcrumbs, CtaBand,
                                Analytics
  lib/
    site.ts                     NAP, service areas, socials — single source of truth
    seo.ts                      the metadata contract (throws on violations)
    schema.ts                   every JSON-LD builder
    pricing.ts                  the pricing CMS — see below
    portfolio.ts  faqs.ts  testimonials.ts  blog.ts  nav.ts
    email.ts  leads.ts  firebase-admin.ts  instagram.ts
scripts/seo-audit.mjs           the CI-ready regression guard
```

## Editing content

Nothing below requires touching a component.

| To change | Edit |
| --- | --- |
| A price, package, add-on, or service page's body copy | `src/lib/pricing.ts` |
| Gallery images or alt text | `src/lib/portfolio.ts` |
| An FAQ (on-page **and** in schema — one source) | `src/lib/faqs.ts` |
| Address, phone, email, service areas, socials | `src/lib/site.ts` |
| Nav / IA (header, footer and sitemap all read it) | `src/lib/nav.ts` |
| A journal post | `src/lib/blog.ts` |

`src/lib/pricing.ts` is deliberately shaped so each `Service` maps 1:1 onto a
Firestore `pricing/{slug}` document. If pricing ever needs to be editable without
a deploy, swap the import for a fetch and no component changes.

## Integrations

- **Email** — Google Workspace SMTP via nodemailer, the same mailbox and App
  Password the client portal already uses, so deliverability from
  symbolicvisuals.com is a known quantity rather than something to re-earn. The
  From address must be a same-domain alias registered under Gmail → "Send mail
  as", or DKIM won't align and DMARC fails.
- **Lead persistence** — optional Firestore write via the portal's existing
  service account. Email is the one delivery path with no receipt; a second
  independent record is cheap insurance on the most valuable event on the site.
- **Instagram** — Graph API, fetched server-side and cached for an hour, rather
  than Instagram's ~100KB blocking embed script.
- **Analytics** — GA4, `afterInteractive`, production only.

## Open architecture decision — read before merging anything

This ships as a **separate repository** from the client portal
(`symbolicvisuals-projects`). That is a starting position, not a conclusion.

What has been done to keep the merge cheap if it is wanted later:

- Identical brand tokens. `src/app/globals.css` declares the same CSS variables
  as the portal's, value for value, and `tailwind.config.ts` surfaces them the
  same way. Components are portable between the two apps as-is.
- The same Next 14 / React 18 / Tailwind 3 / TypeScript 5 versions.
- The same email approach and env var names, and the same Firebase service
  account format.

The case for merging: one deploy, one component library, and `/portal` becomes a
real subdirectory of the marketing domain (which is worth something for SEO,
since subdirectories inherit domain authority in a way subdomains do not).

The case against: the portal is an authenticated, Stripe-connected application on
its own release cadence. Merging couples a marketing copy edit to a deploy that
can break billing, and puts the portal's dependency surface behind a public
marketing site.

**Recommendation: keep them separate until there is a concrete reason to merge** —
the likeliest one being wanting `symbolicvisuals.com/portal` instead of
`projects.symbolicvisuals.com/portal`. Decide before launch if so, because moving
the portal's URL afterwards means another redirect map.

## Placeholder assets — must be replaced before launch

Gallery images currently point at the Pixieset CDN so the scaffold renders real
photographs rather than grey boxes. Move them into `/public` (or Firebase
Storage / a CDN bucket) and delete the `remotePatterns` entry in
`next.config.mjs`. Third-party image hosting puts a DNS lookup and a TLS
handshake in front of the largest element on the page — exactly the Core Web
Vitals problem this migration exists to fix.

See `public/README.md` for the other assets still needed, and section 5 of
`SEO-CHECKLIST.md` for the full pre-launch list.
