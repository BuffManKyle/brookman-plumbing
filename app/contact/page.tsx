import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { ContactForm } from "@/components/sections/ContactForm";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Brookman Plumbing | Anne Arundel County | Free Estimate",
  description:
    "Call, email, or send a message. Robbie Brookman will get back to you the same day. Free estimates on all plumbing services in Anne Arundel County, MD.",
};

const ServiceAreaMap = dynamic(
  () => import("@/components/sections/ServiceAreaMap").then((m) => m.ServiceAreaMap),
  {
    ssr: false,
    loading: () => (
      <div className="bg-navy/10 animate-pulse rounded" style={{ height: "200px" }} />
    ),
  }
);

export default function ContactPage() {
  return (
    <>
      <Hero
        variant="standard"
        headline="Get in Touch"
        subtext="Call, email, or send a message. Robbie will get back to you the same day."
      />

      <section className="bg-white section-padding" aria-labelledby="contact-page-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="contact-page-heading" className="sr-only">Contact Brookman Plumbing</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Form */}
            <div>
              <ContactForm variant="full" heading="Request a Free Quote" />
            </div>

            {/* Right: Contact details + map */}
            <div className="space-y-8">
              <div>
                <h3 className="font-display font-bold text-h3 text-navy mb-5">Contact Details</h3>
                <ul className="space-y-4">
                  <li>
                    <a
                      href={PHONE_HREF}
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center flex-shrink-0">
                        <Phone size={16} className="text-gold" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-sans text-xs text-mid-gray uppercase tracking-wide">Phone</p>
                        <p className="font-sans font-bold text-navy text-xl group-hover:text-gold transition-colors">
                          {PHONE}
                        </p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href={EMAIL_HREF} className="flex items-center gap-3 group">
                      <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center flex-shrink-0">
                        <Mail size={16} className="text-gold" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-sans text-xs text-mid-gray uppercase tracking-wide">Email</p>
                        <p className="font-sans font-semibold text-navy group-hover:text-gold transition-colors">
                          {EMAIL}
                        </p>
                      </div>
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center flex-shrink-0">
                      <MapPin size={16} className="text-gold" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-sans text-xs text-mid-gray uppercase tracking-wide">Base</p>
                      <p className="font-sans font-semibold text-navy">Edgewater, MD 21037</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center flex-shrink-0">
                      <Clock size={16} className="text-gold" aria-hidden="true" />
                    </div>
                    <div>
                      {/* needs client review: update with confirmed hours */}
                      <p className="font-sans text-xs text-mid-gray uppercase tracking-wide">Hours</p>
                      <p className="font-sans font-semibold text-navy">Mon–Fri 8am–5pm</p>
                      <p className="font-sans text-sm text-mid-gray">Sat 8am–1pm · Emergency calls welcome</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Mini map */}
              <div>
                <h3 className="font-sans font-semibold text-navy text-sm uppercase tracking-widest mb-3">
                  Based in Edgewater, MD
                </h3>
                <div className="rounded-sm overflow-hidden border border-light-gray">
                  <ServiceAreaMap height={200} zoom={12} centerLat={38.9373} centerLng={-76.5536} cityName="Edgewater" />
                </div>
              </div>

              {/* Abbreviated process steps */}
              <div className="bg-off-white rounded-sm p-5">
                <h3 className="font-sans font-semibold text-navy mb-3 text-sm uppercase tracking-widest">What Happens Next</h3>
                <ol className="space-y-2">
                  {["Submit your request or call", "Robbie responds same day", "Free estimate, work scheduled"].map((step, i) => (
                    <li key={step} className="flex items-center gap-3 font-sans text-sm text-charcoal">
                      <span className="w-6 h-6 rounded-full bg-navy text-gold flex items-center justify-center text-xs font-bold flex-shrink-0" aria-hidden="true">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
