// FAQ copy, keyed by service. Every entry here is rendered on-page AND fed to
// faqPageSchema() — Google penalises FAQ markup whose answers are not visible,
// so the two must always come from this one source.
//
// Provenance: entries marked "(from the current site)" are verbatim from the
// live Pixieset pages. The rest are grounded in facts stated elsewhere on that
// site (turnaround times, retainer terms, gear, travel policy) and rewritten
// for the questions people actually type into Google. Anything that would need
// a policy decision Mishawn has not published is left out rather than invented.

export type Faq = { question: string; answer: string };

/** Shown on /pricing — the booking/logistics questions common to every service. */
export const generalFaqs: readonly Faq[] = [
  {
    // (from the current site)
    question: "Is there anything I have to pay upfront?",
    answer:
      "A 10% non-refundable retainer is due within 48 hours of booking. Once your booking form comes in you'll get an invoice at the email address on the form, and that invoice has to be paid within 48 hours or the date is released. The retainer comes off the session fee, and the remaining balance is due the day of the session.",
  },
  {
    // (from the current site)
    question: "How long does it take to receive the images?",
    answer:
      "Typical turnaround is 4–7 days. Rush editing is available for a $50 upcharge and delivers in 2–3 days.",
  },
  {
    // (from the current site)
    question: "Can I add time to the session on the day of?",
    answer: "If I'm available to extend the session — yes, 100%.",
  },
  {
    // (from the current site)
    question: "What kind of gear do you use?",
    answer:
      "I shoot primarily Canon, with a Canon EOS R5 Mark II as my main body, paired with the RF 85mm f/1.2, RF 28-70mm f/2 and RF 70-200mm f/2.8.",
  },
  {
    // (from the current site)
    question: "Do you shoot outside of the Baton Rouge area?",
    answer:
      "I'd love to travel for a shoot. There would be an additional travel fee, which we'd talk through before booking.",
  },
];

export const weddingFaqs: readonly Faq[] = [
  {
    question: "How much does a wedding photographer cost in Baton Rouge?",
    answer:
      "My wedding photography starts at $1,200 for three hours of coverage and $1,900 for six hours, with additional hours at $250 each. Every package includes 45+ edited digital images per hour and an online gallery, and all prices include tax.",
  },
  {
    question: "Do you shoot both photo and video for weddings?",
    answer:
      "Yes. Photography and videography are booked as separate packages at the same rates — $1,200 for three hours, $1,900 for six — so you can book either or both. Every video package includes a 15–30 second recap reel alongside the 3–5 minute (or 5–7 minute) film.",
  },
  {
    question: "How far in advance should we book our wedding date?",
    answer:
      "The sooner the better for Louisiana's spring and fall wedding seasons, which book up first. A 10% non-refundable retainer holds your date and comes off the total; the balance is due on the wedding day.",
  },
  {
    question: "Can we add engagement or bridal photos to our wedding package?",
    answer:
      "Yes. Bridal and engagement sessions are both available as add-ons — $300 for 30 minutes (25+ images) or $425 for a full hour (45+ images) — and you can book an engagement session even if you're not booking the wedding with me.",
  },
  {
    question: "When will we get our wedding photos back?",
    answer:
      "Weddings deliver through an online gallery, typically within 4–7 days. If you need them faster, rush editing is available for $50 and turns the gallery around in 2–3 days.",
  },
];

export const seniorFaqs: readonly Faq[] = [
  {
    question: "How much do senior pictures cost in Baton Rouge?",
    answer:
      "Senior sessions start at $225 for a 30-minute mini (25+ images), $375 for a full hour (45+ images) and $550 for the extended session (90 minutes, 65+ images). All prices include tax and every session includes an online gallery.",
  },
  {
    question: "Where do you shoot senior portraits around Baton Rouge?",
    answer:
      "LSU's campus is the most requested — the Quad, the Memorial Tower and the tiger statue all photograph beautifully — along with downtown Baton Rouge, the lakes, and the studio on Picardy Ave when we want a controlled look. We'll pick locations together based on the feel you're after.",
  },
  {
    question: "How many outfits should I bring?",
    answer:
      "Two to three for a full session, three to four for the extended session, and one for a mini. The extended package exists specifically to give you room for more changes and a second location.",
  },
  {
    question: "I'm nervous in front of a camera — is that a problem?",
    answer:
      "Not at all, and you're in the majority. I direct the whole way through, so you're never left guessing what to do with your hands. The session is built around getting you comfortable first and shooting second.",
  },
  {
    question: "When should I book my senior session?",
    answer:
      "Fall dates go first, so book as early as you can if you want autumn light. Turnaround is 4–7 days, which leaves room for yearbook deadlines; rush editing is $50 if the deadline is tighter than that.",
  },
];

