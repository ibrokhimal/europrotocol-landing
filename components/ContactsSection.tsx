"use client";

import { Phone, Send, Camera } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACTS } from "@/lib/contacts";
import { AnimatedSection } from "./AnimatedSection";

export function ContactsSection() {
  const { t } = useLanguage();

  return (
    <AnimatedSection id="contact" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold text-blue-950 sm:text-4xl">{t.cta.heading}</h2>
        <p className="mt-3 text-blue-800/70">{t.cta.sub}</p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <a
            href={CONTACTS.phoneHref}
            className="flex min-h-[64px] flex-1 items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 font-semibold text-blue-950 backdrop-blur-xl shadow-lg shadow-blue-900/5 transition-transform hover:scale-[1.03] hover:border-blue-300/40 hover:shadow-blue-400/20 sm:p-6"
          >
            <Phone className="h-5 w-5 text-blue-600" aria-hidden="true" />
            {t.cta.call}
          </a>
          <a
            href={CONTACTS.telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[64px] flex-1 items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 font-semibold text-blue-950 backdrop-blur-xl shadow-lg shadow-blue-900/5 transition-transform hover:scale-[1.03] hover:border-blue-300/40 hover:shadow-blue-400/20 sm:p-6"
          >
            <Send className="h-5 w-5 text-blue-600" aria-hidden="true" />
            {t.cta.telegram}
          </a>
          <a
            href={CONTACTS.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[64px] flex-1 items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 font-semibold text-blue-950 backdrop-blur-xl shadow-lg shadow-blue-900/5 transition-transform hover:scale-[1.03] hover:border-blue-300/40 hover:shadow-blue-400/20 sm:p-6"
          >
            <Camera className="h-5 w-5 text-blue-600" aria-hidden="true" />
            {t.cta.instagram}
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
