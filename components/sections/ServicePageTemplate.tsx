import Image from "next/image";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { ReviewGrid } from "@/components/sections/ReviewCard";
import { ServiceCardGrid } from "@/components/sections/ServiceCardGrid";
import { ContactForm } from "@/components/sections/ContactForm";
import { ServiceSchema } from "@/components/sections/SchemaMarkup";
import { Phone } from "lucide-react";
import { PHONE, PHONE_HREF, SERVICE_AREAS } from "@/lib/utils";

interface ServicePageProps {
  serviceName: string;
  slug: string;
  metaDescription: string;
  heroImageSrc: string;
  heroImageAlt: string;
  heroSubtext: string;
  contentBlocks: string[];
  faqCategory?: string;
  reviewIds?: number[];
  relatedSlugs?: string[];
}

export function ServicePageTemplate({
  serviceName,
  slug,
  metaDescription,
  heroImageSrc,
  heroImageAlt,
  heroSubtext,
  contentBlocks,
  reviewIds = [1, 3],
  relatedSlugs,
}: ServicePageProps) {
  return (
    <>
      <ServiceSchema serviceName={serviceName} description={metaDescription} />

      {/* Hero */}
      <Hero
        variant="service"
        sectionLabel="BROOKMAN PLUMBING"
        headline={serviceName}
        subtext={heroSubtext}
        primaryCta={{
          label: `Call for a Free Estimate — ${PHONE}`,
          href: PHONE_HREF,
          isPhone: true,
        }}
        imageSrc={heroImageSrc}
        imageAlt={heroImageAlt}
      />

      {/* Trust Bar */}
      <TrustBar />

      {/* Service Content + Sidebar */}
      <section className="bg-white section-padding" aria-labelledby="service-content-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
            {/* Main content */}
            <div className="lg:col-span-2">
              <h2
                id="service-content-heading"
                className="font-display font-bold text-h2-mobile md:text-h2 text-navy mb-6"
              >
                {serviceName} in Anne Arundel County
              </h2>
              <div className="space-y-4">
                {contentBlocks.map((block, i) => (
                  <p key={i} className="font-sans text-body text-charcoal leading-relaxed">
                    {block}
                  </p>
                ))}
              </div>

              {/* Service area mention for SEO */}
              <div className="mt-8 p-4 bg-off-white border border-light-gray rounded-sm">
                <h3 className="font-sans font-semibold text-navy text-sm uppercase tracking-widest mb-3">
                  Serving All of Anne Arundel County
                </h3>
                <p className="font-sans text-body-sm text-charcoal mb-3">
                  Brookman Plumbing provides {serviceName.toLowerCase()} throughout Anne Arundel County,
                  including:
                </p>
                <ul className="flex flex-wrap gap-x-3 gap-y-1">
                  {SERVICE_AREAS.slice(0, 10).map((city) => (
                    <li key={city.slug} className="font-sans text-body-sm text-mid-gray">
                      {city.name}
                    </li>
                  ))}
                  <li className="font-sans text-body-sm text-mid-gray">and more.</li>
                </ul>
              </div>
            </div>

            {/* Sidebar CTA */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-5">
                <div className="bg-navy rounded-sm p-6 text-white">
                  <h3 className="font-display font-bold text-h3 text-white mb-3">
                    Get a Free Estimate
                  </h3>
                  <p className="font-sans text-white/80 text-sm mb-5">
                    Robbie will call you back the same day with honest, upfront pricing.
                  </p>
                  <a
                    href={PHONE_HREF}
                    className="flex items-center justify-center gap-2 w-full bg-gold text-navy hover:bg-gold-light transition-colors py-3 rounded font-sans font-bold text-sm mb-4"
                  >
                    <Phone size={15} aria-hidden="true" />
                    Call {PHONE}
                  </a>
                  <ContactForm variant="condensed" bgColor="navy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQAccordion bgColor="off-white" limit={4} showHeading={true} />

      {/* Reviews */}
      <ReviewGrid
        reviewIds={reviewIds}
        variant="standard"
        sectionLabel="CUSTOMER REVIEWS"
        heading={`What Customers Say About Our ${serviceName}`}
        bgColor="white"
        columns={2}
      />

      {/* Related services */}
      <ServiceCardGrid
        sectionLabel="OTHER SERVICES"
        heading="More Services from Brookman Plumbing"
        bgColor="off-white"
        limit={3}
      />
    </>
  );
}
