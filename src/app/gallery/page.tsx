import type { Metadata } from "next";
import { GalleryPage } from "@/components/pages/GalleryPage";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photo gallery of Bhaktapur Wellness — the gym, pool, spa, restaurant, parlour, and everyday moments across the sanctuary.",
};

export default function GalleryRoute() {
  return <GalleryPage />;
}
