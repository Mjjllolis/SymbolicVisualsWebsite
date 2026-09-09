/**
 * Next config — image optimisation + the Pixieset migration redirect map.
 *
 * ## Redirects
 *
 * Every URL the old Pixieset site had indexed is 301'd to its new lowercase,
 * hyphenated home. Three details matter and are easy to get wrong:
 *
 * 1. `statusCode: 301`, not `permanent: true`. Next's `permanent` emits a 308.
 *    Google treats the two identically, but plenty of SEO tooling, older
 *    crawlers and third-party link checkers only special-case 301 — and this map
 *    exists precisely to be legible to those tools during the migration.
 *
 * 2. Both the slashed and unslashed form of each old slug is listed. Pixieset
 *    published trailing slashes ("/Senior-Prices/"), so that is the form Google
 *    has indexed and the form real inbound links use. Without the slashed entry,
 *    Next's own trailing-slash normalisation fires first and the visitor takes
 *    two hops (308 then 301) instead of one.
 *
 * 3. `skipTrailingSlashRedirect` turns that built-in normalisation off so the
 *    entries above win. The final catch-all rule puts it back for every other
 *    route, keeping one canonical slash-free URL per page.
 *
 * Old-slug casing is preserved exactly — Next matches sources case-sensitively,
 * and Google indexed the capitalised forms.
 *
 * Do not delete entries here when a page is renamed later; add another hop
 * instead. Losing these is losing the link equity the migration exists to keep.
 */

/** Old Pixieset slug -> new route. */
const PIXIESET_SLUGS = [
  // Portfolio
  ["/Weddings", "/portfolio/weddings"],
  ["/SeniorPortraits", "/portfolio/senior-portraits"],
  ["/Portraits", "/portfolio/portraits"],
  ["/Events", "/portfolio/events"],

  // Pricing ("Investment" on the old site)
  ["/investment", "/pricing"],
  ["/Wedding-Prices", "/pricing/weddings"],
  ["/Senior-Prices", "/pricing/senior-portraits"],
  ["/Portrait-Prices", "/pricing/portraits"],
  ["/Formal-Prices", "/pricing/homecoming-prom"],
  ["/Headshot-Prices", "/pricing/headshots"],
  ["/Branding-Prices", "/pricing/branding"],
  ["/real-estate", "/pricing/real-estate"],
  ["/A-La-Carte", "/pricing/a-la-carte"],

  // Everything else
  ["/galleries", "/client-galleries"],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  skipTrailingSlashRedirect: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // TEMPORARY: placeholder imagery is still served from the Pixieset CDN so
      // the scaffold renders real photographs. Replace with assets in /public
      // (or a Firebase Storage / CDN bucket) before launch, then drop this.
      { protocol: "https", hostname: "images-pw.pixieset.com" },
    ],
  },
  async redirects() {
    return [
      ...PIXIESET_SLUGS.flatMap(([source, destination]) => [
        { source, destination, statusCode: 301 },
        { source: `${source}/`, destination, statusCode: 301 },
      ]),
      // Canonicalise everything else to the slash-free form. Must stay last:
      // redirects are evaluated in order, and this would otherwise swallow the
      // slashed old-slug entries above.
      { source: "/:path+/", destination: "/:path+", statusCode: 301 },
    ];
  },
};

export default nextConfig;
