import type { Metadata } from "next";
import { Inter, Bodoni_Moda, Parisienne } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Analytics from "@/components/site/Analytics";
import { localBusinessSchema, personSchema } from "@/lib/schema";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  // Bodoni Moda ships no override metrics; without this Next logs a build warning.
  adjustFontFallback: false,
});
// Script accent, used for a handful of words only — never for anything a
// visitor has to read at length. One weight, subset to latin.
const parisienne = Parisienne({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
  adjustFontFallback: false,
});

/**
 * Root metadata.
 *
 * `template: "%s | Symbolic Visuals"` is why every page title in lib/pricing.ts
 * and lib/portfolio.ts is written short — the brand suffix is appended here, and
 * the pair has to stay inside Google's ~60-character display width. Page titles
 * themselves are validated by pageMetadata() in lib/seo.ts.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Mishawn Lolis" }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, address: true },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${bodoni.variable} ${parisienne.variable}`}>
        {/* Sitewide structured data: the LocalBusiness node every Service, FAQ and
            Breadcrumb schema on the site references by @id. */}
        <JsonLd data={[localBusinessSchema(), personSchema()]} />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>

        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
