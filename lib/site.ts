/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIRMED BUSINESS INFORMATION
 *  Edit this file to update contact details across the whole site
 *  (navbar, hero, contact, footer, WhatsApp, SEO, structured data).
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "HB Complete Premium Car Care & Repairs",
  shortName: "HB Complete Premium Car Care",
  logo: "HB",
  category: "Premium Automotive Bodywork, Car Care & Repairs",
  googleCategory: "Auto Bodywork Mechanic",

  /** Set NEXT_PUBLIC_SITE_URL in production (e.g. https://www.yourdomain.in). */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),

  phone: {
    display: "+91 93636 09996",
    e164: "+919363609996",
  },
  /** WhatsApp number in international format, digits only. */
  whatsapp: "919363609996",

  instagram: {
    handle: "@hb_premium_car_care_service",
    url: "https://www.instagram.com/hb_premium_car_care_service/",
  },

  address: {
    lines: ["32, East Coast Road", "Kunal Garden St", "Akkarai", "Chennai, Tamil Nadu 600119"],
    street: "32, East Coast Road, Kunal Garden St",
    locality: "Akkarai, Chennai",
    region: "Tamil Nadu",
    postalCode: "600119",
    country: "IN",
  },

  /**
   * Opening hours from the Google Business Profile (captured 28 Nov 2026).
   * 24-hour "HH:MM" times. Used on the contact section, footer and structured data.
   */
  hours: [
    { label: "Mon – Fri", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:30", closes: "21:00" },
    { label: "Saturday", days: ["Saturday"], opens: "09:30", closes: "20:00" },
    { label: "Sunday", days: ["Sunday"], opens: "10:00", closes: "17:00" },
  ],

  /**
   * Google rating. Verified against the Google Business Profile on 28 Nov 2026
   * (4.7 from 37 Google reviews). Update the numbers as new reviews come in.
   */
  rating: {
    value: 4.7,
    count: 37,
    verified: true,
  },
} as const;

const mapsQuery = encodeURIComponent(
  `${site.name}, ${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`,
);

export const links = {
  call: `tel:${site.phone.e164}`,
  whatsapp: (text?: string) =>
    `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`,
  instagram: site.instagram.url,
  maps: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
  mapsEmbed: `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`,
  /** Opens the Google search panel where visitors can read every review. */
  googleReviews: `https://www.google.com/search?q=${mapsQuery}#lrd`,
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;

/** "09:30" → "9:30 AM" */
export function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return m ? `${hour}:${String(m).padStart(2, "0")} ${suffix}` : `${hour} ${suffix}`;
}
