"use client";

import { CheckCircle2, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { GlassCard } from "./GlassCard";
import { AnimatedSection } from "./AnimatedSection";

export function ConditionsSection() {
  const { t } = useLanguage();
  const { conditions } = t;

  return (
    <AnimatedSection id="conditions" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            {conditions.tag}
          </span>
          <h2 className="mt-2 text-3xl font-bold text-blue-950 sm:text-4xl">{conditions.heading}</h2>
          <p className="mt-3 text-blue-800/70">{conditions.cardTitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {conditions.items.map((item, i) => (
            <GlassCard key={i} hoverable className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600" aria-hidden="true" />
              <p className="text-sm text-blue-900 sm:text-base">{item}</p>
            </GlassCard>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-300/40 bg-amber-50/60 p-4 backdrop-blur-md sm:p-6">
          <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600" aria-hidden="true" />
          <p className="text-sm text-amber-900 sm:text-base">
            <strong>{conditions.warningBold}</strong> {conditions.warning}
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
