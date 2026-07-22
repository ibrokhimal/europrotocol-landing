import { SITE_URL, SITE_NAME, SEO_TITLE, SEO_DESCRIPTION, SEO_KEYWORDS } from "./seo";

describe("seo constants", () => {
  it("exposes an https site URL with no trailing slash", () => {
    expect(SITE_URL).toBe("https://evroprotocol.uz");
    expect(SITE_URL.endsWith("/")).toBe(false);
  });

  it("exposes the brand name", () => {
    expect(SITE_NAME).toBe("Yevroprotokol");
  });

  it("title covers both uz and ru brand spellings", () => {
    expect(SEO_TITLE).toMatch(/Yevroprotokol/);
    expect(SEO_TITLE).toMatch(/Европротокол/);
  });

  it("description does not contain the old educational-only disclaimer", () => {
    expect(SEO_DESCRIPTION.toLowerCase()).not.toContain("educational");
  });

  it("keywords include the core uz/ru search variants", () => {
    expect(SEO_KEYWORDS).toEqual(
      expect.arrayContaining([
        "yevroprotokol",
        "evroprotokol",
        "evroprotocol",
        "европротокол",
        "avariya",
        "ДТП",
      ])
    );
  });
});
