import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const PHONE = "(410) 956-7617";
export const PHONE_HREF = "tel:+14109567617";
export const EMAIL = "info@brookmanplumbing.com"; // needs client review
export const EMAIL_HREF = "mailto:info@brookmanplumbing.com";
export const ADDRESS = "Edgewater, MD 21037";
export const BUSINESS_NAME = "Brookman Plumbing";
export const OWNER_NAME = "Robbie Brookman";

export const SERVICE_AREAS = [
  { name: "Annapolis", slug: "annapolis" },
  { name: "Arnold", slug: "arnold" },
  { name: "Brooklyn Park", slug: "brooklyn-park" },
  { name: "Columbia", slug: "columbia" },
  { name: "Crofton", slug: "crofton" },
  { name: "Davidsonville", slug: "davidsonville" },
  { name: "Edgewater", slug: "edgewater" },
  { name: "Ellicott City", slug: "ellicott-city" },
  { name: "Gambrills", slug: "gambrills" },
  { name: "Glen Burnie", slug: "glen-burnie" },
  { name: "Kent Island", slug: "kent-island" },
  { name: "Millersville", slug: "millersville" },
  { name: "Odenton", slug: "odenton" },
  { name: "Pasadena", slug: "pasadena" },
  { name: "Severn", slug: "severn" },
  { name: "Severna Park", slug: "severna-park" },
  { name: "Upper Marlboro", slug: "upper-marlboro" },
  { name: "Bowie", slug: "bowie" },
];

export const SERVICES = [
  {
    name: "Residential Plumbing",
    slug: "residential-plumbing",
    description: "Full-service plumbing for homes — repairs, installations, and replacements.",
    icon: "🏠",
  },
  {
    name: "Commercial Plumbing",
    slug: "commercial-plumbing",
    description: "Business and light commercial plumbing across Anne Arundel County.",
    icon: "🏢",
  },
  {
    name: "Drain Cleaning",
    slug: "drain-cleaning",
    description: "Clearing slow or blocked drains fast — kitchen, bath, and main lines.",
    icon: "🔧",
  },
  {
    name: "Sewer & Water Lines",
    slug: "sewer-water-lines",
    description: "Sewer line inspection, repair, and replacement. Main water line service.",
    icon: "🔩",
  },
  {
    name: "Water Heaters & Boilers",
    slug: "water-heaters-boilers",
    description: "Tank and tankless water heater installation, repair, and replacement.",
    icon: "🌡️",
  },
  {
    name: "Gas Lines",
    slug: "gas-lines",
    description: "Licensed gas line installation and repair. Safety is non-negotiable.",
    icon: "⚡",
  },
];

export const REVIEWS = [
  {
    id: 1,
    name: "Mike T.",
    source: "Google",
    rating: 5,
    text: "Robbie showed up within hours of my call and fixed a burst pipe that two other plumbers said would take days. He was professional, clean, and priced fairly. This is the only plumber I'll ever call.",
    date: "January 2026",
    service: "Emergency",
  },
  {
    id: 2,
    name: "Sarah K.",
    source: "Google",
    rating: 5,
    text: "As a contractor, I've worked with a lot of plumbers. Robbie is the best I've encountered in 20 years. He solved a problem three others couldn't diagnose, and he did it without upselling me on anything I didn't need.",
    date: "December 2025",
    service: "Residential",
  },
  {
    id: 3,
    name: "David M.",
    source: "Angi",
    rating: 5,
    text: "Replaced our water heater the same day we called. Showed up on time, explained everything clearly, and left the area cleaner than he found it. Highly recommend to anyone in Anne Arundel County.",
    date: "November 2025",
    service: "Water Heaters",
  },
  {
    id: 4,
    name: "Jennifer L.",
    source: "Google",
    rating: 5,
    text: "Robbie fixed a sewer line issue that had been misdiagnosed twice. He was honest, direct, and didn't try to sell me anything extra. The fact that he personally does every job makes a huge difference.",
    date: "October 2025",
    service: "Sewer & Water Lines",
  },
  {
    id: 5,
    name: "Tom R.",
    source: "Angi",
    rating: 5,
    text: "I've been in the home inspection business for 15 years. When I need a plumber for my own home, I call Robbie. That says everything.",
    date: "September 2025",
    service: "Residential",
  },
  {
    id: 6,
    name: "Carol B.",
    source: "Google",
    rating: 5,
    text: "Brookman Plumbing unclogged a drain that had been a problem for years. Fast, clean, and reasonably priced. I appreciate that Robbie answers the phone himself.",
    date: "August 2025",
    service: "Drain Cleaning",
  },
];

