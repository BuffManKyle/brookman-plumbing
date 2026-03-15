import { REVIEWS } from "@/lib/utils";

interface ReviewCardProps {
  reviewId: number;
  variant?: "featured" | "standard";
}

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div
      className="flex gap-0.5"
      role="img"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 fill-gold-light"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function ReviewCard({ reviewId, variant = "standard" }: ReviewCardProps) {
  const review = REVIEWS.find((r) => r.id === reviewId);
  if (!review) return null;

  const isFeatured = variant === "featured";

  return (
    <article
      className={`
        bg-white rounded-sm border-l-4 border-gold
        ${isFeatured ? "p-7 shadow-md" : "p-5 border border-light-gray border-l-gold"}
      `}
      aria-label={`Review from ${review.name}`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <StarRating count={review.rating} />
        <span className="font-sans text-xs text-mid-gray bg-off-white border border-light-gray px-2 py-0.5 rounded flex-shrink-0">
          {review.source}
        </span>
      </div>

      <blockquote className="mb-4">
        <p
          className={`font-sans text-charcoal leading-relaxed ${
            isFeatured ? "text-body-lg" : "text-body"
          }`}
        >
          &ldquo;{review.text}&rdquo;
        </p>
      </blockquote>

      <footer className="flex items-center justify-between">
        <cite className="not-italic">
          <p className="font-sans font-semibold text-navy text-sm">{review.name}</p>
          <p className="font-sans text-mid-gray text-xs">{review.date}</p>
        </cite>
        <span className="font-sans text-xs text-mid-gray border border-light-gray px-2 py-0.5 rounded">
          {review.service}
        </span>
      </footer>
    </article>
  );
}

interface ReviewGridProps {
  reviewIds?: number[];
  variant?: "featured" | "standard";
  heading?: string;
  sectionLabel?: string;
  bgColor?: "white" | "off-white";
  showLink?: boolean;
  columns?: 1 | 2 | 3;
}

export function ReviewGrid({
  reviewIds = [1, 2, 3],
  variant = "standard",
  heading = "Trusted by Homeowners Across Anne Arundel County",
  sectionLabel = "WHAT CUSTOMERS SAY",
  bgColor = "off-white",
  showLink = false,
  columns = 2,
}: ReviewGridProps) {
  const colClass =
    columns === 1
      ? "grid-cols-1"
      : columns === 3
        ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        : "grid-cols-1 md:grid-cols-2";

  return (
    <section
      className={`${bgColor === "off-white" ? "bg-off-white" : "bg-white"} section-padding`}
      aria-labelledby="reviews-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="section-label text-gold mb-3">{sectionLabel}</p>
          <h2
            id="reviews-heading"
            className="font-display font-bold text-h2-mobile md:text-h2 text-navy mb-4"
          >
            {heading}
          </h2>
          {/* Star badges */}
          <div className="flex items-center justify-center gap-6 mt-2">
            {["Google", "Angi"].map((source) => (
              <div key={source} className="flex items-center gap-2">
                <StarRating count={5} />
                <span className="font-sans font-semibold text-sm text-charcoal">{source}</span>
              </div>
            ))}
          </div>
        </div>

        <ul className={`grid ${colClass} gap-5`}>
          {reviewIds.map((id) => (
            <li key={id}>
              <ReviewCard reviewId={id} variant={variant} />
            </li>
          ))}
        </ul>

        {showLink && (
          <div className="text-center mt-8">
            <a
              href="/testimonials"
              className="inline-flex items-center font-sans font-semibold text-navy hover:text-gold transition-colors border-b-2 border-navy hover:border-gold pb-0.5"
            >
              Read All Reviews →
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
