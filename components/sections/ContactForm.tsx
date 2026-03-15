"use client";

import { useState } from "react";
import { Phone, CheckCircle } from "lucide-react";
import { PHONE, PHONE_HREF, EMAIL } from "@/lib/utils";

type FormVariant = "full" | "condensed";

interface ContactFormProps {
  variant?: FormVariant;
  heading?: string;
  bgColor?: "white" | "navy";
}

const SERVICE_OPTIONS = [
  "Residential Plumbing",
  "Commercial Plumbing",
  "Drain Cleaning",
  "Sewer & Water Lines",
  "Water Heater / Boiler",
  "Gas Lines",
  "Emergency",
  "Other",
];

const TIME_OPTIONS = ["Morning (8am–12pm)", "Afternoon (12pm–5pm)", "Evening (5pm–8pm)", "ASAP"];

export function ContactForm({
  variant = "full",
  heading,
  bgColor = "white",
}: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const isFull = variant === "full";
  const isNavy = bgColor === "navy";

  const labelClass = `block font-sans font-semibold text-sm mb-1 ${
    isNavy ? "text-white" : "text-navy"
  }`;
  const inputClass = `w-full border border-light-gray rounded px-3 py-2.5 font-sans text-sm text-charcoal bg-white placeholder:text-mid-gray focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent`;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    // Simulate form submission — replace with actual endpoint or Netlify Forms
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className={`flex flex-col items-center justify-center py-16 px-6 text-center rounded ${
          isNavy ? "" : "bg-off-white"
        }`}
        role="alert"
        aria-live="polite"
      >
        <CheckCircle size={48} className="text-gold mb-4" aria-hidden="true" />
        <h3
          className={`font-display font-bold text-h3 mb-2 ${
            isNavy ? "text-white" : "text-navy"
          }`}
        >
          Request Received
        </h3>
        <p
          className={`font-sans text-body ${isNavy ? "text-white/80" : "text-charcoal"}`}
        >
          Robbie will call you back the same day. For urgent issues, call{" "}
          <a href={PHONE_HREF} className="font-semibold text-gold">
            {PHONE}
          </a>{" "}
          directly.
        </p>
      </div>
    );
  }

  return (
    <div>
      {heading && (
        <h2
          className={`font-display font-bold text-h2-mobile md:text-h2 mb-6 ${
            isNavy ? "text-white" : "text-navy"
          }`}
        >
          {heading}
        </h2>
      )}

      {/* Netlify Forms compatible: add data-netlify="true" for Netlify deployment */}
      <form
        onSubmit={handleSubmit}
        name="contact"
        data-netlify="true"
        netlify-honeypot="bot-field"
        className="space-y-4"
        aria-label="Contact form"
        noValidate
      >
        {/* Netlify hidden fields */}
        <input type="hidden" name="form-name" value="contact" />
        <p className="hidden">
          <label htmlFor="bot-field">
            Don&apos;t fill this out if you&apos;re human:
            <input name="bot-field" id="bot-field" tabIndex={-1} />
          </label>
        </p>

        {/* Name */}
        <div>
          <label htmlFor="name" className={labelClass}>
            Your Name <span className="text-emergency-red" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Smith"
            className={inputClass}
          />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number <span className="text-emergency-red" aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(410) 555-0100"
            className={inputClass}
          />
        </div>

        {/* Email — full form only */}
        {isFull && (
          <div>
            <label htmlFor="email" className={labelClass}>
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="jane@example.com"
              className={inputClass}
            />
          </div>
        )}

        {/* Service Type */}
        <div>
          <label htmlFor="service-type" className={labelClass}>
            Service Type <span className="text-emergency-red" aria-hidden="true">*</span>
          </label>
          <select
            id="service-type"
            name="service-type"
            required
            className={inputClass}
            defaultValue=""
          >
            <option value="" disabled>
              Select a service…
            </option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Description — full form only */}
        {isFull && (
          <div>
            <label htmlFor="description" className={labelClass}>
              Brief Description of Issue
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              placeholder="Describe what's happening — e.g., slow drain in kitchen, no hot water, leak under sink…"
              className={`${inputClass} resize-y`}
            />
          </div>
        )}

        {/* Preferred Contact Time — full form only */}
        {isFull && (
          <div>
            <label htmlFor="contact-time" className={labelClass}>
              Preferred Contact Time
            </label>
            <select
              id="contact-time"
              name="contact-time"
              className={inputClass}
              defaultValue=""
            >
              <option value="" disabled>
                Select a time…
              </option>
              {TIME_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-gold text-navy hover:bg-gold-light disabled:opacity-60 transition-colors px-6 py-3.5 rounded font-sans font-semibold text-base"
        >
          {submitting ? "Sending…" : "Request a Free Quote"}
        </button>
      </form>

      {/* Direct contact below form */}
      <p className={`mt-4 text-center font-sans text-sm ${isNavy ? "text-white/70" : "text-mid-gray"}`}>
        Or call directly:{" "}
        <a href={PHONE_HREF} className="font-semibold text-gold">
          {PHONE}
        </a>
        {" | "}
        <a href={`mailto:${EMAIL}`} className={`hover:text-gold transition-colors ${isNavy ? "text-white/70" : "text-mid-gray"}`}>
          {EMAIL}
        </a>
      </p>
    </div>
  );
}
