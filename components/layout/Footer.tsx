import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, ADDRESS, SERVICE_AREAS, SERVICES } from "@/lib/utils";

export function Footer() {
  const topCities = SERVICE_AREAS.slice(0, 10);

  return (
    <footer role="contentinfo" className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {/* Column 1: Logo + contact */}
          <div>
            <div className="mb-4">
              <span className="text-white font-display font-bold text-2xl leading-tight block">
                Brookman
              </span>
              <span className="text-gold text-sm font-sans font-semibold tracking-widest uppercase">
                Plumbing
              </span>
            </div>
            <p className="text-white/80 font-sans text-sm mb-6 leading-relaxed">
              Owner-operated master plumbing since 1994. Serving Anne Arundel County and surrounding areas.
              {/* needs client review: add license number once confirmed */}
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-2 text-white hover:text-gold transition-colors font-sans text-sm font-medium"
                >
                  <Phone size={15} className="text-gold flex-shrink-0" aria-hidden="true" />
                  {PHONE}
                </a>
              </li>
              <li>
                <a
                  href={EMAIL_HREF}
                  className="flex items-center gap-2 text-white hover:text-gold transition-colors font-sans text-sm font-medium"
                >
                  <Mail size={15} className="text-gold flex-shrink-0" aria-hidden="true" />
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2 text-white/70 font-sans text-sm">
                <MapPin size={15} className="text-gold flex-shrink-0" aria-hidden="true" />
                {ADDRESS}
              </li>
            </ul>
          </div>

          {/* Column 2: Quick links */}
          <div>
            <h3 className="text-white font-sans font-semibold text-sm uppercase tracking-widest mb-4">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                <li><Link href="/" className="text-white/80 hover:text-gold transition-colors font-sans text-sm">Home</Link></li>
                <li><Link href="/our-story" className="text-white/80 hover:text-gold transition-colors font-sans text-sm">Our Story</Link></li>
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/${s.slug}`} className="text-white/80 hover:text-gold transition-colors font-sans text-sm">
                      {s.name}
                    </Link>
                  </li>
                ))}
                <li><Link href="/emergency-plumbing" className="text-emergency-red hover:text-red-300 transition-colors font-sans text-sm font-semibold">Emergency Plumbing</Link></li>
                <li><Link href="/specials" className="text-white/80 hover:text-gold transition-colors font-sans text-sm">Specials</Link></li>
                <li><Link href="/contact" className="text-white/80 hover:text-gold transition-colors font-sans text-sm">Contact</Link></li>
              </ul>
            </nav>
          </div>

          {/* Column 3: Service Areas */}
          <div>
            <h3 className="text-white font-sans font-semibold text-sm uppercase tracking-widest mb-4">
              Service Areas
            </h3>
            <ul className="space-y-1.5">
              {topCities.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/service-areas/${city.slug}`}
                    className="text-white/80 hover:text-gold transition-colors font-sans text-sm"
                  >
                    {city.name}, MD
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/service-areas" className="text-gold hover:text-gold-light transition-colors font-sans text-sm font-semibold">
                  See All Service Areas →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-white/60 font-sans text-xs">
          <p>
            © {new Date().getFullYear()} Brookman Plumbing. All rights reserved.
            {/* needs client review: add Maryland Master Plumber license number */}
          </p>
          <p>
            <Link href="/faqs" className="hover:text-gold transition-colors">FAQs</Link>
            {" · "}
            <Link href="/testimonials" className="hover:text-gold transition-colors">Reviews</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
