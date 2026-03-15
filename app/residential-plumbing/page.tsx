import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Residential Plumbing in Anne Arundel County, MD | Brookman Plumbing",
  description:
    "Full-service residential plumbing for Anne Arundel County homeowners. Robbie Brookman personally handles every job — repairs, installations, and replacements. Free estimates.",
};

export default function ResidentialPlumbingPage() {
  return (
    <ServicePageTemplate
      serviceName="Residential Plumbing"
      slug="residential-plumbing"
      metaDescription="Full-service residential plumbing for homes in Anne Arundel County, MD."
      heroImageSrc="https://picsum.photos/seed/residential/1920/1080?grayscale"
      heroImageAlt="Plumber working on residential pipe installation in an Anne Arundel County home"
      heroSubtext="From leaky faucets to full repipes — Robbie Brookman personally handles every residential job across Anne Arundel County."
      contentBlocks={[
        "Residential plumbing covers everything from the fixtures your family uses every day to the supply and drain lines running behind your walls. When something goes wrong — a slow drain, a dripping faucet, a toilet that keeps running, water pressure that has gradually faded — it affects the quality of daily life in ways that compound over time.",
        "Robbie Brookman has been handling residential plumbing for Anne Arundel County homeowners since 1994. He personally inspects, diagnoses, and performs every job — no apprentices, no subcontractors. That means the diagnosis is accurate, the work is done to code, and the pricing is honest.",
        "Common residential services include faucet and fixture replacement, toilet repair and replacement, supply line repair and replacement, garbage disposal installation and service, water pressure diagnosis and correction, fixture shut-off valve replacement, and full home repipes where the existing supply system has reached end-of-life.",
        "Robbie also handles larger scope residential work: bathroom remodel rough-in, addition plumbing, and coordination with general contractors on renovation projects. He pulls his own permits and leaves documentation you can provide to future buyers or your insurance company.",
        "If you are unsure whether your issue requires a plumber, call and describe what you are seeing. Robbie gives honest advice — if it is something you can safely handle yourself, he will tell you. If it requires professional attention, he will tell you that too, along with a clear explanation of why.",
      ]}
      reviewIds={[2, 5]}
    />
  );
}
