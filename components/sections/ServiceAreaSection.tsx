"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { SERVICE_AREAS } from "@/lib/utils";

// Dynamic import with ssr: false — Leaflet requires browser APIs
const ServiceAreaMap = dynamic(
  () =>
    import("@/components/sections/ServiceAreaMap").then((m) => m.ServiceAreaMap),
  {
    ssr: false,
    loading: () => (
      <div
        className="bg-navy/10 animate-pulse rounded"
        style={{ height: "260px", width: "100%" }}
        aria-label="Loading service area map"
      />
    ),
  }
);

interface ServiceAreaSectionProps {
  heading?: string;
  sectionLabel?: string;
  bgColor?: "white" | "off-white";
  mapHeight?: number;
  showAllLink?: boolean;
  limitCities?: number;
}

export function ServiceAreaSection({
  heading = "Serving Anne Arundel County & Surrounding Areas",
  sectionLabel = "WHERE WE WORK",
  bgColor = "off-white",
  mapHeight = 260,
  showAllLink = true,
  limitCities = 10,
}: ServiceAreaSectionProps) {
  const cities = limitCities ? SERVICE_AREAS.slice(0, limitCities) : SERVICE_AREAS;

  return (
    <section
      className={`${bgColor === "off-white" ? "bg-off-white" : "bg-white"} section-padding`}
      aria-labelledby="service-area-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="section-label text-gold mb-3">{sectionLabel}</p>
          <h2
            id="service-area-heading"
            className="font-display font-bold text-h2-mobile md:text-h2 text-navy"
          >
            {heading}
          </h2>
        </div>

        {/* Map */}
        <div className="rounded-sm overflow-hidden border border-light-gray mb-8 shadow-sm">
          <ServiceAreaMap height={mapHeight} zoom={10} />
        </div>

        {/* City grid — accessible alternative for non-visual users */}
        <nav aria-label="Service area cities">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {cities.map((city) => (
              <li key={city.slug}>
                <Link
                  href={`/service-areas/${city.slug}`}
                  className="block text-center py-2 px-3 bg-white border border-light-gray rounded text-sm font-sans font-medium text-navy hover:bg-navy hover:text-white hover:border-navy transition-colors duration-150"
                >
                  {city.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {showAllLink && limitCities < SERVICE_AREAS.length && (
          <div className="text-center mt-6">
            <Link
              href="/service-areas"
              className="inline-flex items-center font-sans font-semibold text-navy hover:text-gold transition-colors border-b-2 border-navy hover:border-gold pb-0.5"
            >
              See All Service Areas →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
