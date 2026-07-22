"use client";

import { useState } from "react";
import { ChevronDown, Globe, Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACTS } from "@/lib/contacts";

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const [phoneOpen, setPhoneOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-white/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <span className="text-lg font-bold text-blue-900 sm:text-xl">Europrotocol</span>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              type="button"
              onClick={() => setPhoneOpen((open) => !open)}
              aria-expanded={phoneOpen}
              aria-label={t.cta.call}
              className="flex items-center gap-2 rounded-full border border-white/30 bg-white/50 px-3 py-1.5 text-sm font-semibold text-blue-900 transition-colors hover:bg-white/70"
            >
              <Phone className="h-4 w-4 flex-shrink-0 text-blue-600" aria-hidden="true" />
              <span className="hidden sm:inline">{t.cta.call}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 flex-shrink-0 text-blue-600 transition-transform ${
                  phoneOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {phoneOpen && (
              <div className="absolute right-0 top-full z-10 mt-2 flex flex-col gap-1 rounded-2xl border border-white/20 bg-white/90 p-2 shadow-lg shadow-blue-900/10 backdrop-blur-xl">
                {CONTACTS.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium text-blue-950 transition-colors hover:bg-blue-50"
                  >
                    <Phone className="h-4 w-4 flex-shrink-0 text-blue-600" aria-hidden="true" />
                    {phone.display}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div
            role="group"
            aria-label="Language"
            className="flex items-center gap-1 rounded-full border border-white/30 bg-white/50 p-1 text-sm font-medium"
          >
            <Globe className="mx-1 h-4 w-4 text-blue-700" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLang("uz")}
              aria-pressed={lang === "uz"}
              className={`rounded-full px-3 py-1 transition-colors ${
                lang === "uz" ? "bg-blue-600 text-white" : "text-blue-800"
              }`}
            >
              UZ
            </button>
            <button
              type="button"
              onClick={() => setLang("ru")}
              aria-pressed={lang === "ru"}
              className={`rounded-full px-3 py-1 transition-colors ${
                lang === "ru" ? "bg-blue-600 text-white" : "text-blue-800"
              }`}
            >
              RU
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
