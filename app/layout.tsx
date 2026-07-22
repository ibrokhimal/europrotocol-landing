import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Europrotocol — DTP bez GAI / ДТП без ГАИ",
  description:
    "Yevroprotokol / Европротокол haqida: O'zbekistonda qo'llash shartlari va bosqichlari. Educational only.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uz">
      <body className={`${inter.className} bg-white text-blue-950 antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
