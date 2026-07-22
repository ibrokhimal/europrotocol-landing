import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ContactsSection } from "./ContactsSection";
import { CONTACTS } from "@/lib/contacts";

describe("ContactsSection", () => {
  it("renders phone, telegram, and instagram links with correct hrefs", () => {
    render(
      <LanguageProvider initialLang="uz">
        <ContactsSection />
      </LanguageProvider>
    );

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(3);

    const hrefs = links.map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual([CONTACTS.phoneHref, CONTACTS.telegramHref, CONTACTS.instagramHref]);
  });

  it("opens telegram and instagram in a new tab, but not the phone link", () => {
    render(
      <LanguageProvider initialLang="uz">
        <ContactsSection />
      </LanguageProvider>
    );
    const links = screen.getAllByRole("link");
    expect(links[0]).not.toHaveAttribute("target");
    expect(links[1]).toHaveAttribute("target", "_blank");
    expect(links[2]).toHaveAttribute("target", "_blank");
  });
});
