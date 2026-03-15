import Link from "next/link";
import { Phone } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-off-white">
      <div className="max-w-lg mx-auto px-6 text-center py-24">
        <p className="font-display font-black text-navy/20 text-8xl mb-4" aria-hidden="true">
          404
        </p>
        <h1 className="font-display font-bold text-h2-mobile md:text-h2 text-navy mb-4">
          Page Not Found
        </h1>
        <p className="font-sans text-body text-charcoal mb-8">
          The page you&apos;re looking for doesn&apos;t exist. If you have a plumbing emergency,
          call Robbie directly.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={PHONE_HREF}
            className="flex items-center justify-center gap-2 bg-gold text-navy hover:bg-gold-light transition-colors px-6 py-3 rounded font-sans font-semibold"
          >
            <Phone size={15} aria-hidden="true" />
            Call {PHONE}
          </a>
          <Link
            href="/"
            className="flex items-center justify-center px-6 py-3 border-2 border-navy text-navy hover:bg-navy hover:text-white transition-colors rounded font-sans font-semibold"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
