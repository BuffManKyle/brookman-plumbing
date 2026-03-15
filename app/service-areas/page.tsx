import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { ReviewGrid } from "@/components/sections/ReviewCard";
import { SERVICE_AREAS } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Plumber Serving Anne Arundel County & Surrounding Areas | Brookman Plumbing",
  description:
    "Robbie Brookman has lived and worked in Anne Arundel County his entire career. Serving 20+ cities including Annapolis, Edgewater, Severna Park, Glen Burnie and more.",
};

const ServiceAreaMap = dynamic(
  () => import("@/components/sections/ServiceAreaMap").then((m) => m.ServiceAreaMap),
  {
    ssr: false,
    loading: () => (
      <div
        className="bg-navy/10 animate-pulse rounded"
        style={{ height: "380px", width: "100%" }}
        aria-label="Loading service area map"
      />
    ),
  }
);

export default function ServiceAreasPage() {
  return (
    <>
      <Hero
        variant="standard"
        headline="Plumbing Service Across Anne Arundel County"
        subtext="Robbie Brookman has lived and worked in Anne Arundel County his entire life. When he shows up, he knows the neighborhoods, the housing stock, and the common issues in each area."
      />

      {/* Full map */}
      <section className="bg-white section-padding" aria-labelledby="map-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="section-label text-gold mb-3">SERVICE TERRITORY</p>
            <h2
              id="map-heading"
              className="font-display font-bold text-h2-mobile md:text-h2 text-navy"
            >
              Anne Arundel County & Surrounding Areas
            </h2>
          </div>

          <div className="rounded-sm overflow-hidden border border-light-gray shadow-sm mb-10">
            <ServiceAreaMap height={380} zoom={10} />
          </div>

          {/* All cities grid */}
          <nav aria-label="All service area cities">
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {SERVICE_AREAS.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/service-areas/${city.slug}`}
                    className="block py-3 px-4 bg-off-white border border-light-gray rounded text-sm font-sans font-semibold text-navy hover:bg-navy hover:text-white hover:border-navy transition-colors duration-150 text-center"
                  >
                    {city.name}, MD
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Local knowledge section */}
      <section className="bg-off-white section-padding" aria-labelledby="local-knowledge-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="section-label text-gold mb-3">LOCAL KNOWLEDGE</p>
            <h2
              id="local-knowledge-heading"
              className="font-display font-bold text-h2-mobile md:text-h2 text-navy mb-5"
            >
              Why Local Experience Matters in Plumbing
            </h2>
          </div>
          <div className="space-y-4 font-sans text-body text-charcoal leading-relaxed max-w-3xl mx-auto">
            <p>
              Anne Arundel County has a uniquely varied housing stock — from the historic homes of
              Annapolis with cast-iron and galvanized pipe systems, to the post-war ranches of Glen Burnie
              with aging copper runs, to the newer planned communities of Crofton and Odenton where
              modern PVC systems are common. Each era of construction brings its own plumbing challenges,
              and a plumber who has worked across all of them over three decades recognizes problems
              faster than one who arrived last year.
            </p>
            <p>
              Robbie also understands the geography — waterfront properties on the South River and the
              Chesapeake face different challenges than inland homes, and the well and pump systems common
              on Kent Island and in rural Davidsonville require specific expertise. This is not general
              knowledge. It is thirty years of showing up to these exact houses and solving these exact
              problems.
            </p>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ReviewGrid
        reviewIds={[1, 4]}
        variant="featured"
        sectionLabel="FROM THE COMMUNITY"
        heading="What Anne Arundel County Homeowners Say"
        bgColor="white"
        columns={2}
      />
    </>
  );
}
