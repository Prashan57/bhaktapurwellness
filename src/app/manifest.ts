import type { MetadataRoute } from "next";
import { BRAND, PAGES } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${BRAND} — Gym, Spa, Pool & Restaurant in Bhaktapur`,
    short_name: BRAND,
    description: PAGES.home.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    lang: "en",
    background_color: "#041a1b",
    theme_color: "#041a1b",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
