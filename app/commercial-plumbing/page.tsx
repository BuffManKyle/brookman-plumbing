import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Commercial Plumbing in Anne Arundel County, MD | Brookman Plumbing",
  description:
    "Commercial plumbing for businesses across Anne Arundel County. Robbie Brookman handles small to mid-size commercial properties with the same personal attention as residential work.",
};

export default function CommercialPlumbingPage() {
  return (
    <ServicePageTemplate
      serviceName="Commercial Plumbing"
      slug="commercial-plumbing"
      metaDescription="Commercial plumbing for businesses in Anne Arundel County, MD."
      heroImageSrc="https://picsum.photos/seed/commercial/1920/1080?grayscale"
      heroImageAlt="Commercial plumbing work in progress in an Anne Arundel County business"
      heroSubtext="Small to mid-size commercial plumbing across Anne Arundel County — handled personally by Robbie Brookman, licensed master plumber."
      contentBlocks={[
        "Commercial plumbing requires a licensed professional who understands the difference between residential code and commercial code, and who can work efficiently to minimize disruption to your business operations. Robbie Brookman is a Maryland-licensed master plumber who handles small to mid-size commercial properties throughout Anne Arundel County.",
        "Commercial services include restroom fixture repair and replacement, commercial water heater installation and service, backflow prevention device installation and testing, grease trap service, commercial drain and sewer line work, and supply line repairs. For larger commercial projects, Robbie coordinates with general contractors and pulls all required permits.",
        "Business owners appreciate that when they call Brookman Plumbing, they get a master plumber with 30 years of experience — not a dispatcher routing calls to the closest available technician. For recurring facility needs, Robbie is available for scheduled maintenance visits.",
        "Call to discuss your commercial property's specific needs. Robbie will assess the scope, provide honest pricing, and give you a realistic timeline — then deliver on it.",
      ]}
      reviewIds={[1, 4]}
    />
  );
}
