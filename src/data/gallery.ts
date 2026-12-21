// Single source of truth for gallery images — shared by the homepage
// GallerySection (filtered cards) and the dedicated /gallery page
// (images-only grid with fullscreen lightbox).

export type GalleryCategory =
  | "Wellness"
  | "Facilities"
  | "Cuisine"
  | "Outdoors";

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
  { id: 1, title: "Himalayan Sanctuary", subtitle: "Stillness overlooking the valley", category: "Wellness", image: "/images/gallery/hero.jpg", span: "md:col-span-2 md:row-span-2" },
  { id: 2, title: "Yoga Sessions", subtitle: "Guided flows for mind & body", category: "Wellness", image: "/images/gallery/yoga-session.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 3, title: "Spa Treatments", subtitle: "Restorative Himalayan rituals", category: "Wellness", image: "/images/gallery/spa-treatment.jpg", span: "md:col-span-1 md:row-span-2" },
  { id: 4, title: "Fitness Arena", subtitle: "Cardio, strength & boxing", category: "Facilities", image: "/images/gallery/qwe.jpg", span: "md:col-span-2 md:row-span-1" },
  { id: 5, title: "Open-Air Meditation", subtitle: "Balance under the open sky", category: "Wellness", image: "/images/gallery/meditation.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 6, title: "Zumba & Cardio", subtitle: "High-energy group sessions", category: "Facilities", image: "/images/gallery/zumba.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 7, title: "Wellness Retreat", subtitle: "Rejuvenative group escapes", category: "Wellness", image: "/images/gallery/wellness-retreat.jpg", span: "md:col-span-2 md:row-span-1" },
  { id: 8, title: "Signature Cuisine", subtitle: "Open kitchen & 360° views", category: "Cuisine", image: "/images/gallery/healthy-food.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 9, title: "Outdoor Activities", subtitle: "Trails, air & gentle adventure", category: "Outdoors", image: "/images/gallery/outdoor-activity.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 10, title: "Poolside Calm", subtitle: "Warm water & reflection", category: "Facilities", image: "/images/gallery/bw.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 11, title: "Boxing Corner", subtitle: "Gloves on, world off", category: "Facilities", image: "/images/web/boxing-ring.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 12, title: "Salt & Steam", subtitle: "Himalayan heat rituals", category: "Wellness", image: "/images/web/sauna-steam.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 13, title: "Dance Studio", subtitle: "Movement in every rhythm", category: "Facilities", image: "/images/web/dance-studio.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 14, title: "Jacuzzi Soak", subtitle: "Warm bubbles, quiet mind", category: "Wellness", image: "/images/web/jacuzzi-soak.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 15, title: "Restaurant Plates", subtitle: "Dining with a view", category: "Cuisine", image: "/images/web/restaurant-plate.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 16, title: "Gym Floor", subtitle: "Strength, sweat & progress", category: "Facilities", image: "/images/web/gym-floor.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 17, title: "Salon Chair", subtitle: "Glow & grooming rituals", category: "Facilities", image: "/images/web/salon-chair.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 18, title: "Meditation Deck", subtitle: "Sunrise practice space", category: "Wellness", image: "/images/web/meditation-deck.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 19, title: "Spa Ritual Suite", subtitle: "Deep restoration", category: "Wellness", image: "/images/web/spa-ritual.jpg", span: "md:col-span-1 md:row-span-1" },
  { id: 20, title: "Pool Lanes", subtitle: "Year-round heated water", category: "Facilities", image: "/images/web/pool-lanes.jpg", span: "md:col-span-1 md:row-span-1" },
];
