import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Drain Cleaning in Anne Arundel County, MD | Brookman Plumbing",
  description:
    "Professional drain cleaning across Anne Arundel County. Slow drains, recurring clogs, main line blockages — Robbie Brookman clears them right the first time. Free estimates.",
};

export default function DrainCleaningPage() {
  return (
    <ServicePageTemplate
      serviceName="Drain Cleaning"
      slug="drain-cleaning"
      metaDescription="Professional drain cleaning for homes and businesses in Anne Arundel County, MD."
      heroImageSrc="https://picsum.photos/seed/drain/1920/1080?grayscale"
      heroImageAlt="Professional drain cleaning equipment clearing a blocked kitchen drain"
      heroSubtext="Slow drains, recurring clogs, and main line backups cleared fast — by Robbie Brookman, master plumber, not a crew."
      contentBlocks={[
        "A slow drain is an early warning. A fully blocked drain is an emergency. Most clogged drains fall somewhere in between — annoying enough to affect daily life, but easy to ignore until they get worse. Robbie Brookman clears blocked and slow drains throughout Anne Arundel County, with the diagnostic experience to tell you whether you have a simple clog or the beginning of a larger line problem.",
        "Kitchen drain cleaning addresses grease buildup, food particle accumulation, and soap scum deposits that accumulate over years of normal use. Bathroom drain cleaning clears hair, soap, and toothpaste buildup in sink, shower, and tub drains. Main line cleaning addresses blockages in the primary drain stack that serves the entire home — when multiple fixtures back up at once, this is usually the cause.",
        "Robbie uses professional-grade cable machines and hydro-jetting equipment to clear blockages that store-bought drain cleaners cannot touch. More importantly, he inspects the drain after clearing it to confirm the line is fully open — not just partially cleared.",
        "Recurring clogs are a diagnostic signal. If you have had the same drain cleared three times in two years, there is likely an underlying issue — root intrusion, a partially collapsed line, or a buildup problem that requires more than cable cleaning. Robbie diagnoses the cause and gives you honest options rather than selling you repeated service calls.",
      ]}
      reviewIds={[6, 1]}
    />
  );
}
