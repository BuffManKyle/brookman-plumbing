import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/sections/Hero";
import { MeetRobbie } from "@/components/sections/MeetRobbie";
import { ReviewGrid } from "@/components/sections/ReviewCard";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "About Robbie Brookman | Owner & Master Plumber | Anne Arundel County",
  description:
    "Robbie Brookman chose quality over scale. 30+ years as Anne Arundel County's owner-operated master plumber. Read his story.",
};

const stats = [
  { value: "30+", label: "Years in Business" },
  { value: "1994", label: "Founded" },
  { value: "20+", label: "Cities Served" },
  { value: "1", label: "Master Plumber — Robbie" },
];

export default function OurStoryPage() {
  return (
    <>
      {/* Hero */}
      <Hero
        variant="standard"
        headline="The Plumber Who Stayed Small on Purpose"
        subtext="When every other company was growing their fleet, Robbie Brookman was sharpening his craft."
      />

      {/* Full narrative */}
      <section className="bg-white section-padding" aria-labelledby="story-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Photo */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-sm aspect-[3/4]">
                <Image
                  src="https://picsum.photos/1200/800?grayscale"
                  alt="Robbie Brookman, owner and master plumber at Brookman Plumbing, at a job site in Anne Arundel County"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div
                className="absolute -bottom-4 -right-4 w-32 h-32 bg-navy rounded-sm flex flex-col items-center justify-center text-center hidden lg:flex"
                aria-hidden="true"
              >
                <span className="font-display font-black text-gold text-3xl leading-none">30+</span>
                <span className="font-sans text-white text-xs mt-1 uppercase tracking-wide">Years</span>
              </div>
            </div>

            {/* Text */}
            <div id="story-heading">
              <p className="section-label text-gold mb-3">ROBBIE&apos;S STORY</p>
              <h2 className="font-display font-bold text-h2-mobile md:text-h2 text-navy mb-6">
                A Deliberate Choice to Stay Small
              </h2>
              <div className="space-y-4 font-sans text-body text-charcoal leading-relaxed">
                <p>
                  Early in his career, Robbie Brookman worked for one of the larger plumbing operations in
                  Maryland. He watched the company grow from 6 trucks to over 100. And he watched what that
                  growth did — not just to the company, but to the customers.
                </p>
                <p>
                  The bigger they got, the more the work went to newer guys. The more the dispatch system
                  decided who showed up at your door. The more the estimate process became a sales script
                  rather than an honest conversation. Robbie didn&apos;t want to build that kind of business.
                </p>
                <p>
                  In 1994, he went out on his own. Not because he wanted to build a plumbing empire, but
                  because he wanted to do plumbing the right way — where the person who shows up to your
                  home is the same person who answers the phone, the same person who pulls the permit, and
                  the same person who stands behind the work.
                </p>
                <p>
                  That&apos;s still true today. When you call Brookman Plumbing, Robbie answers. When you need
                  a plumber, Robbie shows up. When the job is done, Robbie leaves the site clean and gives
                  you a straight answer about what was found and what was fixed. No dispatchers. No
                  subcontractors. No surprises.
                </p>
                <p>
                  Thirty-plus years later, Robbie has served thousands of homeowners and businesses across
                  Anne Arundel County. He has more work than he needs because he doesn&apos;t need to grow.
                  He just needs to do the job right.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats grid */}
      <section className="bg-navy section-padding" aria-label="Brookman Plumbing credentials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <li key={stat.label}>
                <p className="font-display font-black text-gold text-5xl mb-2">{stat.value}</p>
                <p className="font-sans text-white/80 text-sm uppercase tracking-widest">{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured reviews */}
      <ReviewGrid
        reviewIds={[2, 5]}
        variant="featured"
        sectionLabel="PEER TESTIMONIALS"
        heading="What Other Professionals Say About Robbie"
        bgColor="off-white"
        columns={2}
      />

      {/* Process Steps */}
      <ProcessSteps bgColor="white" />

      {/* Contact Form */}
      <section className="bg-off-white section-padding" aria-labelledby="contact-heading">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm variant="full" heading="Ready to Work With Robbie?" />
        </div>
      </section>
    </>
  );
}
