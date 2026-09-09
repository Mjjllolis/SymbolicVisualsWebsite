import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Container, Section, SectionHeading } from "@/components/site/Layout";
import Breadcrumbs from "@/components/site/Breadcrumbs";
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

      <Section>
        <Container>
          <Breadcrumbs trail={trail} />
          <div className="mt-6">
            <SectionHeading
              as="h1"
              eyebrow="Journal"
              title="Photography Guides for Baton Rouge, LA"
              lead="Straight answers to the questions people actually ask before booking — pricing, locations, timing and how to plan a session that's worth the money."
            />
          </div>

          {posts.length ? (
            <ul className="mt-12 divide-y divide-border border-y border-border">
              {posts.map((post) => (
                <li key={post.slug} className="py-7">
                  <article>
                    <p className="text-sm text-muted">
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </time>
                    </p>
                    <h2 className="mt-2 font-serif text-2xl">
                      <Link href={`/journal/${post.slug}`} className="hover:text-accent">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-3 max-w-prose leading-relaxed text-muted">{post.excerpt}</p>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-12 text-muted">First guides coming soon.</p>
          )}
        </Container>
      </Section>
    </>
  );
}
