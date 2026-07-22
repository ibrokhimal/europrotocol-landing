import { metadata } from "./layout";
import { SEO_DESCRIPTION, SEO_KEYWORDS, SEO_TITLE, SITE_NAME } from "@/lib/seo";

describe("layout metadata", () => {
  it("uses the shared SEO title, description, and keywords", () => {
    expect(metadata.title).toBe(SEO_TITLE);
    expect(metadata.description).toBe(SEO_DESCRIPTION);
    expect(metadata.keywords).toEqual(SEO_KEYWORDS);
  });

  it("sets a canonical alternate and Google verification token", () => {
    expect(metadata.alternates?.canonical).toBe("/");
    expect(metadata.verification?.google).toBe(
      "MFY26lzTY8PNUgJcbb40bZIYfE7WUkLn1JddwHM1CNA"
    );
  });

  it("configures Open Graph with the site name and OG image", () => {
    expect(metadata.openGraph?.siteName).toBe(SITE_NAME);
    expect(metadata.openGraph?.images).toEqual([
      { url: "/og-image.png", width: 1200, height: 630 },
    ]);
  });
});
