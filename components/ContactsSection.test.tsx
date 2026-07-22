import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ContactsSection } from "./ContactsSection";
import { CONTACTS } from "@/lib/contacts";

describe("ContactsSection", () => {
  it("renders a collapsed phone toggle plus telegram and instagram links", () => {
    render(
      <LanguageProvider initialLang="uz">
        <ContactsSection />
      </LanguageProvider>
    );

    const phoneButton = screen.getByRole("button");
    expect(phoneButton).toHaveAttribute("aria-expanded", "false");

    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      CONTACTS.telegramHref,
      CONTACTS.instagramHref,
    ]);
  });

  it("reveals both phone numbers on click and hides them again on a second click", () => {
    render(
      <LanguageProvider initialLang="uz">
        <ContactsSection />
      </LanguageProvider>
    );

    const phoneButton = screen.getByRole("button");
    fireEvent.click(phoneButton);

    expect(phoneButton).toHaveAttribute("aria-expanded", "true");
    const openHrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(openHrefs).toEqual([
      CONTACTS.phones[0].href,
      CONTACTS.phones[1].href,
      CONTACTS.telegramHref,
      CONTACTS.instagramHref,
    ]);

    fireEvent.click(phoneButton);
    expect(phoneButton).toHaveAttribute("aria-expanded", "false");
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });

  it("opens telegram and instagram in a new tab", () => {
    render(
      <LanguageProvider initialLang="uz">
        <ContactsSection />
      </LanguageProvider>
    );
    const links = screen.getAllByRole("link");
    expect(links[0]).toHaveAttribute("target", "_blank");
    expect(links[1]).toHaveAttribute("target", "_blank");
  });
});
