import type { Metadata } from "next";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServiceCardGrid } from "@/components/sections/ServiceCardGrid";
import { ReviewCard } from "@/components/sections/ReviewCard";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ContactForm } from "@/components/sections/ContactForm";
import { CitySchema } from "@/components/sections/SchemaMarkup";
import { SERVICE_AREAS, PHONE_HREF } from "@/lib/utils";

const ServiceAreaMap = dynamic(
  () => import("@/components/sections/ServiceAreaMap").then((m) => m.ServiceAreaMap),
  {
    ssr: false,
    loading: () => (
      <div
        className="bg-navy/10 animate-pulse rounded"
        style={{ height: "260px", width: "100%" }}
      />
    ),
  }
);

// City-specific copy and coordinates
const cityData: Record<
  string,
  {
    blurb: string;
    lat: number;
    lng: number;
    reviewId: number;
  }
> = {
  annapolis: {
    blurb:
      "Annapolis is home to some of the oldest residential plumbing systems in Maryland. Many historic properties still carry original cast-iron drain stacks and galvanized supply lines — Robbie has decades of experience diagnosing and updating these older systems without unnecessary gut-and-replace work. Waterfront properties along the Chesapeake and South River face additional challenges from humidity and ground movement that affect pipe integrity over time.",
    lat: 38.9784,
    lng: -76.4922,
    reviewId: 1,
  },
  arnold: {
    blurb:
      "Arnold's mix of post-war and mid-century homes presents common challenges with aging copper supply lines and original cast-iron drain stacks. Robbie serves Arnold homeowners with same-day response and no-surprise pricing.",
    lat: 39.0337,
    lng: -76.4994,
    reviewId: 2,
  },
  "brooklyn-park": {
    blurb:
      "Brooklyn Park's older housing stock — much of it built in the 1950s and 60s — often features galvanized steel water lines that have reached the end of their serviceable life. Robbie diagnoses and replaces aging infrastructure across Brooklyn Park without unnecessary disruption to your home.",
    lat: 39.2176,
    lng: -76.6088,
    reviewId: 3,
  },
  columbia: {
    blurb:
      "Columbia's planned community design means well-maintained infrastructure, but no plumbing system lasts forever. Robbie services Columbia homes and commercial properties with the same personal attention he brings to every job across Anne Arundel County.",
    lat: 39.2037,
    lng: -76.8610,
    reviewId: 4,
  },
  crofton: {
    blurb:
      "Crofton's newer planned community infrastructure generally means modern PVC and copper systems in good condition, but even newer systems develop issues. HOA-adjacent properties sometimes have restrictions on exterior work — Robbie is familiar with navigating those requirements.",
    lat: 39.0051,
    lng: -76.6838,
    reviewId: 5,
  },
  davidsonville: {
    blurb:
      "Davidsonville's rural character means many properties rely on well and pump systems rather than municipal water. Robbie has extensive experience with well pressure tanks, pump systems, and the private septic connections common in this part of the county.",
    lat: 38.9318,
    lng: -76.6427,
    reviewId: 6,
  },
  edgewater: {
    blurb:
      "Edgewater is Robbie's home base — he has served this community for over 30 years and knows the local housing stock intimately. From waterfront properties on the South River to suburban developments inland, Brookman Plumbing is Edgewater's go-to master plumber.",
    lat: 38.9373,
    lng: -76.5536,
    reviewId: 1,
  },
  "ellicott-city": {
    blurb:
      "Ellicott City's historic Old Ellicott City district contains some of the oldest plumbing in Howard County, while the surrounding newer developments have modern systems. Robbie serves both — with the knowledge to handle vintage cast-iron as confidently as modern PEX.",
    lat: 39.2673,
    lng: -76.7983,
    reviewId: 2,
  },
  gambrills: {
    blurb:
      "Gambrills sits in one of Anne Arundel County's faster-growing corridors. Robbie serves new and established homes throughout Gambrills with fast response and honest, upfront pricing.",
    lat: 39.0290,
    lng: -76.6638,
    reviewId: 3,
  },
  "glen-burnie": {
    blurb:
      "Glen Burnie's older housing stock — including significant numbers of homes built in the 1940s through 1960s — frequently presents aging main water lines, original cast-iron drain systems, and galvanized pipe issues. Robbie has decades of experience modernizing these systems efficiently and affordably.",
    lat: 39.1626,
    lng: -76.6249,
    reviewId: 4,
  },
  "kent-island": {
    blurb:
      "Kent Island's waterfront and near-waterfront properties present unique plumbing challenges — high humidity, seasonal home use, well and pump systems, and the occasional frozen pipe in winter. Robbie is familiar with Kent Island's specific conditions and serves the island year-round.",
    lat: 38.9832,
    lng: -76.3138,
    reviewId: 5,
  },
  millersville: {
    blurb:
      "Millersville's residential neighborhoods include a broad range of housing ages and plumbing systems. Robbie provides reliable, same-day service to Millersville homeowners across all types of plumbing needs.",
    lat: 39.0540,
    lng: -76.6305,
    reviewId: 6,
  },
  odenton: {
    blurb:
      "Odenton has grown rapidly over the past two decades, bringing a mix of newer townhome developments and established single-family homes. Robbie serves all of Odenton — from the newest construction to homes that predate the BRAC-era growth.",
    lat: 39.0765,
    lng: -76.6997,
    reviewId: 1,
  },
  pasadena: {
    blurb:
      "Pasadena's diverse housing stock runs from waterfront cottages to suburban developments, with plumbing systems spanning seven or eight decades. Robbie handles all of it — with the diagnostic experience to solve problems that other plumbers miss.",
    lat: 39.1115,
    lng: -76.5527,
    reviewId: 2,
  },
  severn: {
    blurb:
      "Severn's residential neighborhoods offer a wide range of housing ages and styles. Robbie provides fast, professional plumbing service throughout Severn with the same personal attention he brings to every job.",
    lat: 39.1415,
    lng: -76.6988,
    reviewId: 3,
  },
  "severna-park": {
    blurb:
      "Severna Park is one of Anne Arundel County's most established communities, with many homes dating to the 1950s and 60s. Aging supply lines and original drain systems are common — Robbie diagnoses and resolves these issues efficiently and at fair prices.",
    lat: 39.0726,
    lng: -76.5486,
    reviewId: 4,
  },
  "upper-marlboro": {
    blurb:
      "Upper Marlboro sits at the edge of Brookman Plumbing's service territory in Prince George's County. Robbie serves Upper Marlboro homeowners and small businesses with the same quality and responsiveness he provides throughout Anne Arundel County.",
    lat: 38.8234,
    lng: -76.7497,
    reviewId: 5,
  },
  bowie: {
    blurb:
      "Bowie is one of the largest cities in Prince George's County and home to a broad range of housing ages and styles. Robbie serves Bowie residents with prompt response times and honest, upfront pricing on all plumbing services.",
    lat: 38.9420,
    lng: -76.7791,
    reviewId: 6,
  },
};

