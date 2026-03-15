import Image from "next/image";
import Link from "next/link";
import { Shield, Clock, Award } from "lucide-react";

interface MeetRobbieProps {
  variant?: "homepage" | "full";
}

export function MeetRobbie({ variant = "homepage" }: MeetRobbieProps) {
  return (
    <section className="bg-white section-padding" aria-labelledby="meet-robbie-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Photo column */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-sm aspect-[4/5] max-w-md mx-auto lg:mx-0">
              <Image
                src="https://picsum.photos/800/1000?grayscale"
                alt="Robbie Brookman, owner and master plumber, inspecting a water heater in a residential home"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Decorative border accent */}
              <div
                className="absolute inset-0 border-4 border-gold/30 pointer-events-none"
                aria-hidden="true"
              />
            </div>
            {/* Floating credential badge */}
            <div className="absolute bottom-4 right-4 lg:-right-6 bg-navy text-white px-4 py-3 rounded shadow-lg">
              <p className="font-display font-bold text-2xl text-gold leading-none">30+</p>
              <p className="font-sans text-xs text-white/80 mt-0.5 uppercase tracking-wide">
                Years Experience
              </p>
            </div>
          </div>

          {/* Content column */}
          <div>
            <p className="section-label text-gold mb-3">YOUR PLUMBER</p>
            <h2
              id="meet-robbie-heading"
              className="font-display font-bold text-h2-mobile md:text-h2 text-navy mb-5"
            >
              Robbie Does the Work. Every Time.
            </h2>

            <p className="text-body-lg text-charcoal font-sans mb-5 leading-relaxed">
              Early in his career, Robbie worked for a plumbing company that grew from 6 trucks to over 100.
              He watched what that growth did to quality and to customers. So he made a deliberate choice
              to stay small — because when you call Brookman Plumbing, you get a master plumber at your door,
              not an apprentice.
            </p>

            {variant === "full" && (
              <>
                <p className="text-body text-charcoal font-sans mb-5 leading-relaxed">
                  Robbie has been serving Anne Arundel County homeowners and businesses since 1994. Every job —
                  whether it&apos;s a dripping faucet or a full sewer line replacement — gets his personal
                  attention from start to finish. He answers the phone himself, shows up himself, and does
                  the work himself.
                </p>
                <p className="text-body text-charcoal font-sans mb-6 leading-relaxed">
                  That&apos;s not a tagline. That&apos;s how he runs his business.
                </p>
              </>
            )}

            {/* Credential badges */}
            <div className="flex flex-wrap gap-3 mb-7">
              {[
                { icon: Shield, label: "Master Plumber" },
                { icon: Award, label: "Maryland Licensed" },
                { icon: Clock, label: "30+ Years" },
              ].map((cred) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={cred.label}
                    className="flex items-center gap-2 bg-off-white border border-light-gray px-3 py-1.5 rounded"
                  >
                    <Icon size={14} className="text-navy flex-shrink-0" aria-hidden="true" />
                    <span className="font-sans font-semibold text-navy text-sm">{cred.label}</span>
                  </div>
                );
              })}
            </div>

            <Link
              href="/our-story"
              className="inline-flex items-center text-navy font-sans font-semibold text-sm hover:text-gold transition-colors border-b-2 border-navy hover:border-gold pb-0.5"
            >
              Read Robbie&apos;s Story →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
