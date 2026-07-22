"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-4 pt-24 text-center sm:px-6">
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        <span className="rounded-full border border-white/30 bg-white/30 px-3 py-1 text-xs font-semibold text-blue-800 backdrop-blur-md sm:text-sm">
          {t.hero.badge1}
        </span>
        <span className="rounded-full border border-white/30 bg-white/30 px-3 py-1 text-xs font-semibold text-blue-800 backdrop-blur-md sm:text-sm">
          {t.hero.badge2}
        </span>
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-4xl font-extrabold tracking-tight text-blue-950 sm:text-5xl md:text-6xl"
      >
        {t.hero.h1a}
        <br />
        <span className="text-blue-600">{t.hero.h1b}</span>
      </motion.h1>

      <p className="mt-4 max-w-xl text-base text-blue-800/80 sm:text-lg">{t.hero.sub}</p>

      <a
        href="#how-it-works"
        className="mt-8 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-transform hover:scale-105 sm:text-base"
      >
        {t.hero.cta}
      </a>
    </section>
  );
}
