import { BUSINESS, SOCIAL_PROFILES } from "@/data/business";
import { JOB_OPENINGS } from "@/data/careers";
import { OFFERS } from "@/data/offers";
import type { Metadata } from "next";

const PRODUCTION_URL = "https://thebhaktapurwellness.com";

/**
 * Production origin. `NEXT_PUBLIC_SITE_URL` can override it for a future
 * domain, but only with a real HTTPS origin - localhost/local builds fall
 * back to production so canonical, OpenGraph and sitemap URLs never leak
 * `http://localhost:3000`.
 */
function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return PRODUCTION_URL;
  try {
    const parsed = new URL(raw);
    const isLocal = ["localhost", "127.0.0.1", "0.0.0.0"].includes(
      parsed.hostname,
    );
    if (parsed.protocol !== "https:" || isLocal) return PRODUCTION_URL;
    return parsed.origin.replace(/\/+$/, "");
  } catch {
    return PRODUCTION_URL;
  }
}

export const SITE_URL = resolveSiteUrl();
export const BRAND = BUSINESS.name;

// Public Search Console verification token. Built in as a fallback so the meta
// tag ships even when the env var is not configured; env can override it if
// the property verification token is ever rotated.
const DEFAULT_GOOGLE_SITE_VERIFICATION =
  "7b-LPaue3qHRk8GEejqrwPTczv2G_ceJFbaoq3vMj2Y";

export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
  DEFAULT_GOOGLE_SITE_VERIFICATION;
export const DEFAULT_OG_IMAGE = "/images/gallery/hero.jpg";
export const LOGO_IMAGE = "/icons/icon-512.png";

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

type Page = {
  path: string;
  /**
   * Without the `| Bhaktapur Wellness` template suffix. Keep titles at or
   * under ~60 characters and descriptions at or under ~155 once rendered.
   */
  title: string;
  description: string;
  image?: string;
};

/**
 * Every route in one place - drives page metadata, canonical URLs,
 * OpenGraph/Twitter tags, JSON-LD breadcrumbs and the sitemap.
 * Titles are written without the brand suffix; the root layout template
 * appends `| Bhaktapur Wellness` (the home title is absolute).
 */
export const PAGES: Record<string, Page> = {
  home: {
    path: "/",
    title: "Gym, Spa, Pool & Restaurant in Bhaktapur | Bhaktapur Wellness",
    description:
      "Gym, Zumba, boxing, heated pool, spa, sauna, salon and restaurant under one roof in Kaushaltar (Kausaltar), Bhaktapur. Open daily.",
  },
  facilities: {
    path: "/facilities",
    title: "Gym, Spa & Pool Facilities in Bhaktapur",
    description:
      "Explore our gym, Zumba, boxing ring, heated pool, spa, sauna, salon, cafeteria and restaurant in Kaushaltar, Madhyapur Thimi, Bhaktapur.",
  },
  gallery: {
    path: "/gallery",
    title: "Photo Gallery in Bhaktapur",
    description:
      "See photos of the gym, heated pool, spa, restaurant, salon and cafeteria at Bhaktapur Wellness in Kaushaltar, Bhaktapur.",
  },
  offers: {
    path: "/offers",
    title: "Gym & Spa Offers in Bhaktapur",
    description:
      "Current membership offers and wellness packages at Bhaktapur Wellness in Kaushaltar, Madhyapur Thimi.",
  },
  careers: {
    path: "/careers",
    title: "Careers & Jobs in Bhaktapur",
    description:
      "Careers at Bhaktapur Wellness in Kaushaltar, Madhyapur Thimi: send your details to join our gym, spa, restaurant and salon team.",
  },
  restaurant: {
    path: "/facilities/restaurant",
    title: "Restaurant in Bhaktapur with 360° Views",
    description:
      "Open kitchen, 360° views, event management and a meeting hall in Kaushaltar, Madhyapur Thimi. Open 7 AM to 10 PM.",
    image: "/images/web/restaurant-plate.jpg",
  },
  gym: {
    path: "/facilities/gym",
    title: "Gym, Zumba & Personal Training in Bhaktapur",
    description:
      "Gym with licensed trainers, personal training, Zumba and professional diet plan support in Kaushaltar, Bhaktapur. Open 5 AM to 9 PM.",
    image: "/images/web/gym-floor.jpg",
  },
  boxing: {
    path: "/facilities/boxing",
    title: "Boxing & Kickboxing in Bhaktapur",
    description:
      "Sparring ring, heavy bags and coaching from beginner to pro in Kaushaltar. Kickboxing plans from NRs. 6,000.",
    image: "/images/web/boxing-ring.jpg",
  },
  pool: {
    path: "/facilities/pool",
    title: "Heated Pool in Bhaktapur",
    description:
      "Indoor heated pool in Kaushaltar, Bhaktapur. NRs. 1,000 per session with sauna and steam, 7–10 AM and 4–8 PM.",
    image: "/images/web/pool-lanes.jpg",
  },
  spa: {
    path: "/facilities/spa",
    title: "Spa & Massage in Bhaktapur",
    description:
      "Massage rituals, sauna and steam in Kaushaltar, Madhyapur Thimi. Open daily 10 AM to 7 PM.",
    image: "/images/web/spa-ritual.jpg",
  },
  "beauty-salon": {
    path: "/facilities/beauty-salon",
    title: "Beauty Parlour & Salon in Bhaktapur",
    description:
      "Certified beauticians and personalised care at our beauty parlour in Kaushaltar, Bhaktapur. Open daily 10 AM to 7 PM.",
    image: "/images/web/salon-chair.jpg",
  },
  cafeteria: {
    path: "/facilities/cafeteria",
    title: "Cafeteria & Fresh Juices in Bhaktapur",
    description:
      "Fresh juices, healthy snacks and wraps made daily at our cafeteria in Kaushaltar, Bhaktapur. Open 7 AM to 9 PM.",
    image: "/images/gallery/healthy-food.jpg",
  },
  "sauna-steam": {
    path: "/facilities/sauna-steam",
    title: "Sauna & Steam Bath in Bhaktapur",
    description:
      "Sauna and steam in Kaushaltar, Bhaktapur. NRs. 1,000 per session, 7–10 AM and 4–8 PM.",
    image: "/images/web/sauna-steam.jpg",
  },
};

