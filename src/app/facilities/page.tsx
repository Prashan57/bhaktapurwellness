import type { Metadata } from "next";
import { FacilitiesOverview } from "@/components/pages/FacilitiesOverview";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, simpleBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("facilities");

export default function FacilitiesPage() {
  return (
    <>
      <JsonLd data={simpleBreadcrumbJsonLd("Facilities", "/facilities")} />
      <FacilitiesOverview />
    </>
  );
}
