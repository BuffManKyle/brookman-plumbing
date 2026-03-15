import { Phone, AlertTriangle } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/lib/utils";

export function EmergencyBanner() {
  return (
    <section
      className="bg-emergency-red"
      aria-label="Emergency plumbing contact"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <AlertTriangle
              size={28}
              className="text-white flex-shrink-0"
              aria-hidden="true"
            />
            <p className="font-sans font-semibold text-white text-lg text-center sm:text-left">
              Plumbing Emergency? Robbie takes same-day calls.
            </p>
          </div>

          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 bg-white text-emergency-red hover:bg-red-50 transition-colors px-6 py-3 rounded font-sans font-bold text-base w-full sm:w-auto justify-center flex-shrink-0"
          >
            <Phone size={16} aria-hidden="true" />
            Call {PHONE} Now
          </a>
        </div>
      </div>
    </section>
  );
}
