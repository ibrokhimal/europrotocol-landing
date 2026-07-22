import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { StepsSection } from "./StepsSection";

describe("StepsSection", () => {
  it("renders the 4 ru steps in order", () => {
    render(
      <LanguageProvider initialLang="ru">
        <StepsSection />
      </LanguageProvider>
    );
    const headings = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(headings).toEqual([
      "Выезд на место",
      "Нарколог. освидетельствование",
      "Оценка ущерба",
      "Подача в страховую",
    ]);
  });

  it("renders the 4 uz steps in order", () => {
    render(
      <LanguageProvider initialLang="uz">
        <StepsSection />
      </LanguageProvider>
    );
    const headings = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(headings).toEqual([
      "Hodisa joyiga borish",
      "Narkologik tekshiruv",
      "Zararni baholash",
      "Sug'urtaga topshirish",
    ]);
  });
});
