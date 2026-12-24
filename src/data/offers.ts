// Single source of truth for special offers shown on the Offers page.
// Leave the array empty when nothing is running - the page renders
// a friendly empty state automatically.

export type Offer = {
  id: string;
  title: string;
  /** Short badge (e.g. "Limited Time", "Member Exclusive"). */
  tag: string;
  description: string;
  /** Package/plan names this offer applies to. */
  appliesTo?: string[];
  /** Validity shown on the card (e.g. "Until 15 Ashadh 2083"). */
  validUntil?: string;
  /** Rendered with the highlighted "featured" card treatment. */
  featured?: boolean;
};

/**
 * Add offers here as they launch. Example shape:
 *
 * {
 *   id: "dashain-special",
 *   title: "Dashain Special - 1 Year Gym",
 *   tag: "Limited Time",
 *   description: "Save NRs. 3,500 on the annual gym membership…",
 *   appliesTo: ["Gym Membership"],
 *   validUntil: "Until Kartik 15",
 *   featured: true,
 * },
 */
export const OFFERS: Offer[] = [];