export const portraitFaqs: readonly Faq[] = [
  {
    question: "How much does a portrait session cost in Baton Rouge?",
    answer:
      "General portrait sessions start at $225 for a 30-minute mini with 25+ edited images, or $375 for a full hour with 45+ images. Both include an online gallery, and all prices include tax.",
  },
  {
    question: "What kinds of portraits do you shoot?",
    answer:
      "Birthdays, families, maternity, couples, friend groups, personal branding — and genuinely creative concepts. I've shot everything from straightforward outdoor family portraits to stylised images with fire. If you have an idea I've never done, bring it.",
  },
  {
    question: "Can we shoot at a specific location?",
    answer:
      "Yes. Sessions happen wherever suits the idea — parks and lakes around Baton Rouge, downtown, LSU's campus, your own home, or the Picardy Ave studio. Locations outside the immediate Baton Rouge area may carry a travel fee.",
  },
  {
    question: "How many people can be in a portrait session?",
    answer:
      "Small groups and families are welcome at standard session rates. For larger groups, message me with the headcount and what you have in mind so I can make sure the time allotted actually covers everyone.",
  },
];

export const brandingFaqs: readonly Faq[] = [
  {
    question: "How much does branding photography cost in Baton Rouge?",
    answer:
      "The Starter package is $425 (30-minute shoot plus two short-form videos), Growth is $725 (one hour, three videos and a content planning consultation), and the Brand Partnership is $950 for ongoing monthly content with priority scheduling.",
  },
  {
    question: "What is branded content, exactly?",
    answer:
      "Photography and video made specifically to tell your brand's story and sell your product or service — styled product shots, lifestyle imagery, team and workspace photos, Reels and TikToks, demos, behind-the-scenes and testimonial video. Content built to stop the scroll, not just to look nice.",
  },
  {
    question: "How does a branding shoot actually work?",
    answer:
      "Four steps: a discovery call to understand the brand, content planning to decide what we're making, the content creation day itself, then editing and delivery through an online gallery.",
  },
  {
    question: "Do you shoot vertical video for Instagram and TikTok?",
    answer:
      "Yes — short-form vertical video under 30 seconds is included in every branding package, sized and optimised per platform.",
  },
];

export const headshotFaqs: readonly Faq[] = [
  {
    question: "How much do professional headshots cost in Baton Rouge?",
    answer:
      "Headshots start at $125 for three finished headshots, tax included. Sessions are shot at the Picardy Ave studio in Baton Rouge.",
  },
  {
    question: "What backgrounds can I choose from?",
    answer:
      "Navy blue, gray, dark gray, black and white. If you need something specific for a company style guide, ask — I'm happy to work to a spec.",
  },
  {
    question: "What should I wear for a headshot?",
    answer:
      "Solid colours photograph best; tight patterns and logos fight for attention with your face. Bring a second option if you're deciding between a formal and a business-casual look — we can shoot both inside the session.",
  },
  {
    question: "Can you photograph a whole team?",
    answer:
      "Yes. Team headshot days work well at the studio or on site at your office. Message me with the headcount and I'll quote the day rather than the per-person rate.",
  },
];

