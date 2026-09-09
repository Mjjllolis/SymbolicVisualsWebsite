import Script from "next/script";
import { GA_MEASUREMENT_ID } from "@/lib/site";

/**
 * GA4. Renders nothing at all unless NEXT_PUBLIC_GA_ID is set, so development
 * and preview deploys stay out of the property and ship no analytics bytes.
 *
 * `afterInteractive` keeps gtag off the critical path — analytics must never be
 * the reason a gallery page is slow to paint.
 *
 * Search Console needs no tag: verify the property by DNS TXT record on
 * symbolicvisuals.com (survives redeploys, unlike an HTML-file verification).
 */
export function Analytics() {
  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}

export default Analytics;
