// Centralized application constants for SEO, navigation, logos, and contact info.
// Edit values here to change site-wide settings.

export type NavItem = {
  name: string;
  href: string;
};

export const SITE = {
  title: "Bhaktapur Wellness",
  shortTitle: "Bhaktapur Wellness",
  tagline: "Gym, Restaurant, Parlour & Spa",
  description:
    "Bhaktapur Wellness — Gym, Restaurant, Parlour & Spa. Your sanctuary combining a high-performance gym, boxing ring, heated swimming pool, luxury spa, and a restaurant with 360° views and an open kitchen.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // Default images inside public/
  logo: "/images/gallery/bw.jpg",
  logoCircle: "/images/gallery/bw.jpg",
  favicon: "/favicon.ico",
};

export const SEO = {
  defaultTitle: SITE.title,
  titleTemplate: "%s | Bhaktapur Wellness Complex",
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
  circle: SITE.logoCircle,
  wordmark: "/images/gallery/bw.jpg",
};

export const CONTACT = {
  email: "wellnessbhaktapur@gmail.com",
  phones: [
    { label: "01-595203", href: "tel:+9771595203" },
    { label: "+977-9851411826", href: "tel:+9779851411826" },
  ],
  hours: " 5:00 AM – 10:00 PM",
  address: "Kaushaltar-03, Madhyapur Thimi",
};

export const SOCIALS = [
  { name: "instagram", href: "https://www.instagram.com/bhaktapur_wellness" },
  { name: "facebook", href: "https://www.facebook.com/BhaktapurWellness" },
];

export const THEME = {
  default: "light",
  options: ["light", "dark"],
};

export default {
  SITE,
  SEO,
  NAV_ITEMS,
  LOGOS,
  CONTACT,
  SOCIALS,
  THEME,
};
