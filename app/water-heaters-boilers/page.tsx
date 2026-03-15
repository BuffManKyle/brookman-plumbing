import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Water Heaters & Boilers in Anne Arundel County, MD | Brookman Plumbing",
  description:
    "Water heater and boiler installation, repair, and replacement across Anne Arundel County. Tank and tankless systems. Same-day service available. Free estimates.",
};

export default function WaterHeatersBoilersPage() {
  return (
    <ServicePageTemplate
      serviceName="Water Heaters & Boilers"
      slug="water-heaters-boilers"
      metaDescription="Water heater and boiler installation, repair, and replacement in Anne Arundel County, MD."
      heroImageSrc="https://picsum.photos/seed/waterheater/1920/1080?grayscale"
      heroImageAlt="Water heater installation in progress in a residential utility room"
      heroSubtext="No hot water is more than an inconvenience. Robbie Brookman handles tank and tankless water heater replacement throughout Anne Arundel County — often same day."
      contentBlocks={[
        "Water heater failure is one of the most common plumbing emergencies for homeowners — and one of the most disruptive. No hot water affects showers, laundry, dishes, and daily routines immediately. Robbie Brookman handles water heater service throughout Anne Arundel County, with same-day replacement available in most cases.",
        "Tank water heater services include standard tank replacement (30, 40, 50, and 80 gallon units), expansion tank installation to meet current code requirements, anode rod replacement for life extension, thermostat and heating element diagnosis and replacement, and pressure relief valve testing and replacement.",
        "Tankless water heater services include new installation, replacement of existing tankless units, descaling and maintenance for units in hard water areas, and conversion from tank to tankless for homeowners looking to reduce energy costs. Robbie assesses your household's hot water demand before recommending a tankless system — not every home benefits from the switch, and he will tell you honestly if yours does not.",
        "Boiler services include circulator pump replacement, zone valve repair and replacement, expansion tank service, pressure relief valve replacement, and annual maintenance. Anne Arundel County's older homes with hydronic heating systems are well within Robbie's experience.",
        "Most water heater replacements can be completed within a few hours of arrival. Robbie hauls away the old unit, installs the new one to current code, and tests the system before leaving.",
      ]}
      reviewIds={[3, 1]}
    />
  );
}
