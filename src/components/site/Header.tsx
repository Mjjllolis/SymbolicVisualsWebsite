import Link from "next/link";
import { primaryNav, utilityNav } from "@/lib/nav";
import { SITE_NAME } from "@/lib/site";

/**
 * Site header. Deliberately server-rendered with a CSS-only mobile menu (a
 * checkbox toggle) rather than a client component — the header is above the
 * fold on every page, and shipping JS for it costs Interaction to Next Paint
 * for no functional gain.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <input type="checkbox" id="nav-toggle" className="peer sr-only" aria-hidden="true" />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="font-serif text-xl tracking-tight">
          {SITE_NAME}
        </Link>

        {/* Desktop */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {primaryNav.map((item) => (
            <div key={item.href} className="group relative">
              <Link
                href={item.href}
                className="text-sm text-foreground/80 transition-colors hover:text-sienna"
              >
                {item.label}
              </Link>
              {item.children ? (
                <div className="invisible absolute left-1/2 top-full z-10 w-56 -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="border border-border bg-background p-2 shadow-[0_20px_40px_-20px_rgba(58,46,38,0.35)]">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          className="block px-3 py-2 text-sm text-foreground/80 hover:bg-sand hover:text-foreground"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ))}
          <Link
            href="/client-galleries"
            className="rounded-full border border-border px-4 py-1.5 text-sm text-foreground/80 transition-colors hover:border-sienna hover:text-sienna"
          >
            Client Galleries
          </Link>
        </nav>

        <label
          htmlFor="nav-toggle"
          className="cursor-pointer rounded-lg border border-border px-3 py-2 text-sm lg:hidden"
        >
          Menu
        </label>
      </div>

      {/* Mobile — hidden until the checkbox is checked. */}
      <nav
        aria-label="Primary mobile"
        className="hidden border-t border-border bg-surface peer-checked:block lg:!hidden"
      >
        <ul className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
          {primaryNav.map((item) => (
            <li key={item.href} className="border-b border-border/60 py-2 last:border-0">
              <Link href={item.href} className="block py-1 font-medium">
                {item.label}
              </Link>
              {item.children ? (
                <ul className="mb-1 ml-3 mt-1 space-y-1">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href} className="block py-1 text-sm text-muted">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
          {utilityNav.map((item) => (
            <li key={item.href} className="border-t border-border/60 py-3">
              <Link
                href={item.href}
                className="block font-medium text-sienna"
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
