"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Header() {
  const { lang, setLang } = useLanguage();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-white/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <span className="text-lg font-bold text-blue-900 sm:text-xl">Europrotocol</span>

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
    </header>
  );
}
