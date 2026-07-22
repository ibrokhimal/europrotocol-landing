"use client";

import { useState } from "react";
import { ChevronDown, Phone, Send, Camera } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACTS } from "@/lib/contacts";
import { AnimatedSection } from "./AnimatedSection";

const buttonClass =
  "flex min-h-[64px] flex-1 items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 font-semibold text-blue-950 backdrop-blur-xl shadow-lg shadow-blue-900/5 transition-transform hover:scale-[1.03] hover:border-blue-300/40 hover:shadow-blue-400/20 sm:p-6";

export function ContactsSection() {
  const { t } = useLanguage();
  const [phoneOpen, setPhoneOpen] = useState(false);

  return (
    <AnimatedSection id="contact" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold text-blue-950 sm:text-4xl">{t.cta.heading}</h2>
        <p className="mt-3 text-blue-800/70">{t.cta.sub}</p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <div className="relative flex-1">
            <button
              type="button"
              onClick={() => setPhoneOpen((open) => !open)}
              aria-expanded={phoneOpen}
              className={`w-full ${buttonClass}`}
            >
              <Phone className="h-5 w-5 flex-shrink-0 text-blue-600" aria-hidden="true" />
              {t.cta.call}
              <ChevronDown
                className={`h-4 w-4 flex-shrink-0 text-blue-600 transition-transform ${
                  phoneOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {phoneOpen && (
              <div className="absolute inset-x-0 top-full z-10 mt-2 flex flex-col gap-2 rounded-2xl border border-white/20 bg-white/90 p-2 shadow-lg shadow-blue-900/10 backdrop-blur-xl">
                {CONTACTS.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-medium text-blue-950 transition-colors hover:bg-blue-50"
                  >
                    <Phone className="h-4 w-4 flex-shrink-0 text-blue-600" aria-hidden="true" />
                    {phone.display}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href={CONTACTS.telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass}
          >
            <Send className="h-5 w-5 flex-shrink-0 text-blue-600" aria-hidden="true" />
            {t.cta.telegram}
          </a>
          <a
            href={CONTACTS.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass}
          >
            <Camera className="h-5 w-5 flex-shrink-0 text-blue-600" aria-hidden="true" />
            {t.cta.instagram}
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
