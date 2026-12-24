import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FacilityPage } from "@/components/pages/FacilityPage";
import { JsonLd } from "@/components/JsonLd";
import { FACILITIES, getFacilityBySlug } from "@/data/facilities";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

interface Props {
  params: { slug: string };
}

// Only the eight known facilities exist; any other slug 404s at the router.
export const dynamicParams = false;

export function generateStaticParams() {
  return FACILITIES.map((facility) => ({ slug: facility.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  return pageMetadata(params.slug);
}

export default function FacilityDetailPage({ params }: Props) {
  const facility = getFacilityBySlug(params.slug);
  if (!facility) notFound();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(facility.slug, facility.name)} />
      <FacilityPage facility={facility} />
    </>
  );
}
