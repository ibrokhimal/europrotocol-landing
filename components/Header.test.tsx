import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Header } from "./Header";
import { CONTACTS } from "@/lib/contacts";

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

  it("reveals phone number links when the call button is clicked", () => {
    render(
      <LanguageProvider initialLang="uz">
        <Header />
      </LanguageProvider>
    );

    const callButton = screen.getByRole("button", { name: "Qo'ng'iroq Qilish" });
    expect(callButton).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryAllByRole("link")).toHaveLength(0);

    fireEvent.click(callButton);

    expect(callButton).toHaveAttribute("aria-expanded", "true");
    const phoneLinks = screen.getAllByRole("link");
    expect(phoneLinks.map((link) => link.getAttribute("href"))).toEqual([
      CONTACTS.phones[0].href,
      CONTACTS.phones[1].href,
    ]);
  });
});
