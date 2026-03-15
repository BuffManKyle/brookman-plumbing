import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface HeroProps {
  variant: "homepage" | "emergency" | "service" | "standard";
  sectionLabel?: string;
  headline: string;
  subtext?: string;
  primaryCta?: {
    label: string;
    href: string;
    isPhone?: boolean;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  imageSrc?: string;
  imageAlt?: string;
  accentBar?: boolean;
}

export function Hero({
  variant,
  sectionLabel,
  headline,
  subtext,
  primaryCta,
  secondaryCta,
  imageSrc,
  imageAlt = "",
  accentBar = false,
}: HeroProps) {
  const isStandard = variant === "standard";
  const isEmergency = variant === "emergency";
  const isHomepage = variant === "homepage";

  return (
    <section
      className={cn(
        "relative flex items-center",
        isHomepage || variant === "service" ? "min-h-[85vh] md:min-h-[85vh]" : "min-h-[40vh] md:min-h-[55vh]",
        "min-h-[70vh]"
      )}
      aria-label={`${headline} hero section`}
    >
      {/* Emergency accent bar at top */}
      {isEmergency && accentBar && (
        <div className="absolute top-0 left-0 right-0 h-2 bg-emergency-red z-10" aria-hidden="true" />
      )}

      {/* Background */}
      {isStandard ? (
        <div className="absolute inset-0 bg-navy" />
      ) : (
        <>
          {imageSrc && (
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              className="object-cover"
              priority={true}
              sizes="100vw"
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background: isEmergency
                ? "rgba(19,34,70,0.70)"
                : "rgba(19,34,70,0.60)",
            }}
            aria-hidden="true"
          />
        </>
      )}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32">
        <div className="max-w-3xl">
          {sectionLabel && (
            <p
              className={cn(
                "section-label mb-4",
                isEmergency ? "text-emergency-red" : "text-gold"
              )}
            >
              {sectionLabel}
            </p>
          )}

          <h1
            className={cn(
              "font-display font-black text-white mb-4",
              isHomepage
                ? "text-display-mobile md:text-display"
                : "text-h1-mobile md:text-h1"
            )}
          >
            {headline}
          </h1>

          {subtext && (
            <p className="text-body-lg text-white/90 font-sans mb-8 max-w-2xl">
              {subtext}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            {primaryCta && (
              <a
                href={primaryCta.isPhone ? PHONE_HREF : primaryCta.href}
                className={cn(
                  "inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded font-sans font-semibold text-base transition-colors duration-150",
                  isEmergency
                    ? "bg-emergency-red text-white hover:bg-red-800"
                    : "bg-gold text-navy hover:bg-gold-light"
                )}
              >
                {primaryCta.isPhone && <Phone size={16} aria-hidden="true" />}
                {primaryCta.label}
              </a>
            )}

            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center justify-center px-6 py-3.5 text-white border-b border-white/60 hover:border-white font-sans font-medium text-base transition-colors duration-150"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
