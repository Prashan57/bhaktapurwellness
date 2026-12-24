import type { MetadataRoute } from "next";
import { PAGES, absoluteUrl, isPageIndexable } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  // Empty offers/careers routes are noindex and omitted until populated.
  return Object.entries(PAGES)
    .filter(([key]) => isPageIndexable(key))
    .map(([, page]) => ({
      url: absoluteUrl(page.path),
      lastModified,
      changeFrequency:
        page.path === "/" || page.path === "/facilities" ? "weekly" : "monthly",
      priority: page.path === "/" ? 1 : page.path.startsWith("/facilities/") ? 0.8 : 0.6,
    }));
}
