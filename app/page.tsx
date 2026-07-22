import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LiquidBackground } from "@/components/LiquidBackground";
import { ConditionsSection } from "@/components/ConditionsSection";
import { StepsSection } from "@/components/StepsSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactsSection } from "@/components/ContactsSection";

export default function Home() {
  return (
    <>
      <LiquidBackground />
      <Header />
      <main className="relative">
        <Hero />
        <ConditionsSection />
        <StepsSection />
        <FaqSection />
        <ContactsSection />
      </main>
    </>
  );
}
