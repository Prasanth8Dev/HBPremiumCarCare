/**
 * ─────────────────────────────────────────────────────────────
 *  EDITABLE SITE CONTENT
 *
 *  Anything marked `placeholder: true` (or listed under PLACEHOLDER)
 *  is NOT confirmed by the business and must be reviewed before launch.
 *
 *  To replace an image: drop a new file into /public/images/... using
 *  the same filename, or change the `image` path below.
 * ─────────────────────────────────────────────────────────────
 */

export type Service = {
  slug: string;
  title: string;
  description: string;
  image: string;
  /** true until the business owner confirms they offer this service */
  placeholder: boolean;
};

// PLACEHOLDER — the owner must confirm the actual list of services.
export const services: Service[] = [
  {
    slug: "car-painting",
    title: "Car Painting",
    description: "Colour-matched paintwork prepared and finished for a deep, even gloss.",
    image: "/images/services/car-painting.jpg",
    placeholder: true,
  },
  {
    slug: "dent-repair",
    title: "Dent Repair",
    description: "Careful correction of dents and creases to restore clean panel lines.",
    image: "/images/services/dent-repair.jpg",
    placeholder: true,
  },
  {
    slug: "bodywork-repair",
    title: "Bodywork Repair",
    description: "Structural and cosmetic body repairs handled with attention to detail.",
    image: "/images/services/bodywork-repair.jpg",
    placeholder: true,
  },
  {
    slug: "bumper-repair",
    title: "Bumper Repair",
    description: "Scuffs, cracks and scrapes repaired and refinished to blend in.",
    image: "/images/services/bumper-repair.jpg",
    placeholder: true,
  },
  {
    slug: "car-detailing",
    title: "Car Detailing",
    description: "Thorough interior and exterior detailing that brings back the shine.",
    image: "/images/services/car-detailing.jpg",
    placeholder: true,
  },
  {
    slug: "complete-car-care",
    title: "Complete Car Care",
    description: "Bodywork and care for your vehicle, looked after in one place.",
    image: "/images/services/complete-car-care.jpg",
    placeholder: true,
  },
];

export type Feature = { title: string; description: string; icon: "crosshair" | "message" | "sparkles" | "car" };

// Editable statements. Deliberately avoids certifications, warranties or guarantees.
export const features: Feature[] = [
  {
    title: "Precision Workmanship",
    description: "Attention to detail in every repair and finish.",
    icon: "crosshair",
  },
  {
    title: "Customer-Focused Service",
    description: "A focus on clear communication and a smooth customer experience.",
    icon: "message",
  },
  {
    title: "Quality Finish",
    description: "Careful attention to the final appearance of your vehicle.",
    icon: "sparkles",
  },
  {
    title: "Complete Car Care",
    description: "Automotive bodywork and care in one destination.",
    icon: "car",
  },
];

export const galleryCategories = [
  "Workshop",
  "Paintwork",
  "Bodywork",
  "Vehicle Restoration",
  "Customer Cars",
] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = {
  src: string;
  alt: string;
  category: GalleryCategory;
  /** Layout hint for the asymmetric grid */
  size: "tall" | "wide" | "square" | "large";
};