interface PageProps {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return SERVICE_AREAS.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params;
  const cityObj = SERVICE_AREAS.find((c) => c.slug === city);
  if (!cityObj) return {};
  return {
    title: `Plumber in ${cityObj.name}, MD | Brookman Plumbing | Anne Arundel County`,
    description: `Need a plumber in ${cityObj.name}, MD? Robbie Brookman is Anne Arundel County's owner-operated master plumber. 30+ years experience. Free estimates. Call (410) 956-7617.`,
  };
}

export default async function CityPage({ params }: PageProps) {
  const { city } = await params;
  const cityObj = SERVICE_AREAS.find((c) => c.slug === city);
  if (!cityObj) notFound();

  const data = cityData[city] ?? {
    blurb: `Robbie Brookman provides professional plumbing services throughout ${cityObj.name}, MD. Call for a free estimate — same-day response available.`,
    lat: 38.96,
    lng: -76.55,
    reviewId: 1,
  };

  return (
    <>
      <CitySchema cityName={cityObj.name} />

      <Hero
        variant="standard"
        sectionLabel="LOCAL PLUMBING SERVICE"
        headline={`Your Local Plumber in ${cityObj.name}, Maryland`}
        subtext={`Robbie Brookman personally handles every job in ${cityObj.name}. No subcontractors, no dispatchers — just a master plumber who shows up and does the work.`}
        primaryCta={{
          label: "Call for a Free Estimate",
          href: PHONE_HREF,
          isPhone: true,
        }}
      />

      <TrustBar />

      {/* City-specific copy */}
      <section
        className="bg-white section-padding"
        aria-labelledby={`city-intro-heading`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label text-gold mb-3">{cityObj.name.toUpperCase()}, MD</p>
          <h2
            id="city-intro-heading"
            className="font-display font-bold text-h2-mobile md:text-h2 text-navy mb-5"
          >
            Plumbing Service in {cityObj.name}
          </h2>
          <p className="font-sans text-body-lg text-charcoal leading-relaxed">{data.blurb}</p>
        </div>
      </section>

      {/* Services */}
      <ServiceCardGrid
        sectionLabel="SERVICES IN YOUR AREA"
        heading={`Plumbing Services Available in ${cityObj.name}`}
        bgColor="off-white"
      />

      {/* Local review */}
      <section className="bg-white section-padding" aria-labelledby="local-review-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label text-gold mb-3 text-center">CUSTOMER REVIEW</p>
          <h2
            id="local-review-heading"
            className="font-display font-bold text-h2-mobile md:text-h2 text-navy text-center mb-8"
          >
            What Local Customers Say
          </h2>
          <ReviewCard reviewId={data.reviewId} variant="featured" />
        </div>
      </section>

      {/* Process Steps */}
      <ProcessSteps bgColor="off-white" />

      {/* Contact Form */}
      <section className="bg-white section-padding" aria-labelledby="city-contact-heading">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm
            variant="full"
            heading={`Request a Free Quote in ${cityObj.name}`}
          />
        </div>
      </section>

      {/* City map */}
      <section className="bg-off-white section-padding" aria-labelledby="city-map-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label text-gold mb-3 text-center">SERVICE LOCATION</p>
          <h2
            id="city-map-heading"
            className="font-display font-bold text-h2-mobile md:text-h2 text-navy text-center mb-8"
          >
            {cityObj.name}, Maryland
          </h2>
          <div className="rounded-sm overflow-hidden border border-light-gray shadow-sm">
            <ServiceAreaMap
              height={260}
              zoom={12}
              centerLat={data.lat}
              centerLng={data.lng}
              cityName={cityObj.name}
            />
          </div>
        </div>
      </section>
    </>
  );
}
