import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ReviewGrid } from "@/components/sections/ReviewCard";
import { ContactForm } from "@/components/sections/ContactForm";
import { PHONE_HREF } from "@/lib/utils";
import { AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "Emergency Plumber Anne Arundel County | Same-Day Service | Brookman Plumbing",
  description:
    "Plumbing emergency in Anne Arundel County? Robbie Brookman takes same-day emergency calls. One call — Robbie answers and shows up. Call (410) 956-7617.",
};

const emergencyScenarios = [
  "Burst or broken pipe — visible water damage",
  "Sewage backup in toilets, drains, or basement",
  "No hot water — water heater failure",
  "Gas smell in the home — leave immediately, then call",
  "Flooding from appliance line failure",
  "Main water line break or pressure loss",
  "Frozen and burst pipes in winter",
  "Toilet overflow that won't stop",
];

export default function EmergencyPlumbingPage() {
  return (
    <>
      {/* Hero — emergency variant with red accent bar */}
      <Hero
        variant="emergency"
        accentBar={true}
        sectionLabel="EMERGENCY SERVICE"
        headline="Water on the Floor? Call Robbie Now."
        subtext="Brookman Plumbing takes same-day emergency calls across Anne Arundel County. One call. Robbie answers."
        primaryCta={{
          label: "Call (410) 956-7617 Now",
          href: PHONE_HREF,
          isPhone: true,
        }}
        imageSrc="https://picsum.photos/seed/emergency/1920/1080?grayscale"
        imageAlt="Plumber responding to a burst pipe emergency in a residential home"
      />

      {/* Trust Bar — emergency variant */}
      <TrustBar variant="emergency" />

      {/* What counts as an emergency */}
      <section className="bg-white section-padding" aria-labelledby="emergency-scenarios-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="section-label text-emergency-red mb-3">KNOW WHEN TO CALL</p>
            <h2
              id="emergency-scenarios-heading"
              className="font-display font-bold text-h2-mobile md:text-h2 text-navy"
            >
              What Counts as a Plumbing Emergency?
            </h2>
            <p className="font-sans text-body text-charcoal mt-3 max-w-2xl mx-auto">
              If any of these apply to your situation, call Robbie directly. Don&apos;t wait for a
              scheduled appointment — these issues can cause thousands of dollars in damage if left
              unaddressed.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {emergencyScenarios.map((scenario) => (
              <li
                key={scenario}
                className="flex items-start gap-3 bg-off-white border-l-4 border-emergency-red px-4 py-3 rounded-r-sm"
              >
                <AlertTriangle
                  size={16}
                  className="text-emergency-red flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="font-sans text-body text-charcoal">{scenario}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 text-center">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 bg-emergency-red text-white hover:bg-red-800 transition-colors px-8 py-4 rounded font-sans font-bold text-lg"
            >
              Call Robbie Now — (410) 956-7617
            </a>
          </div>
        </div>
      </section>

      {/* Process Steps — emergency variant */}
      <ProcessSteps
        variant="emergency"
        bgColor="off-white"
        sectionLabel="WHAT HAPPENS NEXT"
        heading="How Emergency Response Works"
      />

      {/* Reviews */}
      <ReviewGrid
        reviewIds={[1, 3]}
        variant="featured"
        sectionLabel="EMERGENCY RESPONSE"
        heading="What Customers Say About Robbie&apos;s Response Time"
        bgColor="white"
        columns={2}
      />

      {/* Contact Form */}
      <section className="bg-navy section-padding" aria-labelledby="emergency-contact-heading">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label text-emergency-red mb-3 text-center">CAN&apos;T CALL RIGHT NOW?</p>
          <ContactForm
            variant="full"
            heading="Send Your Address & Issue — Robbie Will Call You Back"
            bgColor="navy"
          />
        </div>
      </section>
    </>
  );
}
