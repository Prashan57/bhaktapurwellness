// Centralized application constants for navigation, contact info and socials.
// Business identity lives in `src/data/business.ts`; SEO config in `src/lib/seo.ts`.

import { BUSINESS, SOCIAL_PROFILES } from "@/data/business";
import { BRAND, SITE_URL } from "@/lib/seo";

export type NavItem = {
  name: string;
  href: string;
};

export const SITE = {
  title: BRAND,
  shortTitle: BRAND,
  tagline: BUSINESS.tagline,
  description: BUSINESS.description,
  url: SITE_URL,
  // Default images inside public/
  logo: "/icons/icon-512.png",
  logoCircle: "/images/gallery/bw.jpg",
  favicon: "/favicon.ico",
};

export const SEO = {
  defaultTitle: SITE.title,
  titleTemplate: `%s | ${BRAND}`,
  defaultDescription: SITE.description,
  openGraph: {
    image: "/images/gallery/hero.jpg",
    type: "website",
  },
};

export const NAV_ITEMS: NavItem[] = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Facilities", href: "#facilities" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export const LOGOS = {
  circle: "/images/gallery/bw.jpg",
  wordmark: "/icons/icon-512.png",
};

export const CONTACT = {
  email: BUSINESS.email,
  phones: BUSINESS.phones,
  hours: BUSINESS.hours,
  address: BUSINESS.address.display,
};

export const SOCIALS = SOCIAL_PROFILES;

export const THEME = {
  default: "light",
  options: ["light", "dark"],
};
