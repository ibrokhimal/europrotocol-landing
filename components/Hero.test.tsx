import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders uz hero content", () => {
    render(
      <LanguageProvider initialLang="uz">
        <Hero />
      </LanguageProvider>
    );
    expect(screen.getByText("Yevroprotokol")).toBeInTheDocument();
    expect(screen.getByText("Qanday ishlaydi?")).toBeInTheDocument();
  });

  it("renders ru hero content", () => {
    render(
      <LanguageProvider initialLang="ru">
        <Hero />
      </LanguageProvider>
    );
    expect(screen.getByText("Европротокол")).toBeInTheDocument();
    expect(screen.getByText("Как работает?")).toBeInTheDocument();
  });
});
