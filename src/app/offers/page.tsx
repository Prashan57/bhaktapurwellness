import type { Metadata } from "next";
import { OffersPage } from "@/components/pages/OffersPage";

export const metadata: Metadata = {
  title: "Offers",
  description:
    "Current special offers at Bhaktapur Wellness — package discounts, bundles, and member deals across gym, spa, pool, restaurant, and more.",
};

export default function OffersRoute() {
  return <OffersPage />;
}
