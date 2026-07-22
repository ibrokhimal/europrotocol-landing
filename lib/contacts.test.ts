import { CONTACTS } from "./contacts";

describe("CONTACTS", () => {
  it("exposes a tel: href for the phone", () => {
    expect(CONTACTS.phoneHref.startsWith("tel:+")).toBe(true);
  });

  it("exposes a t.me href for telegram", () => {
    expect(CONTACTS.telegramHref.startsWith("https://t.me/")).toBe(true);
  });

  it("exposes an instagram.com href for instagram", () => {
    expect(CONTACTS.instagramHref.startsWith("https://instagram.com/")).toBe(true);
  });
});
