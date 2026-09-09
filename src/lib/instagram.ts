// Instagram feed via the Instagram Graph API.
//
// The current site fakes a feed with nine identical links to the profile. This
// fetches the real thing, server-side, cached for an hour — so it costs one
// request per hour rather than one embed script per visitor (Instagram's own
// embed.js is ~100KB and blocks paint, which is exactly the kind of third-party
// weight this rebuild is trying to shed).
//
// Setup:
//   1. Connect the @symbolicvisuals account to a Facebook Page.
//   2. Generate a long-lived Instagram Graph API token.
//   3. Put it in INSTAGRAM_ACCESS_TOKEN.
// Long-lived tokens expire after 60 days — refresh them on a schedule, or the
// feed silently degrades to the profile-link fallback below (which is a
// deliberate design: a broken feed should never break the page).

export type InstagramPost = {
  id: string;
  caption?: string;
  mediaUrl: string;
  permalink: string;
  mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  thumbnailUrl?: string;
};

const FIELDS = "id,caption,media_url,media_type,permalink,thumbnail_url";

export function instagramConfigured(): boolean {
  return !!process.env.INSTAGRAM_ACCESS_TOKEN;
}

/** Returns [] on any failure — callers render the fallback, never an error. */
export async function fetchInstagramPosts(limit = 8): Promise<InstagramPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return [];

  try {
    const url = `https://graph.instagram.com/me/media?fields=${FIELDS}&limit=${limit}&access_token=${token}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) {
      console.warn(`[instagram] ${res.status} — falling back to the profile link.`);
      return [];
    }
    const data = (await res.json()) as { data?: Record<string, string>[] };
    return (data.data ?? []).map((m) => ({
      id: m.id,
      caption: m.caption,
      mediaUrl: m.media_url,
      permalink: m.permalink,
      mediaType: m.media_type as InstagramPost["mediaType"],
      thumbnailUrl: m.thumbnail_url,
    }));
  } catch (err) {
    console.warn("[instagram] fetch failed — falling back to the profile link.", err);
    return [];
  }
}
