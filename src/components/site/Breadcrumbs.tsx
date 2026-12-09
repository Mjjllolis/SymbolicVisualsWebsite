import Link from "next/link";

/**
 * Visible breadcrumbs. Pair every use with breadcrumbSchema() from lib/schema —
 * Google only shows breadcrumb rich results when the markup matches something
 * on the page.
 */
export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.18em] text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {trail.map((crumb, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-foreground/70">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.path} className="hover:text-sienna">
                  {crumb.name}
                </Link>
              )}
              {!last ? <span aria-hidden="true">/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
