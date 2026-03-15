import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Sewer & Water Lines in Anne Arundel County, MD | Brookman Plumbing",
  description:
    "Sewer line inspection, repair, and replacement. Main water line service. Robbie Brookman handles line work throughout Anne Arundel County. Free estimates — call today.",
};

export default function SewerWaterLinesPage() {
  return (
    <ServicePageTemplate
      serviceName="Sewer & Water Lines"
      slug="sewer-water-lines"
      metaDescription="Sewer line inspection, repair, and replacement. Main water line service in Anne Arundel County, MD."
      heroImageSrc="https://picsum.photos/seed/sewer/1920/1080?grayscale"
      heroImageAlt="Sewer line repair in progress at a residential property in Anne Arundel County"
      heroSubtext="Sewer and water line problems are among the most serious — and most misdiagnosed — plumbing issues. Robbie Brookman handles them right."
      contentBlocks={[
        "Sewer and water line problems are often invisible until they become emergencies. A slowly deteriorating sewer line may show only subtle signs — occasional drain backup, a soft spot in the yard, an unexplained odor — before failing completely. Main water line issues present as unexplained drops in pressure, wet areas in the yard, or spikes in your water bill. Both require a licensed, experienced plumber to diagnose accurately.",
        "Robbie Brookman has been diagnosing and repairing sewer and water lines in Anne Arundel County for over 30 years. He uses camera inspection to assess line condition before recommending repair or replacement — because the right answer depends on what is actually happening inside the pipe, not on what is easiest to sell.",
        "Sewer line services include camera inspection, hydro-jetting to clear root intrusion and grease buildup, spot repair for isolated damage, and full sewer line replacement when the line has reached end of life. In many cases, trenchless repair methods can minimize disruption to landscaping and hardscaping.",
        "Main water line services include leak detection, line repair, and full replacement. Anne Arundel County's older neighborhoods frequently have original galvanized or even lead service lines — Robbie identifies these and coordinates with county utilities on replacement when required.",
        "If you have experienced recurring sewer backups, slow drains throughout the house, or unexplained wet areas in your yard, call for a camera inspection. The cost of an accurate diagnosis is far less than the cost of repeated service calls that address symptoms instead of causes.",
      ]}
      reviewIds={[4, 1]}
    />
  );
}
