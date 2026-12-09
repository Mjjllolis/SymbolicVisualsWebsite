import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import PageHero from "@/components/site/PageHero";
import CtaBand from "@/components/site/CtaBand";
import { pic } from "@/lib/library";
import { posts } from "@/lib/blog";

export const metadata = pageMetadata({
  title: "Photography Journal & Guides — Baton Rouge, LA",
  description:
    "Guides and answers from a Baton Rouge photographer — what sessions cost, the best photo spots around town and on LSU's campus, and how to plan a shoot that works.",
  path: "/journal",
});

const trail = [
  { name: "Home", path: "/" },
  { name: "Journal", path: "/journal" },
];

export default function JournalIndex() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />

      <PageHero
        trail={trail}
        eyebrow="Journal"
        title="Photography Guides for Baton Rouge, LA"
        lead="Straight answers to the questions people ask before booking: pricing, locations, timing and how to plan a session that’s worth it."
        photos={[pic("senior-brenna-dyllan-3")]}
      />

      <section className="bg-sand px-6 py-24 sm:px-10">
        <div className="mx-auto max-w-6xl">
          {posts.length ? (
            <ul className="border-t border-espresso/15">
              {posts.map((post, n) => (
                <li key={post.slug} className="border-b border-espresso/15">
                  <Link
                    href={`/journal/${post.slug}`}
                    className="group grid gap-4 py-10 md:grid-cols-[4rem_1fr_auto] md:items-baseline"
                  >
                    <span className="font-serif italic text-sienna">0{n + 1}</span>
                    <article>
                      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-moss">
                        <time dateTime={post.date}>
                          {new Date(post.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </time>
                      </p>
                      <h2 className="mt-3 font-serif text-3xl text-espresso transition-colors group-hover:text-sienna sm:text-4xl">
                        {post.title}
                      </h2>
                      <p className="mt-3 max-w-prose leading-relaxed text-muted">{post.excerpt}</p>
                    </article>
                    <span
                      aria-hidden="true"
                      className="hidden h-12 w-12 place-items-center rounded-full border border-espresso/25 text-espresso transition-colors group-hover:bg-espresso group-hover:text-background md:grid"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">First guides coming soon.</p>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
