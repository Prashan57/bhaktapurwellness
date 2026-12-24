import type { Metadata } from "next";
import { CareersPage } from "@/components/pages/CareersPage";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, simpleBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("careers");

export default function CareersRoute() {
  return (
    <>
      <JsonLd data={simpleBreadcrumbJsonLd("Careers", "/careers")} />
      <CareersPage />
    </>
  );
}
