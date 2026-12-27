// Single source of truth for gallery images, shared by the homepage
// GallerySection (filtered cards) and the dedicated /gallery page
// (images-only grid with fullscreen lightbox).

export type GalleryCategory = "Wellness" | "Facilities" | "Cuisine";

export type GalleryImage = {
  id: number;
  title: string;
  subtitle: string;
  category: GalleryCategory;
  image: string;
  /** Tailwind grid span classes used by the homepage masonry grid. */
  span: string;
};

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 16,
    title: "Gym Floor",
    subtitle: "Strength, sweat & progress",
    category: "Facilities",
    image: "/images/web/gym-floor.jpg",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: 4,
    title: "Group Class",
    subtitle: "Training together at Bhaktapur Wellness",
    category: "Facilities",
    image: "/images/gallery/qwe.jpg",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 6,
    title: "Zumba & Cardio",
    subtitle: "High-energy group sessions",
    category: "Facilities",
    image: "/images/gallery/zumba.jpg",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 1,
    title: "Strength Training",
    subtitle: "Dumbbells & free weights",
    category: "Facilities",
    image: "/images/gallery/hero.jpg",
    span: "md:col-span-2 md:row-span-1",
  },
  {
    id: 2,
    title: "Sunset Stretch",
    subtitle: "A moment of stillness outdoors",
    category: "Wellness",
    image: "/images/gallery/yoga-session.jpg",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 3,
    title: "Spa Treatments",
    subtitle: "Restorative spa rituals",
    category: "Wellness",
    image: "/images/gallery/spa-treatment.jpg",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    id: 8,
    title: "Signature Cuisine",
    subtitle: "Open kitchen & 360° views",
    category: "Cuisine",
    image: "/images/gallery/healthy-food.jpg",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 11,
    title: "Boxing Corner",
    subtitle: "Gloves on, world off",
    category: "Facilities",
    image: "/images/web/boxing-ring.jpg",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 12,
    title: "Hot Stone Massage",
    subtitle: "Warm stones, deep relaxation",
    category: "Wellness",
    image: "/images/web/sauna-steam.jpg",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 15,
    title: "Restaurant Plates",
    subtitle: "Dining with a view",
    category: "Cuisine",
    image: "/images/web/restaurant-plate.jpg",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 17,
    title: "Salon Interior",
    subtitle: "Glow & grooming rituals",
    category: "Facilities",
    image: "/images/web/salon-chair.jpg",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 18,
    title: "Heated Pool",
    subtitle: "Lanes for a morning or evening swim",
    category: "Facilities",
    image: "/images/web/pool-lanes.jpg",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 19,
    title: "Spa Ritual Suite",
    subtitle: "Deep restoration",
    category: "Wellness",
    image: "/images/web/spa-ritual.jpg",
    span: "md:col-span-1 md:row-span-1",
  },
];
