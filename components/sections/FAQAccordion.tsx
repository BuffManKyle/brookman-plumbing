"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface FAQItem {
  q: string;
  a: string;
}

interface AccordionItemProps {
  item: FAQItem;
  index: number;
  groupId: string;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItem({ item, index, groupId, isOpen, onToggle }: AccordionItemProps) {
  const triggerId = `faq-trigger-${groupId}-${index}`;
  const panelId = `faq-panel-${groupId}-${index}`;

  return (
    <div className={cn("border-b border-light-gray last:border-b-0")}>
      <button
        id={triggerId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-4 text-left group"
      >
        <span className="font-sans font-semibold text-h4 text-navy group-hover:text-gold transition-colors duration-150">
          {item.q}
        </span>
        <ChevronDown
          size={18}
          className={cn(
            "flex-shrink-0 text-navy transition-transform duration-250",
            isOpen && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className={cn(
          "overflow-hidden transition-all duration-250",
          isOpen ? "max-h-[500px] pb-5" : "max-h-0"
        )}
      >
        <div
          className={cn(
            "border-l-4 pl-4 py-1",
            isOpen ? "border-gold" : "border-transparent"
          )}
        >
          <p className="font-sans text-body text-charcoal leading-relaxed">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

interface FAQAccordionProps {
  categoryFilter?: string;
  limit?: number;
  bgColor?: "white" | "off-white";
  showHeading?: boolean;
}

export function FAQAccordion({
  categoryFilter,
  limit,
  bgColor = "white",
  showHeading = false,
}: FAQAccordionProps) {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const categories = categoryFilter
    ? FAQS.filter((c) => c.category === categoryFilter)
    : FAQS;

  function toggleItem(key: string) {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <section
      className={`${bgColor === "off-white" ? "bg-off-white" : "bg-white"} section-padding`}
      aria-labelledby={showHeading ? "faq-heading" : undefined}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="text-center mb-10">
            <p className="section-label text-gold mb-3">COMMON QUESTIONS</p>
            <h2
              id="faq-heading"
              className="font-display font-bold text-h2-mobile md:text-h2 text-navy"
            >
              Common Plumbing Questions, Answered
            </h2>
          </div>
        )}

        {categories.map((category) => {
          const items = limit ? category.questions.slice(0, limit) : category.questions;
          const groupId = category.category.toLowerCase().replace(/\s+/g, "-");

          return (
            <div key={category.category} className="mb-8 last:mb-0">
              <h3 className="font-sans font-semibold text-sm text-mid-gray uppercase tracking-widest mb-4 pb-2 border-b border-light-gray">
                {category.category}
              </h3>
              <div>
                {items.map((item, index) => {
                  const key = `${groupId}-${index}`;
                  return (
                    <AccordionItem
                      key={key}
                      item={item}
                      index={index}
                      groupId={groupId}
                      isOpen={!!openItems[key]}
                      onToggle={() => toggleItem(key)}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
