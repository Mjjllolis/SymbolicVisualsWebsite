// Client testimonials.
//
// All three are verbatim from the review carousel on the old homepage.
//
// `service` and `location` are used for the "LSU Graduation" page filter and to
// caption the quote; leave them undefined rather than guessing.

export type Testimonial = {
  quote: string;
  author: string;
  /** Slug from lib/pricing.ts, when the review clearly names a service. */
  service?: string;
  /** Free text, e.g. "LSU graduation photos". */
  context?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Mishawn is incredibly talented! He took my daughter's graduation photos and I was impressed with his knowledge and direction and even more impressed with the finished product! I can't wait until we have an opportunity to use him again!",
    author: "Amy Crawford",
    service: "senior-portraits",
    context: "Graduation photos",
  },
  {
    quote:
      "Mishawn is a true professional, and he was very fun and easy to work with. If I needed to take any more pictures, he would be my guy! 10/10 recommend!!!",
    author: "Noah Vaughn",
  },
  {
    quote:
      "He’s always my go to photographer for everything! He has done my parties, birthday shoots, just random photo shoots and dance! You also get your pics very quick.",
    author: "Kendall Breaud",
  },
];

/** Reviews that mention graduation — surfaced on /lsu-graduation-photos. */
export const graduationTestimonials = testimonials.filter((t) =>
  /graduat/i.test(`${t.quote} ${t.context ?? ""}`)
);
