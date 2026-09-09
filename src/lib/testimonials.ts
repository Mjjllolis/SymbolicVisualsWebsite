// Client testimonials.
//
// The one below is verbatim from the current homepage carousel. That carousel
// holds three slides; the other two could not be read without clicking through
// it, so they are NOT reproduced here rather than paraphrased into something
// the client never said.
//
// TODO(content): pull the remaining two slides off the live site (or straight
// from the Google Business Profile reviews, which is the better source — a
// review quoted here and visible on GBP reinforces both) and add them below.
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
];

/** Reviews that mention graduation — surfaced on /lsu-graduation-photos. */
export const graduationTestimonials = testimonials.filter((t) =>
  /graduat/i.test(`${t.quote} ${t.context ?? ""}`)
);
