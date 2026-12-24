// Single source of truth for verified business details (NAP), hours and
// social profiles. Shared by visible UI (footer, contact) and SEO metadata /
// JSON-LD so the public website never contradicts itself.

export const BUSINESS = {
  name: "Bhaktapur Wellness",
  legalName: "Bhaktapur Wellness Complex",
  tagline: "Gym, Restaurant, Parlour & Spa",
  description:
    "Bhaktapur Wellness — Gym, Restaurant, Parlour & Spa. Your sanctuary combining a high-performance gym, boxing ring, heated swimming pool, luxury spa, and a restaurant with 360° views and an open kitchen.",
  address: {
    street: "Kaushaltar-03",
    locality: "Madhyapur Thimi",
    region: "Bagmati",
    country: "NP",
    display: "Kaushaltar-03, Madhyapur Thimi",
  },
  email: "wellnessbhaktapur@gmail.com",
  phones: [
    { label: "01-595203", href: "tel:+9771595203", e164: "+977-1-595203" },
    {
      label: "+977-9851411826",
      href: "tel:+9779851411826",
      e164: "+977-9851411826",
    },
  ],
  // Facility hours differ (see src/data/facilities.ts and the homepage
  // Opening Hours table), so don't publish a single inaccurate range.
  hours: "Open daily · hours vary by facility",
} as const;

// Profiles shown in the footer and declared as schema.org `sameAs`.
export const SOCIAL_PROFILES = [
  {
    name: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/bhaktapur_wellness/",
  },
  {
    name: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61572007486974",
  },
] as const;
