import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Home from "./page";

describe("Home page composition", () => {
  it("renders all sections with their headings", () => {
    render(
      <LanguageProvider initialLang="uz">
        <Home />
      </LanguageProvider>
    );

    expect(screen.getByTestId("liquid-background")).toBeInTheDocument();
    expect(screen.getByText("Europrotocol")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Yevroprotokol");
    expect(screen.getByRole("heading", { name: "Yevroprotokol Shartlari" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Qanday Ishlaydi?" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Ko'p So'raladigan Savollar" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Yordam kerakmi?" })).toBeInTheDocument();
  });
});
