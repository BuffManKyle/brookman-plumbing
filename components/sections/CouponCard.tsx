import { Phone } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/lib/utils";

interface CouponCardProps {
  discount: string;
  serviceName: string;
  terms: string;
  variant?: "standard" | "featured";
}

export function CouponCard({
  discount,
  serviceName,
  terms,
  variant = "standard",
}: CouponCardProps) {
  const isFeatured = variant === "featured";

  return (
    <article
      className={`
        bg-white rounded-sm p-6 flex flex-col
        ${isFeatured
          ? "border-2 border-dashed border-gold shadow-md scale-[1.02]"
          : "border-2 border-dashed border-navy hover:border-gold transition-colors duration-150"
        }
      `}
      aria-label={`${discount} off coupon for ${serviceName}`}
    >
      {isFeatured && (
        <div className="mb-3">
          <span className="bg-gold text-navy text-xs font-sans font-bold uppercase tracking-widest px-2 py-1 rounded">
            Best Value
          </span>
        </div>
      )}

      {/* Discount amount */}
      <div className="mb-2">
        <span
          className="font-display font-black text-navy"
          style={{ fontSize: "3rem", lineHeight: 1 }}
          aria-label={discount}
        >
          {discount}
        </span>
      </div>

      <h3 className="font-sans font-semibold text-navy text-lg mb-1">
        {serviceName}
      </h3>

      <p className="font-sans text-body-sm text-mid-gray mb-6 flex-1">{terms}</p>

      <a
        href={PHONE_HREF}
        className="flex items-center justify-center gap-2 bg-navy text-white hover:bg-navy-dark transition-colors px-4 py-3 rounded font-sans font-semibold text-sm"
      >
        <Phone size={14} aria-hidden="true" />
        Claim This Offer — Call {PHONE}
      </a>
    </article>
  );
}

export function CouponGrid() {
  const coupons = [
    {
      discount: "$20 Off",
      serviceName: "Any Service Call",
      terms: "Valid for any residential or commercial service call. Cannot be combined with other offers. Mention offer when calling.",
      variant: "standard" as const,
    },
    {
      discount: "$50 Off",
      serviceName: "Water Heater Installation",
      terms: "Valid on new water heater installation — tank or tankless. Labor and standard parts included. Cannot be combined with other offers.",
      variant: "featured" as const,
    },
    {
      discount: "$100 Off",
      serviceName: "Sewer Work",
      terms: "Valid on sewer line repair or replacement over $500. Cannot be combined with other offers. Mention offer when calling.",
      variant: "standard" as const,
    },
  ];

  return (
    <section className="bg-white section-padding" aria-labelledby="coupons-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="section-label text-gold mb-3">LIMITED TIME OFFERS</p>
          <h2
            id="coupons-heading"
            className="font-display font-bold text-h2-mobile md:text-h2 text-navy mb-3"
          >
            Save on Your Next Service Call
          </h2>
          <p className="font-sans text-body text-charcoal max-w-xl mx-auto">
            Three ways to save with Brookman Plumbing. Just mention the offer when you call.
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {coupons.map((coupon) => (
            <li key={coupon.serviceName}>
              <CouponCard {...coupon} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
