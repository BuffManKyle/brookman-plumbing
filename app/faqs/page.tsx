import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { FAQPageSchema } from "@/components/sections/SchemaMarkup";

export const metadata: Metadata = {
  title: "Plumbing FAQs | Brookman Plumbing | Anne Arundel County",
  description:
    "Answers to common plumbing questions from Brookman Plumbing — Anne Arundel County's owner-operated master plumber. Pricing, services, what to expect.",
};

export default function FAQsPage() {
  return (
    <>
      <FAQPageSchema />
      <Hero
        variant="standard"
        headline="Common Plumbing Questions, Answered"
        subtext="Everything you need to know before calling — from pricing to what to expect on the day of service."
      />
      <FAQAccordion bgColor="white" showHeading={false} />
    </>
  );
}
