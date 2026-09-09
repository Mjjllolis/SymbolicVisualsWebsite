import { ADDRESS_LINE, NAP } from "@/lib/site";

/**
 * Studio map. A plain Google Maps embed rather than the JS Maps API: no key to
 * rotate, no ~200KB of map SDK, and `loading="lazy"` keeps the iframe out of the
 * initial page load entirely. The address string comes from lib/site.ts so the
 * pin, the schema and the footer can never point at different places.
 */
export function MapEmbed({ className = "" }: { className?: string }) {
  const query = encodeURIComponent(`${NAP.name}, ${ADDRESS_LINE}`);

  return (
    <div className={`overflow-hidden rounded-2xl border border-border bg-accent-soft ${className}`}>
      <iframe
        title={`Map showing ${NAP.name} at ${ADDRESS_LINE}`}
        src={`https://www.google.com/maps?q=${query}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[320px] w-full border-0 sm:h-[400px]"
      />
    </div>
  );
}

export default MapEmbed;
