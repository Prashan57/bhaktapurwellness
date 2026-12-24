import type { Metadata } from "next";
import { OffersPage } from "@/components/pages/OffersPage";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, simpleBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("offers");

export default function OffersRoute() {
  return (
    <>
      <JsonLd data={simpleBreadcrumbJsonLd("Offers", "/offers")} />
      <OffersPage />
    </>
  );
}
