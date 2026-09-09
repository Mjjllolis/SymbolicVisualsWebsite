import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { services } from "@/lib/pricing";
import { galleries } from "@/lib/portfolio";
import { posts } from "@/lib/blog";

/**
 * XML sitemap, derived from the same data the pages render from — so a service
 * or gallery added to lib/ is in the sitemap the moment it exists, and nothing
 * can be published-but-unlisted.
 *
 * Submit https://www.symbolicvisuals.com/sitemap.xml in Search Console on
 * launch day, alongside the change-of-address if the domain moves.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

  const core: MetadataRoute.Sitemap = [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/portfolio"), changeFrequency: "monthly", priority: 0.9 },
    { url: url("/pricing"), changeFrequency: "monthly", priority: 0.9 },
    { url: url("/lsu-graduation-photos"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/studio-rental"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.8 },
    { url: url("/client-galleries"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/journal"), changeFrequency: "weekly", priority: 0.6 },
  ];

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: url(`/pricing/${s.slug}`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const galleryPages: MetadataRoute.Sitemap = galleries.map((g) => ({
    url: url(`/portfolio/${g.slug}`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const postPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: url(`/journal/${p.slug}`),
    lastModified: new Date(p.updated ?? p.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...core, ...servicePages, ...galleryPages, ...postPages];
}