export const FAQS = [
  {
    category: "About Brookman",
    questions: [
      {
        q: "Who is Robbie Brookman?",
        a: "Robbie Brookman is the owner and sole master plumber at Brookman Plumbing. He has over 30 years of plumbing experience in Anne Arundel County, Maryland. When you call Brookman Plumbing, Robbie is the person who answers — and Robbie is the person who shows up to do your job.",
      },
      {
        q: "Why does Brookman Plumbing stay small?",
        a: "Early in his career, Robbie worked for a company that grew from 6 to over 100 trucks. He watched what that growth did to quality and customer relationships. He made a deliberate choice to stay a one-man operation so that every customer gets a master plumber, not an apprentice — and every job gets his personal attention.",
      },
      {
        q: "Is Robbie licensed and insured?",
        a: "Yes. Robbie holds a Maryland Master Plumber license and is fully insured. License information is available on request. Never hire a plumber who cannot provide proof of licensing and insurance in Maryland.",
      },
    ],
  },
  {
    category: "Pricing & Estimates",
    questions: [
      {
        q: "How much does a service call cost?",
        a: "Pricing depends on the job. Robbie provides a free estimate before any work begins — there are no surprise charges. For common jobs like drain cleaning or faucet replacement, he can give a ballpark over the phone. For larger jobs like sewer line work or water heater installation, an on-site assessment is needed first.",
      },
      {
        q: "Do you offer free estimates?",
        a: "Yes. Call (410) 956-7617 or submit the contact form and Robbie will get back to you the same day with a free estimate.",
      },
      {
        q: "Do you charge extra for emergency calls?",
        a: "Emergency calls are handled on a case-by-case basis. Call Robbie directly at (410) 956-7617 to discuss your situation — he will be upfront about any emergency service pricing before committing to come out.",
      },
    ],
  },
  {
    category: "Services",
    questions: [
      {
        q: "What plumbing services do you offer?",
        a: "Brookman Plumbing handles residential and commercial plumbing, drain cleaning, sewer and water line repair and replacement, water heater and boiler installation and service, and gas line work. If it involves water or gas in a home or business, Robbie can help.",
      },
      {
        q: "Do you work on commercial properties?",
        a: "Yes. Brookman Plumbing serves small to mid-size commercial properties across Anne Arundel County. Call to discuss your specific needs.",
      },
      {
        q: "Do you handle gas line work?",
        a: "Yes. Robbie is licensed to perform gas line installation and repair in Maryland. Gas work requires a licensed plumber — do not attempt gas line repairs without one.",
      },
    ],
  },
  {
    category: "What to Expect",
    questions: [
      {
        q: "How quickly can Robbie get to me?",
        a: "For non-emergency calls, Robbie typically schedules within 1–2 business days. For emergencies, he takes same-day calls across Anne Arundel County when availability allows. Call (410) 956-7617 and explain your situation.",
      },
      {
        q: "Will you leave my home clean?",
        a: "Yes. Robbie takes cleanup seriously. He will not leave a job site in worse condition than he found it — materials are removed, surfaces are wiped down, and any access panels are replaced.",
      },
      {
        q: "What should I do while waiting for a plumber?",
        a: "For a burst pipe or major leak, locate your main water shutoff valve and turn it off. For a sewage backup, stop using all drains and toilets. For a gas leak, leave the building immediately and call 911 — then call Robbie after you are safe.",
      },
    ],
  },
];
