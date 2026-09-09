# Assets still needed

These paths are referenced by the code and currently 404. None break the build;
all of them should exist before launch.

| Path | Used by | Spec |
| --- | --- | --- |
| `og-default.jpg` | default Open Graph / Twitter card image, `image` in LocalBusiness schema | 1200×630 JPG. A strong, recognisable frame — this is the thumbnail on every share. |
| `logo.png` | `logo` in LocalBusiness schema | Square-ish PNG on a transparent or solid ground, at least 512px. Google prefers a clean mark over a wordmark here. |
| `favicon.ico` | browser tab | Plus `icon.png` (512×512) and `apple-icon.png` (180×180) in `src/app/`, which Next picks up by filename. |

Per-page OG images can be set with the `image` field on `pageMetadata()`;
service and gallery pages already pass their hero photograph.

Session photography lives in `src/lib/portfolio.ts` and currently points at the
Pixieset CDN — see the note at the top of that file, and `README.md`.
