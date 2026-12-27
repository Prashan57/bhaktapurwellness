// Single source of truth for business identity lives in `src/data/business.ts`;
// SEO configuration lives in `src/lib/seo.ts`. This module only re-exports the
// contact fields consumed by the visible UI.

import { BUSINESS } from "@/data/business";

export const CONTACT = {
  email: BUSINESS.email,
  phones: BUSINESS.phones,
  hours: BUSINESS.hours,
  address: BUSINESS.address.display,
} as const;
