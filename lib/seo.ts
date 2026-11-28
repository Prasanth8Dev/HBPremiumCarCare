import { site } from "./site";

/**
 * schema.org LocalBusiness (AutoBodyShop) using confirmed details only.
 * Geo-coordinates and aggregate rating are intentionally omitted
 * (Google ignores self-hosted ratings for local businesses).
 */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoBodyShop",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    image: `${site.url}/images/hero/hero-car.jpg`,
    telephone: site.phone.e164,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: { "@type": "City", name: "Chennai" },
    sameAs: [site.instagram.url],
  };
}
