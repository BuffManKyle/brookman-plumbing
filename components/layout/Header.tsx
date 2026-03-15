"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { PHONE, PHONE_HREF } from "@/lib/utils";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const aboutLinks = [
  { name: "Our Story", href: "/our-story" },
  { name: "FAQs", href: "/faqs" },
  { name: "Testimonials", href: "/testimonials" },
];

const serviceLinks = [
  { name: "Residential Plumbing", href: "/residential-plumbing" },
  { name: "Commercial Plumbing", href: "/commercial-plumbing" },
  { name: "Drain Cleaning", href: "/drain-cleaning" },
  { name: "Sewer & Water Lines", href: "/sewer-water-lines" },
  { name: "Water Heaters & Boilers", href: "/water-heaters-boilers" },
  { name: "Gas Lines", href: "/gas-lines" },
];

const HERO_PAGES = ["/"];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  const isHeroPage = HERO_PAGES.includes(pathname);
  const transparent = isHeroPage && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setAboutOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) {
        setAboutOpen(false);
      }
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header
      role="banner"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
        transparent
          ? "bg-transparent"
          : "bg-navy shadow-md"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <span className="text-white font-display font-bold text-xl leading-tight">
              Brookman<br />
              <span className="text-gold text-base font-sans font-semibold tracking-widest uppercase">Plumbing</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            role="navigation"
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {/* About Dropdown */}
            <div className="relative" ref={aboutRef}>
              <button
                onClick={() => { setAboutOpen(!aboutOpen); setServicesOpen(false); }}
                aria-haspopup="true"
                aria-expanded={aboutOpen}
                className="flex items-center gap-1 px-3 py-2 text-nav text-white hover:text-gold transition-colors duration-150 font-sans font-medium"
              >
                About
                <ChevronDown
                  size={14}
                  className={cn("transition-transform duration-200", aboutOpen && "rotate-180")}
                />
              </button>
              {aboutOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded shadow-lg border border-light-gray overflow-hidden z-50">
                  {aboutLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2.5 text-sm text-charcoal hover:bg-off-white hover:text-navy font-sans font-medium transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div className="relative" ref={servicesRef}>
              <button
                onClick={() => { setServicesOpen(!servicesOpen); setAboutOpen(false); }}
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                className="flex items-center gap-1 px-3 py-2 text-nav text-white hover:text-gold transition-colors duration-150 font-sans font-medium"
              >
                Services
                <ChevronDown
                  size={14}
                  className={cn("transition-transform duration-200", servicesOpen && "rotate-180")}
                />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded shadow-lg border border-light-gray overflow-hidden z-50">
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2.5 text-sm text-charcoal hover:bg-off-white hover:text-navy font-sans font-medium transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/service-areas"
              className="px-3 py-2 text-nav text-white hover:text-gold transition-colors duration-150 font-sans font-medium"
            >
              Service Areas
            </Link>

            <Link
              href="/specials"
              className="px-3 py-2 text-nav text-white hover:text-gold transition-colors duration-150 font-sans font-medium"
            >
              Specials
            </Link>

            <Link
              href="/contact"
              className="px-3 py-2 text-nav text-white hover:text-gold transition-colors duration-150 font-sans font-medium"
            >
              Contact
            </Link>

            {/* Emergency — highlighted */}
            <Link
              href="/emergency-plumbing"
              className="px-3 py-2 text-nav font-sans font-semibold text-emergency-red hover:text-red-400 transition-colors duration-150 flex items-center gap-1.5"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-emergency-red" aria-hidden="true" />
              Emergency
            </Link>

            {/* Phone CTA */}
            <a
              href={PHONE_HREF}
              className="ml-3 flex items-center gap-2 border border-gold text-gold hover:bg-gold hover:text-navy transition-colors duration-150 px-4 py-2 rounded text-sm font-sans font-semibold"
            >
              <Phone size={14} aria-hidden="true" />
              {PHONE}
            </a>
          </nav>

          {/* Tablet: phone + hamburger */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href={PHONE_HREF}
              className="hidden sm:flex items-center gap-2 border border-gold text-gold hover:bg-gold hover:text-navy transition-colors duration-150 px-3 py-1.5 rounded text-sm font-sans font-semibold"
            >
              <Phone size={13} aria-hidden="true" />
              {PHONE}
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="p-2 text-white hover:text-gold transition-colors"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy border-t border-navy-light">
          <nav role="navigation" aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
            <p className="text-xs text-mid-gray uppercase tracking-widest font-semibold px-2 pb-1">About</p>
            {aboutLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-2 py-2 text-white hover:text-gold font-sans text-sm font-medium"
              >
                {link.name}
              </Link>
            ))}
            <p className="text-xs text-mid-gray uppercase tracking-widest font-semibold px-2 pb-1 pt-3">Services</p>
            {serviceLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-2 py-2 text-white hover:text-gold font-sans text-sm font-medium"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-3 space-y-1">
              <Link href="/service-areas" className="block px-2 py-2 text-white hover:text-gold font-sans text-sm font-medium">Service Areas</Link>
              <Link href="/specials" className="block px-2 py-2 text-white hover:text-gold font-sans text-sm font-medium">Specials</Link>
              <Link href="/contact" className="block px-2 py-2 text-white hover:text-gold font-sans text-sm font-medium">Contact</Link>
              <Link
                href="/emergency-plumbing"
                className="block px-2 py-2 text-emergency-red font-sans text-sm font-semibold flex items-center gap-2"
              >
                <span className="inline-block w-2 h-2 rounded-full bg-emergency-red" aria-hidden="true" />
                Emergency Plumbing
              </Link>
            </div>
            <div className="pt-3 pb-1">
              <a
                href={PHONE_HREF}
                className="flex items-center justify-center gap-2 bg-gold text-navy py-3 rounded font-semibold font-sans text-sm"
              >
                <Phone size={14} aria-hidden="true" />
                Call {PHONE}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