// PLACEHOLDER — stock photography. Replace with real workshop and customer photos.
export const gallery: GalleryItem[] = [
  { src: "/images/gallery/customer-2.jpg", alt: "Black luxury coupé by the harbour", category: "Customer Cars", size: "large" },
  { src: "/images/gallery/workshop-1.jpg", alt: "Workshop interior with tools and equipment", category: "Workshop", size: "tall" },
  { src: "/images/gallery/paintwork-1.jpg", alt: "Glossy black sports car paintwork", category: "Paintwork", size: "square" },
  { src: "/images/gallery/restoration-1.jpg", alt: "Classic sports cars lined up", category: "Vehicle Restoration", size: "wide" },
  { src: "/images/gallery/bodywork-1.jpg", alt: "Coupé in a dark garage under red light", category: "Bodywork", size: "square" },
  { src: "/images/gallery/customer-1.jpg", alt: "Black luxury SUV parked in a garage", category: "Customer Cars", size: "tall" },
  { src: "/images/gallery/paintwork-2.jpg", alt: "Red supercar with deep gloss finish", category: "Paintwork", size: "wide" },
  { src: "/images/gallery/workshop-2.jpg", alt: "Technician working with hand tools", category: "Workshop", size: "wide" },
  { src: "/images/gallery/restoration-2.jpg", alt: "Restored classic muscle car", category: "Vehicle Restoration", size: "tall" },
  { src: "/images/gallery/bodywork-2.jpg", alt: "Close-up of an engine bay", category: "Bodywork", size: "tall" },
  { src: "/images/gallery/customer-3.jpg", alt: "Silver luxury saloon by the water", category: "Customer Cars", size: "wide" },
  { src: "/images/gallery/customer-4.jpg", alt: "Yellow sports coupé on the road", category: "Customer Cars", size: "wide" },
];

export type Review = {
  review: string;
  /** Reviewer name, if known. Omitted for Google's anonymous "review highlights". */
  name?: string;
  /** Star rating (1–5) for this review, if known. Leave out rather than guess. */
  rating?: number;
  /** Date as shown on Google, e.g. "2 weeks ago". */
  date?: string;
  /** Where the review came from, shown under the quote. */
  source: string;
  placeholder: boolean;
};

/**
 * REAL customer feedback: the review highlights Google shows on the
 * HB Google Business Profile (captured 28 Nov 2026). Google displays these
 * without reviewer names, dates or star ratings, so none are shown here.
 * To feature a full review, add its name, rating and date from Google.
 */
export const reviews: Review[] = [
  {
    review: "The color matching, panel alignment, and overall workmanship are excellent.",
    source: "Google review highlight",
    placeholder: false,
  },
  {
    review: "The staff were professional, friendly, and paid great attention to detail.",
    source: "Google review highlight",
    placeholder: false,
  },
  {
    review: "Good service, good response, good quality of products.",
    source: "Google review highlight",
    placeholder: false,
  },
];

export type ReviewPhoto = { src: string; alt: string; caption: string };

/**
 * REAL photos from the HB Google Business Profile, shown in the Reviews section.
 * Add more by dropping files into /public/images/reviews/ and listing them here.
 * The first five use a fixed mosaic layout; extras flow into the grid after them.
 */
export const reviewPhotos: ReviewPhoto[] = [
  { src: "/images/reviews/team-at-work.webp", alt: "HB technicians working on an SUV at the workshop", caption: "The team at work" },
  { src: "/images/reviews/finished-hatchback.webp", alt: "Maroon hatchback with a freshly finished glossy paint", caption: "Freshly finished" },
  { src: "/images/reviews/workshop-signboard.webp", alt: "HB Multi Brand Premium Car Service signboard on East Coast Road", caption: "Our workshop, ECR" },
  { src: "/images/reviews/genuine-parts.webp", alt: "New suspension and brake parts laid out before fitting", caption: "Parts ready to fit" },
  { src: "/images/reviews/interior-detail.webp", alt: "Detailed car interior dashboard", caption: "Interior detailing" },
];

// PLACEHOLDER — the "before" image is a digitally aged copy of the "after" image.
export const beforeAfter = {
  before: { src: "/images/before-after/before.jpg", alt: "Vehicle before restoration (placeholder)" },
  after: { src: "/images/before-after/after.jpg", alt: "Vehicle after restoration (placeholder)" },
  caption: "Paint correction & refinish",
  placeholder: true,
};

export const images = {
  hero: { src: "/images/hero/hero-car.jpg", alt: "Black luxury car under cinematic studio lighting" },
  about: { src: "/images/about/workshop.jpg", alt: "Technician working on a vehicle in the workshop" },
  why: { src: "/images/sections/why-bg.jpg", alt: "" },
  booking: { src: "/images/sections/booking-bg.jpg", alt: "" },
};
