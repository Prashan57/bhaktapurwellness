import type { Metadata } from "next";
import { CareersPage } from "@/components/pages/CareersPage";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join the Bhaktapur Wellness team — browse current job openings and vacancies across our gym, restaurant, parlour, spa, and support teams.",
};

export default function CareersRoute() {
  return <CareersPage />;
}
