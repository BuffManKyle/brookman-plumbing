interface Step {
  number: string;
  label: string;
  description: string;
}

const defaultSteps: Step[] = [
  {
    number: "1",
    label: "Call or Request Online",
    description:
      "Reach Robbie directly by phone at (410) 956-7617 or submit the contact form. You'll hear back the same day.",
  },
  {
    number: "2",
    label: "Free Quote, No Surprises",
    description:
      "Robbie assesses the job and gives you a clear price before any work begins. No hidden fees, no upsells.",
  },
  {
    number: "3",
    label: "Work Done Right",
    description:
      "Robbie does every job himself, leaves the site clean, and doesn't leave until you're satisfied.",
  },
];

const emergencySteps: Step[] = [
  {
    number: "1",
    label: "Call Robbie Directly",
    description:
      "Call (410) 956-7617 now. Robbie answers the phone himself and will assess your situation immediately.",
  },
  {
    number: "2",
    label: "Robbie Arrives Same Day",
    description:
      "For emergencies across Anne Arundel County, Robbie takes same-day calls when available.",
  },
  {
    number: "3",
    label: "Problem Solved, Site Cleaned Up",
    description:
      "The issue is fixed correctly, the area is cleaned up, and you have a clear explanation of what was done.",
  },
];

interface ProcessStepsProps {
  variant?: "standard" | "emergency";
  bgColor?: "white" | "off-white";
  heading?: string;
  sectionLabel?: string;
}

export function ProcessSteps({
  variant = "standard",
  bgColor = "white",
  heading = "What Happens When You Call",
  sectionLabel = "HOW IT WORKS",
}: ProcessStepsProps) {
  const steps = variant === "emergency" ? emergencySteps : defaultSteps;

  return (
    <section
      className={`${bgColor === "off-white" ? "bg-off-white" : "bg-white"} section-padding`}
      aria-labelledby="process-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="section-label text-gold mb-3">{sectionLabel}</p>
          <h2
            id="process-heading"
            className="font-display font-bold text-h2-mobile md:text-h2 text-navy"
          >
            {heading}
          </h2>
        </div>

        {/* Desktop: horizontal with connector line */}
        {/* Mobile: vertical with gold line */}
        <div className="relative">
          {/* Horizontal connector — desktop only */}
          <div
            className="hidden lg:block absolute top-10 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px bg-gold"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-3 gap-0 lg:gap-8 relative">
            {steps.map((step, index) => (
              <li key={step.number} className="flex lg:flex-col items-start lg:items-center gap-6 lg:gap-4 lg:text-center relative">
                {/* Vertical connector line — mobile only */}
                {index < steps.length - 1 && (
                  <div
                    className="lg:hidden absolute left-8 top-16 bottom-0 w-px bg-gold"
                    style={{ height: "calc(100% - 4rem)" }}
                    aria-hidden="true"
                  />
                )}

                {/* Step number */}
                <div
                  className="flex-shrink-0 w-16 h-16 rounded-full bg-navy flex items-center justify-center z-10"
                  aria-hidden="true"
                >
                  <span className="font-display font-black text-2xl text-gold">
                    {step.number}
                  </span>
                </div>

                <div className="pb-10 lg:pb-0">
                  <h3 className="font-sans font-semibold text-h4 text-navy mb-2">
                    {step.label}
                  </h3>
                  <p className="font-sans text-body text-charcoal leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
