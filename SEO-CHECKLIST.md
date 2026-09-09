# SEO Checklist — symbolicvisuals.com

The requirements from the site audit that drove this rebuild, plus how each one
is enforced in code. **This file is the contract.** If a requirement below stops
being true, that is a regression, not a preference.

Two automated guards back it up:

| Guard | Runs | Catches |
| --- | --- | --- |
| `pageMetadata()` in `src/lib/seo.ts` | every `next build` | a page with a missing, brand-only, or location-free title; a missing description; a non-canonical path |
| `npm run seo:audit` | manually / in CI | a page that exports no metadata at all; duplicate titles or descriptions; multiple `<h1>`s; raw `<img>`; non-lowercase slugs |

Run both before every deploy. `seo:audit` exits non-zero on failure, so it drops
straight into CI.

---

## 1. Global — status

- [x] **Unique, keyword-targeted `<title>` per page**, naming the service *and*
      "Baton Rouge". Enforced: `pageMetadata()` throws on a title that is just
      the business name or that names no location (opt out with `local: false`).
      Titles are written short because `app/layout.tsx` appends
      `| Symbolic Visuals`; the pair has to fit ~60 characters.
- [x] **Unique meta description per page**, written for search intent —
      service + location + a concrete detail (a price, what's included).
      Duplicates fail `seo:audit`; lengths outside 70–165 chars warn.
- [x] **LocalBusiness / Photographer schema sitewide.** `localBusinessSchema()`
      in `src/lib/schema.ts`, emitted once from the root layout as
      `["LocalBusiness","ProfessionalService"]` with `additionalType` pointing at
      the photographer occupation (schema.org has no `Photographer` type).
      Includes address, geo, hours, `areaServed`, `sameAs` and `founder`.
- [x] **Service schema on every pricing page.** `serviceSchema()`, with the
      on-page package cards mirrored into `hasOfferCatalog` so the markup matches
      what a visitor sees.
- [x] **FAQPage schema wherever FAQ content exists.** `faqPageSchema()`. Answers
      render inside `<details>`, so they are in the DOM on first paint — Google
      rejects FAQ markup whose answers are JS-gated.
- [x] **BreadcrumbList** on every page below the top level, paired with visible
      breadcrumbs.
- [x] **ImageGallery schema** on portfolio category pages.
- [x] **XML sitemap** at `/sitemap.xml`, derived from the same `src/lib/` data
      the pages render from, so nothing can be published-but-unlisted.
- [x] **robots.txt** at `/robots.txt`, referencing the sitemap.
- [x] **Lowercase, hyphenated slugs** (`/pricing/senior-portraits`). Enforced by
      `seo:audit`.
- [x] **Descriptive alt text on every image**, service + location where natural.
      Policy is documented at the top of `src/lib/portfolio.ts`: alt describes
      the frame first; the city is appended to roughly a third of a gallery, not
      all of it. Raw `<img>` fails `seo:audit`.
- [x] **Core Web Vitals.** `next/image` everywhere with per-breakpoint `sizes`;
      `priority` only on the LCP image; CSS-column masonry so galleries cause no
      layout shift; a CSS-only header and FAQ (no JS); the map is a lazy iframe,
      not the Maps SDK; the Instagram feed is fetched server-side and cached
      rather than loading Instagram's embed script.

- [ ] **Connect Google Search Console** — launch day. Verify by DNS TXT record on
      `symbolicvisuals.com` (survives redeploys, unlike file verification), then
      submit `https://www.symbolicvisuals.com/sitemap.xml`.
- [ ] **Set `NEXT_PUBLIC_GA_ID`** in production only. Left blank, the analytics
      component renders nothing, keeping dev and preview deploys out of the
      property.

## 2. Local SEO — status

- [x] "Baton Rouge" in the homepage H1, every service page title and H1, and the
      footer.
- [x] **Dedicated Contact / Location page** (`/contact`) with the full NAP block
      beside an embedded map — not buried in a paragraph, which is how the old
      site had it.
- [x] **Dedicated LSU Graduation page** (`/lsu-graduation-photos`) — the audit
      flagged this as a distinct, high-intent local term the old site never
      targeted despite already having the work and the reviews. It is a real
      page with its own gallery, FAQ, Service schema and testimonial, not a
      doorway page.
- [x] Sub-areas and landmarks named where true: LSU campus, the Quad, Memorial
      Tower, the tiger statue, the Parade Ground oaks, the LSU lakes, downtown
      Baton Rouge, Zachary, Prairieville, Gonzales, Denham Springs.
- [x] NAP is defined once, in `src/lib/site.ts`, and read by the footer, the
      contact page, the schema and the emails. It cannot drift.

- [ ] **Add the phone number.** `NAP.telephone` is deliberately empty — the
      current Pixieset site publishes no number anywhere, and an invented one
      would poison the schema. Copy it from the Google Business Profile in the
      exact format GBP shows, and it flows everywhere automatically. Every
      consumer omits the field while it is blank, so nothing breaks meanwhile.
- [ ] **Verify NAP matches Google Business Profile and Facebook character for
      character** — including "Suite A" vs "Ste A" and "LA" vs "Louisiana".
      Inconsistent NAP across citations is one of the most common local ranking
      drags, and the old site writes it "7931 PICARDY AVE STE A, BATON ROUGE LA,
      70809".
- [ ] **Confirm the studio coordinates** in `GEO` (`src/lib/site.ts`). They are
      approximate for 7931 Picardy Ave; drop a pin in Google Maps and paste the
      exact pair.

## 3. Content depth — status

Every service page carries:

- [x] An H1 naming service + location ("Senior Portrait Photography in Baton
      Rouge, LA"). Exactly one per page, enforced by `seo:audit`.
- [x] 150–300 words of substantive body copy — what's included, how sessions
      work, which locations get used — not just a tone-setting intro. Lives in
      the `body` array of each service in `src/lib/pricing.ts`.
- [x] A 3–6 question FAQ (`src/lib/faqs.ts`), drawn from the real questions on
      the current site plus the ones clients actually ask, grounded in published
      facts (turnaround, retainer terms, gear, travel policy).
- [x] Scannable tiered pricing cards — the part of the old site that worked, kept.

## 4. Migration — status

- [x] **All 14 old Pixieset URLs 301 to their new homes**, in a single hop,
      including the trailing-slash form Google actually indexed. See the comment
      block at the top of `next.config.mjs` for why this uses `statusCode: 301`
      rather than `permanent: true`, and why `skipTrailingSlashRedirect` is on.

      | Old | New |
      | --- | --- |
      | `/Weddings/` | `/portfolio/weddings` |
      | `/SeniorPortraits/` | `/portfolio/senior-portraits` |
      | `/Portraits/` | `/portfolio/portraits` |
      | `/Events/` | `/portfolio/events` |
      | `/investment/` | `/pricing` |
      | `/Wedding-Prices/` | `/pricing/weddings` |
      | `/Senior-Prices/` | `/pricing/senior-portraits` |
      | `/Portrait-Prices/` | `/pricing/portraits` |
      | `/Formal-Prices/` | `/pricing/homecoming-prom` |
      | `/Headshot-Prices/` | `/pricing/headshots` |
      | `/Branding-Prices/` | `/pricing/branding` |
      | `/real-estate/` | `/pricing/real-estate` |
      | `/A-La-Carte/` | `/pricing/a-la-carte` |
      | `/galleries/` | `/client-galleries` |

      `/portfolio/` and `/contact/` keep their paths and are canonicalised to the
      slash-free form by the catch-all rule.

- [x] A real 404 that routes people onward, for anything that slips through.

- [ ] **After launch, watch Search Console's "Not found (404)" report.** Any old
      URL showing up there is a redirect that should exist — add it to
      `PIXIESET_SLUGS` in `next.config.mjs`.
- [ ] **Keep `www.` consistent.** `SITE_URL` is `https://www.symbolicvisuals.com`
      to match the current canonical host. If the apex is chosen instead, change
      `SITE_URL` *and* set the host redirect at the DNS/Vercel layer — a split
      between the two halves the site's authority.

## 5. Before launch — outstanding

- [ ] **Replace the placeholder imagery.** Every gallery `src` currently points
      at the Pixieset CDN so the scaffold renders real photographs. Move them
      into `/public` (or Firebase Storage / a CDN bucket), then delete the
      `remotePatterns` entry in `next.config.mjs`. Third-party image hosting puts
      a DNS lookup and a TLS handshake in front of the largest element on the
      page — the exact Core Web Vitals problem this migration is meant to fix.
- [ ] **Add `/public/og-default.jpg` (1200×630) and `/public/logo.png`.** Both
      are referenced by the LocalBusiness schema and the default OG tags and are
      currently 404s. See `public/README.md`.
- [ ] **Add a favicon set.**
- [ ] **Confirm the real estate starting price.** The old `/investment/` index
      card says "Starting at $185" while `/real-estate/` itself lists the entry
      package at $165. `$165` is used here, on the grounds that the detail page
      is likelier to be current — but confirm before launch.
- [ ] **Set 360 virtual tour pricing.** That service line has no published rate
      card anywhere on the current site, so `/pricing/360-virtual-tours` ships as
      quote-only with a `TODO(pricing)` marking the spot. Real tiers slot into
      the same shape as the real-estate packages.
- [ ] **Pull the remaining two homepage testimonials.** Only the Amy Crawford
      quote could be read off the live carousel; the other two are not
      reproduced rather than paraphrased. Google Business Profile reviews are the
      better source — a review quoted on-site *and* visible on GBP reinforces
      both.
- [ ] **Verify contact-form deliverability from the production domain.** Send a
      real test to a Gmail address and to an Outlook address, and check it lands
      in the inbox rather than spam. The From address must be an alias on
      `GMAIL_USER`, on the same domain, and registered under Gmail → Settings →
      Accounts → "Send mail as", or DKIM won't align and DMARC will fail.
- [ ] **Instagram feed:** connect @symbolicvisuals to a Facebook Page, generate a
      long-lived Graph API token, set `INSTAGRAM_ACCESS_TOKEN`, and put a
      60-day refresh on the calendar. Unset, the feed degrades to a profile link
      rather than erroring.

## 6. Future content — the reason the journal exists

Pixieset had no usable blog tooling, which is a large part of why the site moved.
`/journal` ships with one real, complete post. Planned next, in rough priority
order by search intent:

1. Best LSU photo spots for graduation pictures
2. How much does a wedding photographer cost in Baton Rouge?
3. What to wear for senior portraits
4. Best portrait locations in Baton Rouge (parks, downtown, the lakes)
5. Seasonal mini-session announcements (fall, holiday, spring)
6. How to prepare your home for real estate photos

**Only publish posts that are actually written.** An empty section outranks a
section full of thin stubs.

## 7. Adding a page — the rules

1. Export `metadata = pageMetadata({ title, description, path })`, or a
   `generateMetadata` that returns it. Nothing else is acceptable.
2. Exactly one `<h1>`, naming the service and the city.
3. 150+ words of real body copy. If there isn't 150 words to say, the content
   probably belongs on an existing page.
4. Emit `breadcrumbSchema()` alongside visible `<Breadcrumbs />`.
5. Emit `serviceSchema()` if it sells something, `faqPageSchema()` if it has an
   FAQ. FAQ answers must be visible.
6. Add it to `src/lib/nav.ts` so the header, footer and sitemap all pick it up.
7. Images through `next/image`, with real alt text.
8. Run `npm run build && npm run seo:audit`. Both must be clean.