/** Intrinsic dimensions for images used in OpenGraph/Twitter metadata. */
const OG_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/images/gallery/hero.jpg": { width: 2048, height: 1365 },
  "/images/web/restaurant-plate.jpg": { width: 1200, height: 800 },
  "/images/web/gym-floor.jpg": { width: 1200, height: 800 },
  "/images/web/boxing-ring.jpg": { width: 1200, height: 1800 },
  "/images/web/pool-lanes.jpg": { width: 1200, height: 800 },
  "/images/web/spa-ritual.jpg": { width: 1200, height: 800 },
  "/images/web/salon-chair.jpg": { width: 1200, height: 900 },
  "/images/gallery/healthy-food.jpg": { width: 800, height: 544 },
  "/images/web/sauna-steam.jpg": { width: 1200, height: 800 },
};

const ROBOTS: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

// Empty data-driven pages (offers/careers with no entries) stay reachable
// but are kept out of the index and sitemap until they have real content.
const NOINDEX_ROBOTS: Metadata["robots"] = {
  index: false,
  follow: true,
  googleBot: { index: false, follow: true },
};

/**
 * Whether a route currently has enough first-party content to be indexed.
 * Turning an empty offers/careers array into a populated one automatically
 * re-enables indexing and adds the route to the sitemap.
 */
export function isPageIndexable(key: string): boolean {
  if (!Object.prototype.hasOwnProperty.call(PAGES, key)) return false;
  if (key === "offers") return OFFERS.length > 0;
  if (key === "careers") return JOB_OPENINGS.length > 0;
  return true;
}

/** Complete metadata for a route: title, description, canonical, OG, Twitter. */
export function pageMetadata(key: string): Metadata {
  const p = PAGES[key];
  if (!p) return {};

  const image = p.image ?? DEFAULT_OG_IMAGE;
  const dimensions = OG_IMAGE_DIMENSIONS[image];
  const images = [
    {
      url: image,
      alt: `${p.title} – ${BRAND}`,
      ...(dimensions ?? {}),
    },
  ];

  return {
    title: key === "home" ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: { canonical: p.path },
    robots: isPageIndexable(key) ? ROBOTS : NOINDEX_ROBOTS,
    openGraph: {
      title: p.title,
      description: p.description,
      url: p.path,
      siteName: BRAND,
      locale: "en_US",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.description,
      images,
    },
  };
}

export const SAME_AS = SOCIAL_PROFILES.map((profile) => profile.href);

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["HealthClub", "Restaurant", "DaySpa"],
  "@id": `${SITE_URL}/#business`,
  name: BRAND,
  alternateName: BUSINESS.legalName,
  description:
    "Gym, boxing, heated pool, spa, sauna, salon, cafeteria and restaurant under one roof in Kaushaltar, Madhyapur Thimi, Bhaktapur.",
  url: SITE_URL,
  image: absoluteUrl(DEFAULT_OG_IMAGE),
  logo: absoluteUrl(LOGO_IMAGE),
  telephone: BUSINESS.phones[1].e164,
  email: BUSINESS.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.locality,
    addressRegion: BUSINESS.address.region,
    addressCountry: BUSINESS.address.country,
  },
  sameAs: SAME_AS,
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: BRAND,
  description:
    "Bhaktapur Wellness: gym, spa, pool, restaurant, salon and more in Kaushaltar, Madhyapur Thimi.",
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#business` },
};

export function breadcrumbJsonLd(slug: string, name: string) {
  return buildBreadcrumbJsonLd([
    ["Home", "/"],
    ["Facilities", "/facilities"],
    [name, `/facilities/${slug}`],
  ]);
}

export function simpleBreadcrumbJsonLd(name: string, path: string) {
  return buildBreadcrumbJsonLd([
    ["Home", "/"],
    [name, path],
  ]);
}

function buildBreadcrumbJsonLd(
  items: ReadonlyArray<readonly [string, string]>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

export function faqJsonLd(
  items: ReadonlyArray<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
