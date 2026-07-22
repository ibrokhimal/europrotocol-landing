"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { GlassCard } from "./GlassCard";
import { AnimatedSection } from "./AnimatedSection";

export function FaqSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <AnimatedSection id="faq" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-bold text-blue-950 sm:text-4xl">{t.faq.heading}</h2>

        <div className="mt-8 flex flex-col gap-3">
          {t.faq.items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <GlassCard key={i} className="p-0">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left sm:p-6"
                >
                  <span className="font-semibold text-blue-950">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 flex-shrink-0 text-blue-600 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="px-4 pb-4 text-sm text-blue-800/80 sm:px-6 sm:pb-6 sm:text-base">
                    {item.answer}
                  </p>
                )}
              </GlassCard>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
