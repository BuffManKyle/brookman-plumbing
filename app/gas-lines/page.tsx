import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Gas Lines in Anne Arundel County, MD | Brookman Plumbing",
  description:
    "Licensed gas line installation and repair in Anne Arundel County, MD. Robbie Brookman is a Maryland-licensed master plumber — the only person you should trust with gas line work.",
};

export default function GasLinesPage() {
  return (
    <ServicePageTemplate
      serviceName="Gas Lines"
      slug="gas-lines"
      metaDescription="Licensed gas line installation and repair in Anne Arundel County, MD."
      heroImageSrc="https://picsum.photos/seed/gasline/1920/1080?grayscale"
      heroImageAlt="Licensed plumber inspecting gas line connections at a residential property"
      heroSubtext="Gas line work requires a licensed master plumber — not a handyman. Robbie Brookman is Maryland-licensed and handles gas line installation and repair throughout Anne Arundel County."
      contentBlocks={[
        "Gas line work is not optional to have done correctly. A gas leak or improper installation is a fire and explosion hazard, a carbon monoxide hazard, and a liability. In Maryland, gas line work must be performed by a licensed plumber — not a handyman, not a HVAC technician, not a homeowner. Robbie Brookman holds a Maryland Master Plumber license and performs all gas line work to code.",
        "Gas line services include new gas line installation for ranges, dryers, fireplaces, gas grills, and whole-house generators. Robbie also handles gas line rerouting during kitchen and laundry renovations, gas line extensions to new appliances, and pressure testing after any gas system modification.",
        "Gas line repair services include leak detection and repair, corroded fitting replacement, shutoff valve replacement, and flexible connector replacement on appliances. If you smell gas in your home, leave immediately and call 911 before calling anyone else. Once the utility has verified the premises are safe, call Robbie for diagnosis and repair.",
        "Robbie pulls all required permits for gas work and schedules the required inspections. Documentation is provided at job completion — important for insurance purposes and if you ever sell the home.",
        "Do not hire unlicensed workers for gas line work. The cost of proper, licensed installation is not a place to cut corners. Call for a free estimate — honest pricing from a licensed professional.",
      ]}
      reviewIds={[2, 3]}
    />
  );
}
