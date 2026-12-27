import type { MetadataRoute } from "next";
import { PAGES, absoluteUrl, isPageIndexable } from "@/lib/seo";

/**
 * Stable content date used for sitemap `lastmod` so every request/build
 * reports the same value instead of a request-time timestamp. Update this
 * when site copy, facilities or pricing change materially.
 */
const CONTENT_LAST_MODIFIED = new Date("2026-12-27T00:00:00.000Z");

const SITEMAP_META: Record<
  string,
  { changeFrequency: "weekly" | "monthly"; priority: number }
> = {
  home: { changeFrequency: "weekly", priority: 1.0 },
  facilities: { changeFrequency: "weekly", priority: 0.9 },
  gym: { changeFrequency: "monthly", priority: 0.8 },
  restaurant: { changeFrequency: "monthly", priority: 0.8 },
  boxing: { changeFrequency: "monthly", priority: 0.8 },
  pool: { changeFrequency: "monthly", priority: 0.8 },
  spa: { changeFrequency: "monthly", priority: 0.8 },
  "beauty-salon": { changeFrequency: "monthly", priority: 0.8 },
  cafeteria: { changeFrequency: "monthly", priority: 0.8 },
  "sauna-steam": { changeFrequency: "monthly", priority: 0.8 },
  gallery: { changeFrequency: "monthly", priority: 0.7 },
  offers: { changeFrequency: "weekly", priority: 0.7 },
  careers: { changeFrequency: "weekly", priority: 0.6 },
};

export default function sitemap(): MetadataRoute.Sitemap {
  // Empty offers/careers routes are noindex and omitted until populated.
  return Object.entries(PAGES)
    .filter(([key]) => isPageIndexable(key))
    .map(([key, page]) => {
      const meta = SITEMAP_META[key] ?? {
        changeFrequency: "monthly" as const,
        priority: 0.5,
      };

      return {
        url: absoluteUrl(page.path),
        lastModified: CONTENT_LAST_MODIFIED,
        changeFrequency: meta.changeFrequency,
        priority: meta.priority,
      };
    });
}
