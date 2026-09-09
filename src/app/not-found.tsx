import Link from "next/link";
import { Container, Section } from "@/components/site/Layout";
import { primaryNav } from "@/lib/nav";

/**
 * 404. Worth having a real one during a domain migration: any old Pixieset URL
 * that slipped past the redirect map in next.config.mjs lands here, and a page
 * that routes people onward loses far less than a dead end.
 *
 * If this page starts getting traffic, that traffic is a redirect that should
 * exist — check Search Console's Not Found report after launch.
 */
export default function NotFound() {
  return (
    <Section>
      <Container>
        <p className="eyebrow mb-3">404</p>
        <h1 className="text-3xl sm:text-4xl">That page isn&apos;t here</h1>
        <p className="mt-5 max-w-prose leading-relaxed text-muted">
          The site was recently rebuilt, so a bookmarked link may have moved. Everything is one of
          these:
        </p>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-xl border border-border bg-surface px-5 py-4 font-medium transition-colors hover:border-accent hover:text-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
