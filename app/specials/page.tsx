import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { CouponGrid } from "@/components/sections/CouponCard";
import { ProcessSteps } from "@/components/sections/ProcessSteps";

export const metadata: Metadata = {
  title: "Plumbing Coupons & Discounts | Anne Arundel County | Brookman Plumbing",
  description:
    "Save on your next plumbing service with Brookman Plumbing. $20 off any service call, $50 off water heater installation, $100 off sewer work. Anne Arundel County, MD.",
};

export default function SpecialsPage() {
  return (
    <>
      <Hero
        variant="standard"
        headline="Save on Your Next Service Call"
        subtext="Three ways to save with Brookman Plumbing. Just mention the offer when you call."
      />
      <CouponGrid />
      <ProcessSteps bgColor="off-white" />
    </>
  );
}
