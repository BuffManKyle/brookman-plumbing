import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/utils";

// Service-specific picsum image seeds for consistent images
const serviceImages: Record<string, string> = {
  "residential-plumbing": "https://picsum.photos/seed/residential/600/400",
  "commercial-plumbing": "https://picsum.photos/seed/commercial/600/400",
  "drain-cleaning": "https://picsum.photos/seed/drain/600/400",
  "sewer-water-lines": "https://picsum.photos/seed/sewer/600/400",
  "water-heaters-boilers": "https://picsum.photos/seed/waterheater/600/400",
  "gas-lines": "https://picsum.photos/seed/gasline/600/400",
};

const serviceAlts: Record<string, string> = {
  "residential-plumbing": "Plumber working on residential pipe installation",
  "commercial-plumbing": "Commercial plumbing repair in progress",
  "drain-cleaning": "Professional drain cleaning equipment in use",
  "sewer-water-lines": "Sewer line inspection and repair work",
  "water-heaters-boilers": "Water heater installation and service",
  "gas-lines": "Gas line installation by a licensed plumber",
};

interface ServiceCardGridProps {
  heading?: string;
  sectionLabel?: string;
  bgColor?: "white" | "off-white";
  limit?: number;
}

export function ServiceCardGrid({
  heading = "Plumbing Services for Anne Arundel County Homes & Businesses",
  sectionLabel = "WHAT WE FIX",
  bgColor = "off-white",
  limit,
}: ServiceCardGridProps) {
  const services = limit ? SERVICES.slice(0, limit) : SERVICES;

  return (
    <section
      className={bgColor === "off-white" ? "bg-off-white section-padding" : "bg-white section-padding"}
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="section-label text-gold mb-3">{sectionLabel}</p>
          <h2
            id="services-heading"
            className="font-display font-bold text-h2-mobile md:text-h2 text-navy"
          >
            {heading}
          </h2>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/${service.slug}`}
                className="group block bg-white rounded-sm overflow-hidden border border-light-gray hover:border-navy transition-all duration-150 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={serviceImages[service.slug] ?? `https://picsum.photos/seed/${service.slug}/600/400`}
                    alt={serviceAlts[service.slug] ?? `${service.name} service`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-display font-bold text-h3-mobile md:text-h3 text-navy mb-2 group-hover:text-gold transition-colors duration-150">
                    {service.name}
                  </h3>
                  <p className="text-body-sm text-charcoal font-sans mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-navy font-sans font-semibold text-sm group-hover:text-gold transition-colors duration-150">
                    Learn More
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