export const eventFaqs: readonly Faq[] = [
  {
    question: "How much does event photography cost in Baton Rouge?",
    answer:
      "Event coverage starts at $225, tax included. Because events vary so much in length and scale, message me with the date, venue and how many hours you need and I'll put together an exact quote.",
  },
  {
    question: "What kinds of events do you photograph?",
    answer:
      "Birthdays and milestone parties, baby showers, recitals and dance performances, corporate events, banquets, reunions and community celebrations around Baton Rouge.",
  },
  {
    question: "How quickly do event photos come back?",
    answer:
      "Standard turnaround is 4–7 days through an online gallery. Rush editing is available for $50 and delivers in 2–3 days — useful when the photos need to go out while the event is still fresh.",
  },
  {
    question: "Can you cover an event outside Baton Rouge?",
    answer:
      "Yes. Travel outside the immediate Baton Rouge area carries an additional travel fee, which we'd agree on before booking.",
  },
];

export const homecomingFaqs: readonly Faq[] = [
  {
    question: "How much do prom and homecoming photos cost in Baton Rouge?",
    answer:
      "Homecoming and prom portraits are $200 for a 30-minute session with 25+ professionally edited images, delivered through an online gallery and a mobile app gallery. Tax is included.",
  },
  {
    question: "Can we book as a group?",
    answer:
      "Absolutely — groups are the fun ones. Everybody gets their moment: couple poses, interactive candids and individual portraits, so nobody leaves without shots of their own.",
  },
  {
    question: "How fast will we get the photos?",
    answer:
      "Typical turnaround is 4–7 days. If you want them up the same weekend, rush editing is $50 and delivers in 2–3 days.",
  },
];

export const realEstateFaqs: readonly Faq[] = [
  {
    // (from the current site)
    question: "How quickly will I receive my photos and videos?",
    answer: "Photos and videos are delivered within 2–3 days. Rush delivery is available if needed.",
  },
  {
    // (from the current site)
    question: "How many photos will I receive?",
    answer:
      "Each package includes a minimum number of edited images, but I often include additional shots if the property calls for them.",
  },
  {
    // (from the current site)
    question: "Do you offer drone services?",
    answer:
      "Yes — drone photo and video can be added to any package to showcase the property and the surrounding area.",
  },
  {
    // (from the current site)
    question: "Will you photograph community amenities?",
    answer:
      "Yes. Amenities like pools, tennis courts and shared spaces can be included, especially in the larger packages.",
  },
  {
    // (from the current site)
    question: "Do I need to prepare the home before the shoot?",
    answer:
      "Yes — the home should be clean and staged before I arrive. A preparation guide can be provided to help.",
  },
  {
    // (from the current site)
    question: "What areas do you service?",
    answer:
      "Based in Baton Rouge and serving the surrounding areas as well. Travel fees may apply outside the immediate area.",
  },
];

export const virtualTourFaqs: readonly Faq[] = [
  {
    question: "What is a 360 virtual tour?",
    answer:
      "A navigable, interactive walkthrough built from 360° captures of each space, so buyers, renters or event clients can move room to room from their phone. It embeds directly in an MLS listing, a Google Business Profile or your own website.",
  },
  {
    question: "How long does a 360 tour take to shoot?",
    answer:
      "Capture time depends on square footage and how many points are needed. For a typical single-family listing, plan on the tour adding roughly an hour on top of a standard photo shoot.",
  },
  {
    question: "Can a 360 tour be combined with listing photos and video?",
    answer:
      "Yes, and it's the most cost-effective way to book it — the property is already lit and staged, so adding the tour to a photo or video package avoids a second visit.",
  },
];

export const studioRentalFaqs: readonly Faq[] = [
  {
    question: "Where is the studio located?",
    answer:
      "7931 Picardy Ave, Suite A, Baton Rouge, LA 70809 — just off Bluebonnet, minutes from the Mall of Louisiana and about fifteen minutes from LSU.",
  },
  {
    question: "How do I book the studio?",
    answer:
      "Studio rental is booked through Peerspace, where you can see current availability, hourly rates and the full amenity list, and reserve a block directly.",
  },
  {
    question: "What is the studio suited for?",
    answer:
      "Headshots and portraits, product and content days, small-team video shoots, and podcast or interview setups. If you're not sure whether your shoot fits, message me before you book.",
  },
];
