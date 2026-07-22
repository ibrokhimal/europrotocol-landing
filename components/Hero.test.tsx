import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Hero } from "./Hero";
import { CONTACTS } from "@/lib/contacts";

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

  it("shows an online status indicator next to the 24/7 badge", () => {
    render(
      <LanguageProvider initialLang="uz">
        <Hero />
      </LanguageProvider>
    );

    expect(screen.getByRole("status", { name: "Onlayn" })).toBeInTheDocument();
  });

  it("renders a single tappable phone number between the description and the CTA", () => {
    render(
      <LanguageProvider initialLang="uz">
        <Hero />
      </LanguageProvider>
    );

    const phoneLink = screen.getByRole("link", { name: CONTACTS.phones[0].display });
    expect(phoneLink).toHaveAttribute("href", CONTACTS.phones[0].href);
    expect(screen.queryByText(CONTACTS.phones[1].display)).not.toBeInTheDocument();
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
