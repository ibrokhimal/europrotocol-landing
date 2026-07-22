import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Header } from "./Header";

describe("Header", () => {
  it("shows UZ as active by default and switches to RU on click", () => {
    render(
      <LanguageProvider initialLang="uz">
        <Header />
      </LanguageProvider>
    );

    const uzButton = screen.getByRole("button", { name: "UZ" });
    const ruButton = screen.getByRole("button", { name: "RU" });

    expect(uzButton).toHaveAttribute("aria-pressed", "true");
    expect(ruButton).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(ruButton);

    expect(uzButton).toHaveAttribute("aria-pressed", "false");
    expect(ruButton).toHaveAttribute("aria-pressed", "true");
  });

  it("renders the site title", () => {
    render(
      <LanguageProvider initialLang="uz">
        <Header />
      </LanguageProvider>
    );
    expect(screen.getByText("Europrotocol")).toBeInTheDocument();
  });
});
