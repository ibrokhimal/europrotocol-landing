"use client";

import { MapPin, Stethoscope, ClipboardCheck, FileCheck2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { GlassCard } from "./GlassCard";
import { AnimatedSection } from "./AnimatedSection";

const STEP_ICONS = [MapPin, Stethoscope, ClipboardCheck, FileCheck2];

export function StepsSection() {
  const { t } = useLanguage();
  const { services } = t;

  return (
    <AnimatedSection id="how-it-works" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold text-blue-950 sm:text-4xl">
          {services.stepsHeading}
        </h2>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:gap-6">
          {services.steps.map((step, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <GlassCard
                key={i}
                className="flex flex-1 items-start gap-4 lg:flex-col lg:items-center lg:text-center"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-blue-500">{`0${i + 1}`}</div>
                  <h3 className="mt-1 font-semibold text-blue-950">{step.title}</h3>
                  <p className="mt-1 text-sm text-blue-800/70">{step.desc}</p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
