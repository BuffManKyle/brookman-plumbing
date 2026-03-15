import { SERVICE_AREAS, SERVICES, REVIEWS } from "@/lib/utils";

// needs client review: update with confirmed license number, hours, and exact address
const BASE_BUSINESS = {
  "@type": ["LocalBusiness", "Plumber"],
  name: "Brookman Plumbing",
  image: "https://brookmanplumbing.com/images/brookman-truck.jpg",
  telephone: "+14109567617",
  email: "info@brookmanplumbing.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Edgewater",
    addressLocality: "Edgewater",
    addressRegion: "MD",
    postalCode: "21037",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 38.9373,
    longitude: -76.5536,
  },
  url: "https://brookmanplumbing.com",
  priceRange: "$$",
  // needs client review: update openingHours with confirmed business hours
  openingHours: ["Mo-Fr 08:00-17:00", "Sa 08:00-13:00"],
  areaServed: SERVICE_AREAS.map((city) => ({
    "@type": "City",
    name: city.name,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Anne Arundel County, MD",
    },
  })),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: String(REVIEWS.length),
    bestRating: "5",
    worstRating: "1",
  },
  sameAs: [
    "https://www.google.com/maps",
    "https://www.angi.com",
  ],
};

export function HomepageSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...BASE_BUSINESS,
        }),
      }}
    />
  );
}

export function FAQPageSchema() {
  const mainEntity = FAQS.flatMap((cat) =>
    cat.questions.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    }))
  );

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity,
        }),
      }}
    />
  );
}

export function TestimonialsSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Brookman Plumbing",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "5",
            reviewCount: String(REVIEWS.length),
          },
          review: REVIEWS.map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.name },
            reviewRating: {
              "@type": "Rating",
              ratingValue: String(r.rating),
              bestRating: "5",
            },
            reviewBody: r.text,
            datePublished: r.date,
          })),
        }),
      }}
    />
  );
}

interface ServiceSchemaProps {
  serviceName: string;
  description: string;
}

export function ServiceSchema({ serviceName, description }: ServiceSchemaProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: serviceName,
          description,
          provider: {
            "@type": "LocalBusiness",
            name: "Brookman Plumbing",
            telephone: "+14109567617",
          },
          areaServed: {
            "@type": "AdministrativeArea",
            name: "Anne Arundel County, MD",
          },
        }),
      }}
    />
  );
}

interface CitySchemaProps {
  cityName: string;
}

export function CitySchema({ cityName }: CitySchemaProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["LocalBusiness", "Plumber"],
          name: `Brookman Plumbing — ${cityName}, MD`,
          telephone: "+14109567617",
          areaServed: {
            "@type": "City",
            name: cityName,
            containedInPlace: {
              "@type": "AdministrativeArea",
              name: "Anne Arundel County, MD",
            },
          },
          url: `https://brookmanplumbing.com/service-areas/${cityName.toLowerCase().replace(/\s+/g, "-")}`,
        }),
      }}
    />
  );
}
