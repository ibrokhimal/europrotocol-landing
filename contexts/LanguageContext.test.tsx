import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageProvider, useLanguage } from "./LanguageContext";

function Consumer() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <span data-testid="hero-title">{t.hero.h1a}</span>
      <button onClick={() => setLang("ru")}>switch</button>
    </div>
  );
}

describe("LanguageProvider / useLanguage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("defaults to uz when no initialLang and no stored value", () => {
    render(
      <LanguageProvider>
        <Consumer />
      </LanguageProvider>
    );
    expect(screen.getByTestId("lang")).toHaveTextContent("uz");
    expect(screen.getByTestId("hero-title")).toHaveTextContent("Yevroprotokol");
  });

  it("respects an explicit initialLang", () => {
    render(
      <LanguageProvider initialLang="ru">
        <Consumer />
      </LanguageProvider>
    );
    expect(screen.getByTestId("lang")).toHaveTextContent("ru");
    expect(screen.getByTestId("hero-title")).toHaveTextContent("Европротокол");
  });

  it("setLang updates the language and persists to localStorage", () => {
    render(
      <LanguageProvider>
        <Consumer />
      </LanguageProvider>
    );
    fireEvent.click(screen.getByText("switch"));
    expect(screen.getByTestId("lang")).toHaveTextContent("ru");
    expect(window.localStorage.getItem("europrotocol:lang")).toBe("ru");
  });
});
