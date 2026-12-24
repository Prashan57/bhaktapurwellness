import type { Metadata } from "next";
import { GalleryPage } from "@/components/pages/GalleryPage";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, simpleBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("gallery");

export default function GalleryRoute() {
  return (
    <>
      <JsonLd data={simpleBreadcrumbJsonLd("Gallery", "/gallery")} />
      <GalleryPage />
    </>
  );
}
