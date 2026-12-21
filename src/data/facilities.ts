import type { IconType } from "react-icons";
import {
  FaAward,
  FaBolt,
  FaBroom,
  FaCalendarAlt,
  FaClock,
  FaDumbbell,
  FaEye,
  FaHandHoldingHeart,
  FaHeart,
  FaLeaf,
  FaShieldAlt,
  FaSmile,
  FaSpa,
  FaSwimmer,
  FaUmbrellaBeach,
  FaUserTie,
  FaUsers,
  FaUtensils,
  FaWater,
} from "react-icons/fa";
import {
  GiBoxingGlove,
  GiForkKnifeSpoon,
  GiFruitBowl,
  GiHotSurface,
  GiLotus,
  GiMeditation,
  GiPunch,
  GiScissors,
} from "react-icons/gi";
import { MdSpa } from "react-icons/md";
import type { DurationPlan } from "./membership";
import {
  CARDIO_PLANS,
  GYM_CARDIO_PLANS,
  GYM_PLANS,
  KICKBOXING_PLANS,
  LOCKER_PLANS,
} from "./membership";

export type FacilityFeature = {
  icon: IconType;
  title: string;
  description: string;
};

export type FacilityStat = {
  value: string;
  label: string;
};

/** A titled set of duration plans rendered as its own pricing group. */
export type PlanGroup = {
  title: string;
  note?: string;
  plans: DurationPlan[];
};

export type Facility = {
  slug: string;
  shortName: string;
  name: string;
  tag: string;
  tagline: string;
  description: string;
  longDescription: string;
  icon: IconType;
  image: string;
  gallery: string[];
  highlights: string[];
  features: FacilityFeature[];
  stats: FacilityStat[];
  hours: string;
  pricing?: string;
  pricingNote?: string;
  slots?: string[];
  plans?: DurationPlan[];
  plansTitle?: string;
  plansNote?: string;
  /** Extra titled plan groups rendered below the primary plans. */
  planGroups?: PlanGroup[];
};

