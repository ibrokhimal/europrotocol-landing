import { CONTACTS } from "./contacts";

describe("CONTACTS", () => {
  it("exposes tel: hrefs for both phone numbers", () => {
    expect(CONTACTS.phones).toHaveLength(2);
    for (const phone of CONTACTS.phones) {
      expect(phone.href.startsWith("tel:+")).toBe(true);
    }
  });

  it("exposes a t.me href for telegram", () => {
    expect(CONTACTS.telegramHref.startsWith("https://t.me/")).toBe(true);
  });

  it("exposes an instagram.com href for instagram", () => {
    expect(CONTACTS.instagramHref).toMatch(/^https:\/\/(www\.)?instagram\.com\//);
  });
});
