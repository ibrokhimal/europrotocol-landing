import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ConditionsSection } from "./ConditionsSection";

describe("ConditionsSection", () => {
  it("renders all 7 uz conditions plus the warning", () => {
    render(
      <LanguageProvider initialLang="uz">
        <ConditionsSection />
      </LanguageProvider>
    );
    expect(screen.getAllByTestId("glass-card")).toHaveLength(7);
    expect(screen.getByText("Diqqat:")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Faqat 2 ta avtomobil ishtirok etgan, uchinchi tomon mulkiga zarar yetkazilmagan"
      )
    ).toBeInTheDocument();
  });

  it("renders all 7 ru conditions plus the warning", () => {
    render(
      <LanguageProvider initialLang="ru">
        <ConditionsSection />
      </LanguageProvider>
    );
    expect(screen.getAllByTestId("glass-card")).toHaveLength(7);
    expect(screen.getByText("Внимание:")).toBeInTheDocument();
  });
});
