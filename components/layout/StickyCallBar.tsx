"use client";

import { useState, useEffect } from "react";
import { Phone } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/lib/utils";

interface StickyCallBarProps {
  variant?: "standard" | "emergency";
}

export function StickyCallBar({ variant = "standard" }: StickyCallBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Slide up after 800ms delay per spec
    const timer = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const isEmergency = variant === "emergency";

  return (
    <div
      className={`
        lg:hidden fixed bottom-0 left-0 right-0 z-50
        transition-transform duration-300 ease-out
        ${visible ? "translate-y-0" : "translate-y-full"}
        ${isEmergency ? "bg-emergency-red" : "bg-navy"}
      `}
      role="complementary"
      aria-label="Call Brookman Plumbing"
    >
      <a
        href={PHONE_HREF}
        aria-label={`Call Brookman Plumbing at ${PHONE}`}
        className={`
          flex items-center justify-center gap-3
          w-full py-4 px-6
          text-white font-sans font-semibold text-base
          transition-opacity hover:opacity-90
          safe-area-pb
        `}
        style={{ paddingBottom: "calc(1rem + env(safe-area-inset-bottom))" }}
      >
        <Phone
          size={20}
          className={isEmergency ? "text-white" : "text-gold"}
          aria-hidden="true"
        />
        <span>
          {isEmergency ? "Emergency — Call Now: " : "Call Robbie: "}
          <strong>{PHONE}</strong>
        </span>
      </a>
    </div>
  );
}
