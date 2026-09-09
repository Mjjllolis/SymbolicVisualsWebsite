import { fetchInstagramPosts } from "@/lib/instagram";
import { INSTAGRAM_HANDLE, SOCIAL } from "@/lib/site";
import { Container, Section } from "./Layout";

/**
 * Server component: the feed is fetched at build/revalidate time, so the client
 * ships no Instagram JS at all. With no token configured it renders a single
 * clean profile CTA rather than nine repeated links.
 *
 * Images are plain <img> with loading="lazy" rather than next/image — the CDN
 * host on Instagram's URLs rotates, so it can't be added to remotePatterns
 * reliably, and optimising someone else's thumbnails isn't worth the coupling.
 */
export async function InstagramFeed() {
  const posts = await fetchInstagramPosts(8);

  return (
    <Section tone="soft">
      <Container wide>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-3">Latest work</p>
            <h2 className="text-3xl sm:text-4xl">Follow along on Instagram</h2>
          </div>
          <a
            href={SOCIAL.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            @{INSTAGRAM_HANDLE}
          </a>
        </div>

        {posts.length > 0 ? (
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {posts.map((post) => (
              <li key={post.id}>
                <a
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-lg bg-accent-soft"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.thumbnailUrl ?? post.mediaUrl}
                    alt={
                      post.caption
                        ? `Instagram post by Symbolic Visuals: ${post.caption.slice(0, 110)}`
                        : `Recent photography by Symbolic Visuals in Baton Rouge`
                    }
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 max-w-prose text-muted">
            New sessions from around Baton Rouge go up on Instagram first — weddings, LSU
            graduation portraits, branding shoots and everything in between.{" "}
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4"
            >
              See the latest work
            </a>
            .
          </p>
        )}
      </Container>
    </Section>
  );
}

export default InstagramFeed;
