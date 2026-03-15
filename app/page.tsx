import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { MeetRobbie } from "@/components/sections/MeetRobbie";
import { ServiceCardGrid } from "@/components/sections/ServiceCardGrid";
import { EmergencyBanner } from "@/components/sections/EmergencyBanner";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ReviewGrid } from "@/components/sections/ReviewCard";
import { InstagramGrid } from "@/components/sections/InstagramGrid";
import { ServiceAreaSection } from "@/components/sections/ServiceAreaSection";
import { ContactForm } from "@/components/sections/ContactForm";
import { HomepageSchema } from "@/components/sections/SchemaMarkup";
import { PHONE_HREF } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Brookman Plumbing — Master Plumber in Anne Arundel County, MD",
  description:
    "Robbie Brookman is Anne Arundel County's owner-operated master plumber. 30+ years experience. Serving Edgewater, Annapolis, Severna Park & 15+ more cities. Call for a free estimate.",
};

export default function HomePage() {
  return (
    <>
      <HomepageSchema />

      {/* Section 1: Hero */}
      <Hero
        variant="homepage"
        sectionLabel="ANNE ARUNDEL COUNTY'S MASTER PLUMBER"
        headline="Every Job. Every Time. Robbie Brookman."
        subtext="Owner-operated plumbing since 1994. When you call Brookman, Robbie answers — and Robbie shows up."
        primaryCta={{
          label: "Call for a Free Estimate — (410) 956-7617",
          href: PHONE_HREF,
          isPhone: true,
        }}
        secondaryCta={{
          label: "Request a Quote Online →",
          href: "/contact",
        }}
        imageSrc="https://picsum.photos/1920/1080?grayscale"
        imageAlt="Robbie Brookman, master plumber, working on a residential plumbing job in Anne Arundel County"
      />

      {/* Section 2: Trust Bar */}
      <TrustBar />

      {/* Section 3: Meet Robbie */}
      <MeetRobbie variant="homepage" />

      {/* Section 4: Services */}
      <ServiceCardGrid
        sectionLabel="WHAT WE FIX"
        heading="Plumbing Services for Anne Arundel County Homes & Businesses"
        bgColor="off-white"
      />

      {/* Section 5: Emergency CTA Banner */}
      <EmergencyBanner />

      {/* Section 6: Process Steps */}
      <ProcessSteps
        bgColor="white"
        sectionLabel="HOW IT WORKS"
        heading="What Happens When You Call"
      />

      {/* Section 7: Featured Testimonials */}
      <ReviewGrid
        reviewIds={[1, 2, 5]}
        variant="featured"
        sectionLabel="WHAT CUSTOMERS SAY"
        heading="Trusted by Homeowners Across Anne Arundel County"
        bgColor="off-white"
        showLink={true}
        columns={3}
      />

      {/* Section 8: Recent Work */}
      <InstagramGrid />

      {/* Section 9: Service Area Map */}
      <ServiceAreaSection
        sectionLabel="WHERE WE WORK"
        heading="Serving Anne Arundel County & Surrounding Areas"
        bgColor="off-white"
        mapHeight={260}
        showAllLink={true}
        limitCities={10}
      />

      {/* Section 10: Condensed Contact Form */}
      <section className="bg-navy section-padding" aria-labelledby="contact-cta-heading">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm
            variant="condensed"
            heading="Get a Free Estimate"
            bgColor="navy"
          />
        </div>
      </section>
    </>
  );
}
