import { Shield, Clock, Star, Users, CheckCircle } from "lucide-react";

interface TrustBarProps {
  variant?: "standard" | "emergency";
}

const credentials = [
  {
    icon: Shield,
    label: "Master Plumber License",
    sub: "Maryland Licensed",
  },
  {
    icon: Clock,
    label: "30+ Years Experience",
    sub: "Since 1994",
  },
  {
    icon: CheckCircle,
    label: "Licensed & Insured",
    sub: "Fully covered",
  },
  {
    icon: Star,
    label: "5-Star Rated",
    sub: "Google & Angi",
  },
  {
    icon: Users,
    label: "Family Owned & Operated",
    sub: "Owner does every job",
  },
];

const emergencyCredentials = [
  { icon: Clock, label: "Same-Day Response", sub: "Emergency calls welcome" },
  { icon: Shield, label: "Master Plumber", sub: "Maryland Licensed" },
  { icon: CheckCircle, label: "Licensed & Insured", sub: "Fully covered" },
  { icon: Star, label: "5-Star Rated", sub: "Google & Angi" },
  { icon: Users, label: "Owner Does Every Job", sub: "No subcontractors" },
];

export function TrustBar({ variant = "standard" }: TrustBarProps) {
  const items = variant === "emergency" ? emergencyCredentials : credentials;

  return (
    <section
      className="bg-off-white border-y border-light-gray"
      aria-label="Trust credentials"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ul className="flex flex-wrap justify-center gap-6 lg:gap-0 lg:justify-between">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.label}
                className="flex items-center gap-3 min-w-[160px]"
              >
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-full bg-navy flex items-center justify-center"
                  aria-hidden="true"
                >
                  <Icon size={18} className="text-gold" />
                </div>
                <div>
                  <p className="font-sans font-semibold text-navy text-sm leading-tight">
                    {item.label}
                  </p>
                  <p className="font-sans text-mid-gray text-xs">{item.sub}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
