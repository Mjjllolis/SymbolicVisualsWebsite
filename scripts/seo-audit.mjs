#!/usr/bin/env node
/**
 * SEO regression guard. Run with `npm run seo:audit`; wire it into CI so the
 * rules in SEO-CHECKLIST.md cannot quietly rot as pages get filled in.
 *
 * lib/seo.ts already enforces the per-page contract at build time — but only
 * for pages that actually call pageMetadata(). This script catches the failure
 * that check cannot see: a page.tsx that exports no metadata at all. It also
 * checks the things that are only visible across the whole route tree, like
 * duplicate titles.
 *
 * Checks:
 *   1. every page.tsx exports `metadata` or `generateMetadata`
 *   2. every page.tsx renders exactly one <h1> (via SectionHeading as="h1", a
 *      literal <h1>, or a documented exemption)
 *   3. no two pages share a title or a description
 *   4. every title names a location, unless it opted out with `local: false`
 *   5. descriptions are 70–165 characters
 *   6. every route slug is lowercase and hyphenated
 *   7. next/image is used instead of <img> (the Instagram feed is exempted
 *      inline with an eslint-disable, which this honours)
 *
 * Exits non-zero on any failure.
 */

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const APP_DIR = join(ROOT, "src/app");
const LIB_DIR = join(ROOT, "src/lib");

const errors = [];
const warnings = [];

const fail = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

// --- collect page files -----------------------------------------------------

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const appFiles = walk(APP_DIR);
const pages = appFiles.filter((f) => /\/page\.tsx$/.test(f));

if (pages.length === 0) fail("src/app", "no page.tsx files found — is the app directory intact?");

// --- 1 & 2: per-page metadata and a single H1 -------------------------------

for (const file of pages) {
  const rel = relative(ROOT, file);
  const src = readFileSync(file, "utf8");

  const hasMetadata =
    /export\s+(const|async\s+function|function)\s+(metadata|generateMetadata)\b/.test(src);
  if (!hasMetadata) {
    fail(rel, "exports neither `metadata` nor `generateMetadata` — every page owes a title and description.");
  }
  if (hasMetadata && !/pageMetadata\(/.test(src)) {
    warn(rel, "defines metadata without pageMetadata() — the title/description rules are not enforced here.");
  }

  const h1Count =
    (src.match(/<h1[\s>]/g) ?? []).length + (src.match(/as=["']h1["']/g) ?? []).length;
  if (h1Count === 0) warn(rel, "renders no <h1>.");
  if (h1Count > 1) fail(rel, `renders ${h1Count} <h1> elements — a page gets exactly one.`);

  // 7: raw <img> outside of an explicit, commented exemption
  if (/<img\s/.test(src) && !/eslint-disable[^\n]*no-img-element/.test(src)) {
    fail(rel, "uses a raw <img> — use next/image, or document the exemption inline.");
  }
}

// --- 3, 4, 5: title and description quality across the whole tree -----------

const libFiles = walk(LIB_DIR).filter((f) => f.endsWith(".ts"));
const corpus = [...pages, ...libFiles]
  .map((f) => ({ rel: relative(ROOT, f), src: readFileSync(f, "utf8") }));

const titles = new Map();
const descriptions = new Map();

/**
 * Pull SEO strings only.
 *
 * `title:` and `description:` are ordinary object keys that appear all over the
 * data files — package group headings, schema.org offer descriptions — so
 * matching them everywhere produces nothing but false positives. Instead:
 *   - in lib/, read only the dedicated `seoTitle` / `seoDescription` fields;
 *   - in pages, read `title` / `description` but only inside a pageMetadata({…})
 *     call, which is the one place they mean "meta tag".
 */
const stringField = (src, key) => {
  const out = [];
  const re = new RegExp(`\\b${key}\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`, "g");
  let m;
  while ((m = re.exec(src))) out.push(m[1].replace(/\\"/g, '"'));
  return out;
};

const seoStrings = ({ rel, src }) => {
  if (rel.startsWith("src/lib/")) {
    return { titles: stringField(src, "seoTitle"), descriptions: stringField(src, "seoDescription") };
  }
  const blocks = src.match(/pageMetadata\(\{[\s\S]*?\}\)/g) ?? [];
  return {
    titles: blocks.flatMap((b) => stringField(b, "title")),
    descriptions: blocks.flatMap((b) => stringField(b, "description")),
  };
};

for (const entry of corpus) {
  const { rel, src } = entry;
  // `local: false` opts a page out of the location rule (legal pages, 404).
  const optedOut = /local:\s*false/.test(src);
  const found = seoStrings(entry);

  for (const t of found.titles) {
    if (titles.has(t)) fail(rel, `duplicate title "${t}" (also in ${titles.get(t)}).`);
    else titles.set(t, rel);

    if (!optedOut && !/baton rouge|lsu/i.test(t)) {
      fail(rel, `title "${t}" names no location.`);
    }
    if (t.length > 62) {
      warn(rel, `title "${t}" is ${t.length} chars; with the brand suffix it will truncate in results.`);
    }
  }

  for (const d of found.descriptions) {
    if (descriptions.has(d)) fail(rel, `duplicate description (also in ${descriptions.get(d)}).`);
    else descriptions.set(d, rel);

    if (d.length < 70 || d.length > 165) {
      warn(rel, `description is ${d.length} chars (aim for 70–165): "${d.slice(0, 60)}…"`);
    }
  }
}

// --- 6: slug hygiene --------------------------------------------------------

for (const file of pages) {
  const rel = relative(ROOT, file);
  const route = rel.replace(/^src\/app/, "").replace(/\/page\.tsx$/, "") || "/";
  for (const segment of route.split("/").filter(Boolean)) {
    if (segment.startsWith("[")) continue; // dynamic params are validated by their data
    if (segment !== segment.toLowerCase() || /[_\s]/.test(segment)) {
      fail(rel, `route segment "${segment}" must be lowercase and hyphenated.`);
    }
  }
}

// --- report -----------------------------------------------------------------

const pad = (n) => String(n).padStart(2, " ");
console.log(`\nSEO audit — ${pages.length} pages\n`);

if (warnings.length) {
  console.log("Warnings:");
  warnings.forEach((w, i) => console.log(`  ${pad(i + 1)}. ${w}`));
  console.log("");
}

if (errors.length) {
  console.log("Errors:");
  errors.forEach((e, i) => console.log(`  ${pad(i + 1)}. ${e}`));
  console.log(`\n✗ ${errors.length} error(s). See SEO-CHECKLIST.md.\n`);
  process.exit(1);
}

console.log(`✓ All ${pages.length} pages pass.${warnings.length ? ` (${warnings.length} warning(s).)` : ""}\n`);
