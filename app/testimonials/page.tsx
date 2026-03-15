import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { ReviewCard } from "@/components/sections/ReviewCard";
import { REVIEWS, PHONE_HREF } from "@/lib/utils";
import { TestimonialsSchema } from "@/components/sections/SchemaMarkup";

export const metadata: Metadata = {
  title: "Customer Reviews | Brookman Plumbing | Anne Arundel County",
  description:
    "Read what Anne Arundel County homeowners say about Robbie Brookman — master plumber and owner of Brookman Plumbing. 5-star rated on Google and Angi.",
};

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-5 h-5 fill-gold-light" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsPage() {
  return (
    <>
      <TestimonialsSchema />
      <Hero
        variant="standard"
        headline="What Robbie's Customers Say"
        subtext="Hundreds of homeowners and businesses across Anne Arundel County have trusted Robbie Brookman with their plumbing."
      />

      {/* Star badges */}
      <section className="bg-off-white border-b border-light-gray py-8" aria-label="Aggregate ratings">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8">
            {["Google", "Angi"].map((source) => (
              <div key={source} className="flex items-center gap-3">
                <StarRating count={5} />
                <div>
                  <p className="font-sans font-bold text-navy text-sm">{source}</p>
                  <p className="font-sans text-mid-gray text-xs">5 out of 5 stars</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full review grid */}
      <section className="bg-white section-padding" aria-labelledby="all-reviews-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="all-reviews-heading" className="sr-only">All customer reviews</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {REVIEWS.map((review) => (
              <li key={review.id}>
                <ReviewCard reviewId={review.id} variant="standard" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy section-padding text-center" aria-label="Call to action">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-display font-bold text-h2-mobile md:text-h2 text-white mb-4">
            Ready to experience it yourself?
          </h2>
          <p className="font-sans text-white/80 text-body mb-8">
            Call Robbie for a free estimate. Same-day response available.
          </p>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 bg-gold text-navy hover:bg-gold-light transition-colors px-8 py-4 rounded font-sans font-bold text-lg"
          >
            Call (410) 956-7617
          </a>
        </div>
      </section>
    </>
  );
}
