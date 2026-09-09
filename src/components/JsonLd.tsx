/**
 * Emits one JSON-LD block. Server component — the script is in the HTML on
 * first byte, which is what crawlers read.
 *
 * Usage:  <JsonLd data={serviceSchema({ ... })} />
 *
 * dangerouslySetInnerHTML is required (React escapes text children, which would
 * corrupt the JSON). The payload is built by lib/schema.ts from typed data we
 * control — no user input reaches it. The `<` escape defends the one case that
 * still matters: a stray "</script>" inside a description string.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export default JsonLd;