// Single source of truth for every facility. Used by the navbar dropdown,
// the facility overview page, and each dedicated facility page.
export const FACILITIES: Facility[] = [
  {
    slug: "restaurant",
    shortName: "Restaurant",
    name: "Restaurant",
    tag: "Dining & Events",
    tagline: "Nourish, Mindfully",
    description:
      "Dine above the valley — a 360° panoramic view, professional chefs, and an open kitchen, with event management and a meeting hall on-site.",
    longDescription:
      "Every plate is prepared in full view. Our restaurant pairs professional chefs with an open kitchen, a spotlessly clean dining space, and a friendly, welcoming environment — all wrapped in a 360° panoramic view of the valley. Planning a celebration or a corporate gathering? Our on-site event management and meeting hall handle everything from setup to service, and the included cafeteria keeps quick bites and refreshments always within reach.",
    icon: FaUtensils,
    image: "/images/gallery/healthy-food.jpg",
    gallery: [
      "/images/gallery/healthy-food.jpg",
      "/images/web/restaurant-plate.jpg",
      "/images/gallery/outdoor-activity.jpg",
    ],
    highlights: [
      "360° panoramic view",
      "Professional chefs & open kitchen",
      "Event management & meeting hall on-site",
    ],
    features: [
      {
        icon: FaEye,
        title: "360° View",
        description:
          "A full panoramic view that circles the dining space in every direction.",
      },
      {
        icon: FaUserTie,
        title: "Professional Chefs",
        description:
          "Skilled chefs preparing every dish with care and consistency.",
      },
      {
        icon: GiForkKnifeSpoon,
        title: "Open Kitchen",
        description:
          "Watch your food being prepared right in front of you.",
      },
      {
        icon: FaBroom,
        title: "Cleanliness",
        description:
          "A spotless dining space, maintained throughout the day.",
      },
      {
        icon: FaCalendarAlt,
        title: "Event Management",
        description:
          "Celebrations and corporate events planned and handled end to end.",
      },
      {
        icon: FaUsers,
        title: "Meeting Hall",
        description:
          "An on-site hall ready for meetings, functions, and gatherings.",
      },
      {
        icon: FaSmile,
        title: "Friendly Environment",
        description:
          "A warm, welcoming atmosphere for every guest, every day.",
      },
      {
        icon: GiFruitBowl,
        title: "Cafeteria Included",
        description:
          "A cafeteria on-site for quick bites, drinks, and refreshments.",
      },
    ],
    stats: [
      { value: "360°", label: "Panoramic View" },
      { value: "Open", label: "Kitchen" },
      { value: "Events", label: "Managed On-Site" },
    ],
    hours: "7:00 AM – 10:00 PM · Daily",
  },
  {
    slug: "gym",
    shortName: "Gym",
    name: "High-Performance Gym",
    tag: "Strength & Cardio",
    tagline: "Train Like an Athlete",
    description:
      "A fully equipped training floor with licensed trainers and one-on-one personal training — kept clean, and run in a friendly yet professional environment.",
    longDescription:
      "Our gym is built around real progress at every level. Licensed trainers and dedicated personal coaching guide every session, while a complete range of modern equipment covers strength, cardio, and conditioning work. The floor is kept spotlessly clean, and the atmosphere stays friendly yet professional — welcoming for first-timers and challenging enough for seasoned athletes.",
    icon: FaDumbbell,
    image: "/images/web/gym-floor.jpg",
    gallery: [
      "/images/web/gym-floor.jpg",
      "/images/gallery/qwe.jpg",
      "/images/gallery/zumba.jpg",
    ],
    highlights: [
      "Licensed trainers on the floor",
      "One-on-one personal training",
      "Fully equipped, spotless training environment",
    ],
    features: [
      {
        icon: FaDumbbell,
        title: "Fully Equipped",
        description:
          "Complete equipment for strength, cardio, and functional training.",
      },
      {
        icon: FaUserTie,
        title: "Licensed Trainers",
        description:
          "Certified, licensed trainers guiding every session with proper form.",
      },
      {
        icon: FaHeart,
        title: "Personal Training",
        description:
          "One-on-one coaching and programs built around your goals.",
      },
      {
        icon: FaBroom,
        title: "Cleanliness",
        description:
          "Spotless equipment and floors, maintained every day.",
      },
      {
        icon: FaSmile,
        title: "Friendly & Professional",
        description:
          "A welcoming environment run with professional discipline.",
      },
    ],
    stats: [
      { value: "Licensed", label: "Trainers" },
      { value: "1-on-1", label: "Personal Training" },
      { value: "Fully", label: "Equipped Floor" },
    ],
    hours: "5:00 AM – 9:00 PM · Daily",
    plans: GYM_PLANS,
    plansTitle: "Gym Membership",
    plansNote:
      "Train on your terms — pick a duration, upgrade to Extra Premium for sauna, steam, pool, and spa.",
    planGroups: [
      {
        title: "Cardio Membership",
        note: "Dedicated cardio training with an Extra Premium path to sauna, steam, pool, and spa.",
        plans: CARDIO_PLANS,
      },
      {
        title: "Gym + Cardio Membership",
        note: "Combined strength and cardio access — Extra Premium adds sauna, steam, pool, and spa.",
        plans: GYM_CARDIO_PLANS,
      },
      {
        title: "Locker Membership",
        note: "Your own secure locker at the gym — separate from gym access, billed by duration.",
        plans: LOCKER_PLANS,
      },
    ],
  },
  {
    slug: "boxing",
    shortName: "Boxing",
    name: "Pro Boxing",
    tag: "Boxing & Martial Arts",
    tagline: "Unleash Your Fighter",
    description:
      "Train like a fighter in our dedicated boxing studio — regulation sparring ring, heavy bags, and coached sessions for every level.",
    longDescription:
      "Step into the ring and channel your intensity into craft. Our dedicated boxing studio features a regulation-size sparring ring, a heavy bag alley, and floor-to-ceiling striking stations, with programs led by seasoned martial arts coaches. Whether you are stepping in for your first class or preparing for a fight, every session builds the discipline, conditioning, and confidence that boxing is famous for.",
    icon: GiBoxingGlove,
    image: "/images/web/boxing-ring.jpg",
    gallery: [
      "/images/web/boxing-ring.jpg",
      "/images/gallery/qwe.jpg",
      "/images/gallery/wellness-retreat.jpg",
    ],
    highlights: [
      "Regulation-size sparring ring",
      "Heavy bags, pads & striking stations",
      "Beginner to professional coaching",
    ],
    features: [
      {
        icon: GiBoxingGlove,
        title: "Sparring Ring",
        description:
          "Regulation canvas ring for rounds, drills, and supervised sparring.",
      },
      {
        icon: GiPunch,
        title: "Heavy Bag Alley",
        description:
          "A full row of heavy bags, speed bags, and pads for technical work.",
      },
      {
        icon: GiMeditation,
        title: "Focus & Footwork",
        description:
          "Shadow, mitt, and movement drills that sharpen timing and agility.",
      },
      {
        icon: FaShieldAlt,
        title: "Safe Environment",
        description:
          "Protective gear and coach-supervised sessions for every experience level.",
      },
    ],
    stats: [
      { value: "20 ft", label: "Regulation Ring" },
      { value: "10+", label: "Bags & Stations" },
      { value: "All", label: "Skill Levels" },
    ],
    hours: "6:00 AM – 10:00 PM · Daily",
    plans: KICKBOXING_PLANS,
    plansTitle: "Kickboxing Class Plans",
    plansNote: "Dedicated kickboxing coaching — priced separately from gym plans.",
  },
  {
    slug: "pool",
    shortName: "Heated Pool",
    name: "Heated Pool",
    tag: "Aquatics",
    tagline: "Dive Into Serenity",
    description:
      "A year-round indoor heated pool for lap swimming, aquatic recovery, and leisurely unwinding in total comfort.",
    longDescription:
      "Plunge into crystal-clear, climate-controlled water any day of the year. Our indoor heated pool is perfect for morning laps, gentle aquatic recovery, and family-friendly afternoons alike. Dedicated lanes keep lap swimmers moving freely while the shallow leisure zone welcomes beginners — all finished with premium locker rooms and fresh towel service.",
    icon: FaSwimmer,
    image: "/images/web/pool-lanes.jpg",
    gallery: [
      "/images/web/pool-lanes.jpg",
      "/images/gallery/hero.jpg",
      "/images/gallery/bw.jpg",
    ],
    highlights: [
      "Climate-controlled heated water",
      "Dedicated lap lanes & leisure zone",
      "Locker room & fresh towel service",
    ],
    features: [
      {
        icon: FaSwimmer,
        title: "Lap Lanes",
        description:
          "Dedicated lanes for lengths, drills, and timed swim sessions.",
      },
      {
        icon: FaWater,
        title: "Aquatic Recovery",
        description:
          "Warm-water mobility, aqua-aerobics, and post-workout cooldowns.",
      },
      {
        icon: FaUsers,
        title: "Swim Coaching",
        description:
          "Stroke refinement and technique sessions for swimmers of all ages.",
      },
      {
        icon: FaUmbrellaBeach,
        title: "Poolside Lounge",
        description:
          "Comfortable deck seating and warm-water relaxation areas.",
      },
    ],
    stats: [
      { value: "24/7", label: "Climate Control" },
      { value: "6", label: "Dedicated Lanes" },
      { value: "28°C", label: "Water Temp" },
    ],
    hours: "7:00 AM – 10:00 AM · 4:00 PM – 8:00 PM · Daily",
    pricing: "NRs. 1,000 per session",
    pricingNote: "Sauna, Steam & Heated Pool — one session covers all three.",
    slots: ["Morning: 7:00 AM – 10:00 AM", "Evening: 4:00 PM – 8:00 PM"],
  },
  {
    slug: "spa",
    shortName: "Spa",
    name: "Luxury Spa & Sauna",
    tag: "Recovery & Rituals",
    tagline: "Restore Body & Mind",
    description:
      "Step into Himalayan sauna, steam, and treatment suites designed for deep restoration and everyday relaxation rituals.",
    longDescription:
      "Close your eyes and let the warmth do its work. Our luxury spa blends Himalayan salt saunas, aromatic steam rooms, and serene treatment suites into a sanctuary of stillness. Signature massages and body rituals draw on ancient Himalayan botanicals, while the recovery lounge invites you to linger long after your treatment ends. Every detail — from lighting to linen — is designed to melt tension away.",
    icon: MdSpa,
    image: "/images/web/spa-ritual.jpg",
    gallery: [
      "/images/web/spa-ritual.jpg",
      "/images/web/sauna-steam.jpg",
      "/images/gallery/meditation.jpg",
    ],
    highlights: [
      "Himalayan salt sauna & steam room",
      "Signature massage & body rituals",
      "Serene lounge & recovery corner",
    ],
    features: [
      {
        icon: GiHotSurface,
        title: "Himalayan Sauna",
        description:
          "Salt-lined warmth that eases muscles and clears the mind.",
      },
      {
        icon: FaSpa,
        title: "Steam Rituals",
        description:
          "Aromatic steam and hydrotherapy for deep cellular renewal.",
      },
      {
        icon: FaHandHoldingHeart,
        title: "Signature Massages",
        description:
          "Deep tissue, aromatherapy, and Himalayan botanical body rituals.",
      },
      {
        icon: GiLotus,
        title: "Recovery Lounge",
        description:
          "A quiet, candle-lit corner to rest and re-center after your ritual.",
      },
    ],
    stats: [
      { value: "6", label: "Treatment Suites" },
      { value: "8", label: "Signature Rituals" },
      { value: "1-1", label: "Private Bookings" },
    ],
    hours: "10:00 AM – 7:00 PM · Daily",
    pricing: "NRs. 1,000 per session",
    pricingNote: "Sauna, Steam & Heated Pool — one session covers all three.",
  },
  {
    slug: "beauty-salon",
    shortName: "Parlour",
    name: "Beauty Parlour & Salon",
    tag: "Glow & Grooming",
    tagline: "Glow From Within",
    description:
      "Certified beauticians delivering expert care in a well-maintained space with a true luxury feel.",
    longDescription:
      "Our beauty parlour pairs certified beauticians with a well-maintained space that feels quietly luxurious. Every session is delivered with precision, care, and a personal touch — so you settle in, unwind, and leave refreshed, polished, and completely at ease.",
    icon: GiScissors,
    image: "/images/web/salon-chair.jpg",
    gallery: [
      "/images/web/salon-chair.jpg",
      "/images/gallery/spa-treatment.jpg",
      "/images/gallery/wellness-retreat.jpg",
    ],
    highlights: [
      "Certified beauticians",
      "Well-maintained, luxury feel",
      "Attentive, personalized care",
    ],
    features: [
      {
        icon: FaAward,
        title: "Certified Beauticians",
        description:
          "Trained, certified professionals for hair, skin, and beauty care.",
      },
      {
        icon: MdSpa,
        title: "Luxury Ambience",
        description:
          "A well-maintained space finished with a refined, luxury feel.",
      },
      {
        icon: FaClock,
        title: "Personalized Care",
        description:
          "Attentive one-on-one service, tailored to every guest.",
      },
    ],
    stats: [
      { value: "Certified", label: "Beauticians" },
      { value: "Luxury", label: "Well-Maintained Feel" },
      { value: "1-1", label: "Personal Care" },
    ],
    hours: "10:00 AM – 7:00 PM · Daily",
  },
  {
    slug: "cafeteria",
    shortName: "Cafeteria",
    name: "Wellness Cafeteria",
    tag: "Everyday Fuel",
    tagline: "Fresh, Quick, Wholesome",
    description:
      "A bright, casual cafeteria serving fresh juices, snacks, and wholesome plates throughout the day.",
    longDescription:
      "Tucked at the heart of the sanctuary, our cafeteria is the everyday fuel stop between your training and your rituals. Everything on the counter is made fresh — juices, snacks, wraps, and wholesome plates that keep you energized without weighing you down. Grab a quick bite after a workout or settle in with friends over coffee and light plates. Simple, honest food prepared daily.",
    icon: GiFruitBowl,
    image: "/images/gallery/healthy-food.jpg",
    gallery: [
      "/images/gallery/healthy-food.jpg",
      "/images/web/restaurant-plate.jpg",
      "/images/gallery/outdoor-activity.jpg",
    ],
    highlights: [
      "Fresh juices & drinks",
      "Healthy snacks & wraps",
      "Quick counter service all day",
    ],
    features: [
      {
        icon: GiFruitBowl,
        title: "Fresh Juices",
        description:
          "Fresh fruit and vegetable juices made to order every day.",
      },
      {
        icon: FaLeaf,
        title: "Wholesome Snacks",
        description:
          "Snacks, wraps, and light bites prepared fresh in-house.",
      },
      {
        icon: FaBolt,
        title: "Post-Workout Fuel",
        description:
          "Quick refreshments and recovery plates after your training.",
      },
      {
        icon: FaClock,
        title: "All-Day Service",
        description:
          "Open from early morning to evening — drop in whenever you refuel.",
      },
    ],
    stats: [
      { value: "Fresh", label: "Made Daily" },
      { value: "Daily", label: "Open All Week" },
      { value: "Quick", label: "Counter Service" },
    ],
    hours: "7:00 AM – 9:00 PM · Daily",
  },
  {
    slug: "sauna-steam",
    shortName: "Sauna Steam",
    name: "Sauna & Steam",
    tag: "Heat Therapy",
    tagline: "Sweat, Reset, Renew",
    description:
      "Dedicated Himalayan salt sauna and aromatic steam sessions in structured morning and evening windows for deep heat therapy.",
    longDescription:
      "Our Himalayan sauna and steam zone is where heat therapy works its quiet magic. Salt-lined sauna warmth eases deep muscle tension while the aromatic steam room opens airways and renews the skin. Sessions run in dedicated morning and evening windows so every guest enjoys the quiet heat undisturbed — the perfect companion to a workout or a spa ritual. One session covers sauna, steam, and the heated pool.",
    icon: GiHotSurface,
    image: "/images/web/sauna-steam.jpg",
    gallery: [
      "/images/web/sauna-steam.jpg",
      "/images/web/spa-ritual.jpg",
      "/images/gallery/meditation.jpg",
    ],
    highlights: [
      "Himalayan salt-lined sauna",
      "Aromatic herbal steam room",
      "Structured morning & evening sessions",
    ],
    features: [
      {
        icon: GiHotSurface,
        title: "Salt Sauna",
        description:
          "Dry Himalayan salt heat that relaxes muscles and clears the mind.",
      },
      {
        icon: FaSpa,
        title: "Steam Room",
        description:
          "Aromatic steam and hydrotherapy for deep cellular renewal.",
      },
      {
        icon: FaClock,
        title: "Set Sessions",
        description:
          "Structured morning and evening windows for an undisturbed ritual.",
      },
      {
        icon: FaHandHoldingHeart,
        title: "Detox & Recovery",
        description:
          "Regular heat sessions that support circulation and recovery.",
      },
    ],
    stats: [
      { value: "2", label: "Session Windows" },
      { value: "Daily", label: "Open All Week" },
      { value: "1-1", label: "Add-On to Spa" },
    ],
    hours: "7:00 AM – 10:00 AM · 4:00 PM – 8:00 PM · Daily",
    pricing: "NRs. 1,000 per session",
    pricingNote: "Sauna, Steam & Heated Pool — one session covers all three.",
    slots: ["Morning: 7:00 AM – 10:00 AM", "Evening: 4:00 PM – 8:00 PM"],
  },
];

export function getFacilityBySlug(slug: string) {
  return FACILITIES.find((facility) => facility.slug === slug);
}
