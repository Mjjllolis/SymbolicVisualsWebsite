import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Container, Section } from "@/components/site/Layout";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import CtaBand from "@/components/site/CtaBand";
import { getPost, posts } from "@/lib/blog";
import { getService } from "@/lib/pricing";
import { OWNER_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params) {
  const post = getPost(params.slug);
  if (!post) return {};
  return pageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/journal/${post.slug}`,
  });
}

export default function PostPage({ params }: Params) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const service = post.relatedService ? getService(post.relatedService) : undefined;
  const trail = [
    { name: "Home", path: "/" },
    { name: "Journal", path: "/journal" },
    { name: post.title, path: `/journal/${post.slug}` },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.h1,
    description: post.seoDescription,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { "@type": "Person", name: OWNER_NAME, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#business` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/journal/${post.slug}` },
  };

  return (
    <>
      <JsonLd data={[breadcrumbSchema(trail), articleSchema]} />

      <Section>
        <Container>
          <Breadcrumbs trail={trail} />

          <article className="mt-8">
            <header className="max-w-prose">
              <p className="eyebrow mb-3">
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </p>
              <h1 className="text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">{post.h1}</h1>
              <p className="mt-5 text-lg leading-relaxed text-muted">{post.excerpt}</p>
            </header>

            <div className="mt-10 max-w-prose space-y-6 text-[1.0625rem] leading-relaxed text-foreground/85">
              {post.body.map((block, i) => {
                if (block.type === "h2") {
                  return (
                    <h2 key={i} className="pt-4 text-2xl">
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "ul") {
                  return (
                    <ul key={i} className="space-y-2 pl-1">
                      {block.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-accent"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                return <p key={i}>{block.text}</p>;
              })}
            </div>

            {service ? (
              <p className="mt-12 max-w-prose rounded-2xl border border-border bg-accent-soft/60 p-6">
                <Link
                  href={`/pricing/${service.slug}`}
                  className="font-medium text-accent underline underline-offset-4"
                >
                  See {service.navLabel.toLowerCase()} packages and pricing
                </Link>{" "}
                — or{" "}
                <Link href="/contact" className="text-accent underline underline-offset-4">
                  check availability
                </Link>
                .
              </p>
            ) : null}

            <p className="mt-10 text-sm text-muted">
              Written by {OWNER_NAME}, {SITE_NAME}.
            </p>
          </article>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
