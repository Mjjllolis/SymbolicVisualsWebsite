// ---------------------------------------------------------------------------
// Portfolio galleries.
//
// IMAGES ARE TEMPORARY. Every src below points at the Pixieset CDN that serves
// the current site, so the scaffold renders real photographs instead of grey
// boxes. Before launch these move to /public (or Firebase Storage / a CDN
// bucket) and the remotePattern in next.config.mjs comes out — Core Web Vitals
// was one of the reasons for leaving Pixieset, and third-party image hosting
// puts a DNS lookup and a TLS handshake in front of the largest element on the
// page.
//
// ALT TEXT POLICY. Alt describes what is in the frame, first and always. The
// service and city are appended to roughly a third of the images — enough for
// Google Images to read the set as local, few enough that a screen-reader user
// isn't told "Baton Rouge" sixteen times on one page. Alt that already names
// LSU or Baton Rouge is left alone. Never write alt that is just a filename.
// ---------------------------------------------------------------------------

import { byCategory } from "./library";

export type Photo = {
  src: string;
  alt: string;
  /** Intrinsic ratio hint for the masonry grid; defaults to portrait. */
  orientation?: "portrait" | "landscape" | "square";
};

/** Terse constructor so the data below stays readable at a glance. */
export function photo(src: string, alt: string, orientation?: Photo["orientation"]): Photo {
  return { src, alt, ...(orientation ? { orientation } : {}) };
}

export type GalleryCategory = {
  slug: string;
  /** Nav + card label. */
  label: string;
  /** The line under the label on the portfolio index — kept from the old site. */
  kicker: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  /** Links the gallery to the page that sells the service. */
  pricingSlug: string;
  cover: Photo;
  photos: Photo[];
};

export const galleries: GalleryCategory[] = [
  {
    slug: "weddings",
    label: "Weddings",
    kicker: "The Big Day",
    h1: "Wedding Photography Portfolio — Baton Rouge, LA",
    seoTitle: "Wedding Photography Portfolio — Baton Rouge",
    seoDescription: "Baton Rouge wedding photography — ceremonies, first dances, portraits and details, shot at chapels, barn venues and reception halls across south Louisiana.",
    intro: "Ceremonies, first looks, first dances and the quiet minutes in between, shot at chapels, barn venues and reception halls across Baton Rouge and south Louisiana.",
    pricingSlug: "weddings",
    cover: photo("https://images-pw.pixieset.com/elementfield/086033541/a2ef4a36f512ad7b9015abfe80f499a7-a37fe4fb.jpg", "Black and white romantic moment captured during outdoor wedding photoshoot — Baton Rouge wedding photography"),
    photos: [
      ...byCategory("bridal", "wedding"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/a2ef4a36f512ad7b9015abfe80f499a7-a37fe4fb.jpg", "Black and white romantic moment captured during outdoor wedding photoshoot — Baton Rouge wedding photography"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/861e99a12b0b7381ab8e3b5d269801b2-40312fcb.jpg", "Romantic first dance moment in rustic barn wedding reception setting"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/1ce295e998273a2f1fbf028e4fe34d61-89843791.jpg", "Bride in elegant fitted wedding dress poses in front of rustic barn doors with holiday wreaths"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/b54adecad359dddb2cbfecb41ab31a3c-7b33b562.jpg", "Back view of newlyweds standing together during sunset wedding photography session — Baton Rouge wedding photography"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/b270ebe7bfed6d1108979efb372e96c6-daf6f372.jpg", "Wedding couple sharing cake feeding moment against wall of vintage photographs"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/ff8127cdf6f5494a994342a44169d49b-28417181.jpg", "A romantic black and white wedding photo of a couple embracing by a lake at sunset"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/19fa85c9762856e19371e021705aa1d9-0d922cd0.jpg", "A bride in an elegant white dress poses in front of rustic wooden doors decorated with wreaths — Baton Rouge wedding photography"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/5dfd30a078c13093e15664b0ff42347b-5a1718b2.jpg", "A romantic sunset wedding photo of a groom carrying his bride outdoors"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/59e83ca493b41b02686e18162b92f6f2-9b3ef1d5.JPG", "Close-up of white wedding dress bodice with crystal beading and ruched detail"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/f4a5e6eb4671e3d3ef1c9d904f4fe82c-ce7f4143.jpg", "Black and white photo of wedding party lounging together on bed in matching robes — Baton Rouge wedding photography"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/1d407dbaad816fb705e627bbe297da80-3cc8c3b0.jpg", "Black and white wedding photo showing bride in traditional dress and veil with bridesmaids in background"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/70e7c8bfb3622bb64650c7f32439c4e1-151fdfe8-1000.jpg", "A formal portrait of a groom in a cream colored suit adjusting his jacket"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/7d6e42493c9003f8401754dee7f41ccb-b02d6979-1000.jpg", "A wedding ceremony in progress with the wedding party lined up in light colored attire — Baton Rouge wedding photography"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/5dd16ad9eff293d69b382175ff19da91-e35fad9a-1000.jpg", "Close-up of wedding rings and hands against a white dress background"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/d5535482d2f272202e2d0783c9082487-ac556051-1000.jpg", "A joyful newlywed couple celebrating with raised arms in a reception hall"),
      photo("https://images-pw.pixieset.com/elementfield/086033541/8bf067f61398fe2fccf68437a0836332-37263a77-1000.jpg", "A stunning bridal portrait in a rustic wooden hallway featuring a lace wedding gown with long train — Baton Rouge wedding photography"),
    ],
  },
  {
    slug: "senior-portraits",
    label: "Senior Portraits",
    kicker: "Beginning of a Journey",
    h1: "Senior Portrait & LSU Graduation Photography Portfolio — Baton Rouge, LA",
    seoTitle: "Senior & LSU Graduation Portfolio — Baton Rouge",
    seoDescription: "Senior portrait and LSU graduation photography from Baton Rouge — cap and gown sessions on LSU's campus, at the Memorial Tower, downtown and in-studio.",
    intro: "High school seniors and LSU graduates, shot on campus at the Quad and Memorial Tower, downtown, and in the Picardy Ave studio.",
    pricingSlug: "senior-portraits",
    cover: photo("https://images-pw.pixieset.com/elementfield/671233541/D35A1748-71FC-495F-A5E7-23C61103431E-54cbb184.jpeg", "Person sitting on white church steps in front of Gothic architecture — Baton Rouge senior portrait session"),
    photos: [
      ...byCategory("senior"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/D35A1748-71FC-495F-A5E7-23C61103431E-54cbb184.jpeg", "Person sitting on white church steps in front of Gothic architecture — Baton Rouge senior portrait session"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/B7ED99A2-8C3E-445F-B671-03C9C1FF1199-4b2f36e9.jpeg", "Graduate in purple academic regalia poses with LSU tiger statue on campus"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/E23E0B17-A037-498D-9FFA-4C9EFAD05A22-80dfa380.jpeg", "Someone in a teal dress tosses a straw hat while posing for a casual photo outdoors"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/3216FA3A-F231-4506-A6AC-EEC447431893-5cc5fae0.jpeg", "Someone in a pink patterned top poses casually against a large tree trunk — Baton Rouge senior portrait session"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/046C371A-0AC4-41EE-9EB5-05A744B70584-a7a637aa.jpeg", "Graduate in lime green dress holds diploma folder while posing against striped background"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/11FE5F5E-015D-4C18-81F4-8F82A8844667-69a270dc.jpeg", "Young person in black tank top lying on grass smiling at camera on sunny day"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/9B135487-42AF-4F3B-9A46-E8563573B6A2-3f80f321.jpeg", "Graduate in blue cap and gown tossing graduation cap in celebration — Baton Rouge senior portrait session"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/0B7C4444-E7C2-4515-9174-EE82E544F3E1-a42d3d0c.jpeg", "Person in black top and teal skirt holding straw hat with hair blowing in wind"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/2D22DDFA-9069-4DB0-9E72-8FDBC6909E18-50da248c.jpeg", "Person sitting on yellow lined road under arching trees"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/B44CF087-660B-491C-B8DB-84108805EFC9-4257acca.jpeg", "Person in pink top and blue shorts posing on empty street at sunset — Baton Rouge senior portrait session"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/C4368954-D4B3-462B-AD13-438D623CF626-5813b44a.jpeg", "Graduate in white cap and gown with maroon stole smiling outdoors during golden hour"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/3DE19B2D-326D-40F9-B4F2-2209754DA809-8957975d.jpeg", "Graduate in green regalia holding framed photo during graduation photoshoot"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/F0A86C35-9024-4CDB-A338-57353316A19C-be09424a.jpeg", "Graduate playing with green graduation gown during outdoor photo session — Baton Rouge senior portrait session"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/84ADAF09-F1E1-4DFF-B7B0-FBBD70EE1622-77641d09.jpeg", "A rustic portrait of someone resting in casual plaid and jeans on hay bales in a barn setting"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/E70D7D5B-4378-4C1C-A2F5-40461BD8362A-88d2c181.jpeg", "A figure in plaid and cowboy hat looking upward while sitting in a rustic barn doorway"),
      photo("https://images-pw.pixieset.com/elementfield/671233541/87610e5d12c5a541ffde8136de8a81b7-81298414.jpg", "Young person in casual white shirt and khakis standing in a sunlit park setting — Baton Rouge senior portrait session"),
    ],
  },
  {
    slug: "portraits",
    label: "Portraits",
    kicker: "Express Yourself",
    h1: "Portrait Photography Portfolio — Baton Rouge, LA",
    seoTitle: "Portrait Photography Portfolio — Baton Rouge",
    seoDescription: "Portrait photography from Baton Rouge — families, couples, maternity, professional and creative concept sessions shot on location and in the Picardy Ave studio.",
    intro: "Families, couples, maternity, professional portraits and the concept shoots nobody had asked for until they did.",
    pricingSlug: "portraits",
    cover: photo("https://images-pw.pixieset.com/elementfield/917268101/ML__8798-75dbd1d1.jpg", "Person with long blonde hair sharing a tender moment with a brown horse at sunset — Baton Rouge portrait session"),
    photos: [
      ...byCategory("engagement", "portrait", "family"),
      photo("https://images-pw.pixieset.com/elementfield/917268101/ML__8798-75dbd1d1.jpg", "Person with long blonde hair sharing a tender moment with a brown horse at sunset — Baton Rouge portrait session"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SVI_0062-026524be-1000.jpg", "Healthcare worker explains medical information to patient resting in hospital bed while reviewing documents together"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SV-23of68-0be4fe6f-1000.jpg", "Professional in a gray blazer and pink top sits at desk with tablet while working in modern office with decorative shelving"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SV-58of68-6bf1bdba-1000.jpg", "Professional portrait in teal blazer and yellow top against soft-focus office background with modern decor and plants — Baton Rouge portrait session"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SVI_0003-d45340c9-1000.jpg", "Two women in flowing summer dresses sit together at base of tree in sunlit garden setting"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SVI_0208-26e4c23a-1000.jpg", "Two women in sundresses laugh and pose together on a wooden boardwalk surrounded by tall grass and greenery"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SVI_0381-03379f6b-1000.jpg", "Two friends wearing summer dresses share candid laughs and hugs in a sunlit outdoor garden setting — Baton Rouge portrait session"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SVI_0050-ec9431c0-1000.jpg", "A group of people wearing blue and white outfits poses together on a sunlit grassy lawn"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SVI_0760-fc118810-1000.jpg", "Model in white lingerie poses seductively on a pink background in six consecutive studio shots"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SVI_0844-0ea60ae3-1000.jpg", "White cowboy boots and disco balls create a retro disco western vibe against a pink background — Baton Rouge portrait session"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SVI_0857-b9d79694-1000.jpg", "A woman in a white dress sits elegantly on a dark wooden stool against a pink background with disco balls nearby"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SVI_0244-8b15c0cc-1000.jpg", "Professional wearing a black blazer and red shoes poses with a director's chair in a studio setting"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SVI_0454-aec69d9d-1000.jpg", "Multiple shots of a person wearing a vibrant geometric print dress against a bright yellow background — Baton Rouge portrait session"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SVI_3492-9b9614f0-1000.jpg", "A couple shares a romantic moment dancing together in a sunlit meadow filled with wildflowers and tall grass"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SVI_4112-69219603-1000.jpg", "A couple embraces intimately in a field of white wildflowers during a outdoor photo session"),
      photo("https://images-pw.pixieset.com/elementfield/eXAvRq/SVI_0088-0aea4a18-1000.jpg", "Runner tying white athletic shoelaces on red running track surface — Baton Rouge portrait session"),
    ],
  },
  {
    slug: "events",
    label: "Events",
    kicker: "A Time to Remember",
    h1: "Event Photography Portfolio — Baton Rouge, LA",
    seoTitle: "Event Photography Portfolio — Baton Rouge",
    seoDescription: "Event photography from Baton Rouge — birthdays, showers, recitals, banquets and corporate events, covering details, candids and group portraits.",
    intro: "Birthdays, showers, recitals, banquets and corporate events — the details you planned and the moments you missed while hosting.",
    pricingSlug: "events",
    cover: photo("https://images-pw.pixieset.com/elementfield/693110201/Events-01-a2b2821d.jpg", "Gold 'Baby Ferguson' cake topper adorned with dried flowers on neutral background — Baton Rouge event photography"),
    photos: [
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-01-a2b2821d.jpg", "Gold 'Baby Ferguson' cake topper adorned with dried flowers on neutral background — Baton Rouge event photography"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-02-0c82d996.jpg", "Framed photos beside vintage-style lamp creating cozy ambiance with warm lighting"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-04-1fbd045d.jpg", "People dancing and laughing under string lights at indoor celebration with decorative wall backdrop"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-03-51059c1b.jpg", "Couple sharing joyful moment together on couch with ambient lighting and patterned backdrop — Baton Rouge event photography"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-05-9028340c.jpg", "Dancer in white leotard leaps gracefully against red and black backdrop with artistic swirls"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-06-6d6f7fdd.jpg", "Modern dancers perform in flowing dresses against dramatic red backdrop with white design elements"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-07-7bb7f8c9.jpg", "A group celebrates around a decorated table with birthday cakes and colorful party decorations — Baton Rouge event photography"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-09-c4cc23f9.jpg", "Three young women pose together in front of a decorated wall with 2020 signage and blue flowers"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-08-0b32e7e0.jpg", "A man in a beige hoodie and blue jeans crouches down against a wooden fence background"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-11-8db9368b.jpg", "A decorative 'love' sign with illuminated marquee bulbs sits on a dark surface — Baton Rouge event photography"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-10-5e53a6c9.jpg", "Two friends pose with props in front of a senior-themed chalkboard backdrop"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-13-2ed6b9e0.jpg", "An emotional embrace between a bride and wedding guest during a reception"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-14-63bac288.jpg", "Family members gather for a group photo in a cozy living room with brick walls — Baton Rouge event photography"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-15-2cb00f43.jpg", "A dancer performs a dramatic split leap against a blue-lit stage backdrop"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-16-07e07fcd.jpg", "A woman poses in a sparkly dress against a Mediterranean-themed backdrop with blue doors and flowers"),
      photo("https://images-pw.pixieset.com/elementfield/693110201/Events-17-1c0ea5f3.jpg", "Performers act out an energetic scene during a theatrical production on stage — Baton Rouge event photography"),
    ],
  },
];

export const galleryBySlug = new Map(galleries.map((g) => [g.slug, g]));

export function getGallery(slug: string): GalleryCategory | undefined {
  return galleryBySlug.get(slug);
}

/**
 * A mixed set for the homepage strip — a few frames from each category so the
 * first thing a visitor sees is range, not one wedding over and over.
 */
export const homepageHighlights: Photo[] = [
  ...galleries[0].photos.slice(0, 3),
  ...galleries[1].photos.slice(0, 3),
  ...galleries[2].photos.slice(0, 3),
  ...galleries[3].photos.slice(0, 3),
];

/**
 * LSU graduation frames, pulled out of the senior gallery for the dedicated
 * /lsu-graduation-photos page. Selected by alt text mentioning LSU or a cap and
 * gown — keep the filter honest; padding it with non-LSU frames would make the
 * page's central claim false.
 */
export const lsuGraduationPhotos: Photo[] = galleries[1].photos.filter((p) =>
  !p.src.startsWith("/images/library/") &&
  /lsu|cap and gown|graduat|regalia|diploma|tiger statue/i.test(p.alt)
);
