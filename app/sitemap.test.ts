import sitemap from "./sitemap";
import { SITE_URL } from "@/lib/seo";

describe("sitemap", () => {
  it("lists the site root with a recent lastModified date", () => {
    const entries = sitemap();
    expect(entries).toHaveLength(1);
    expect(entries[0].url).toBe(SITE_URL);
    expect(entries[0].lastModified).toBeInstanceOf(Date);
    expect(entries[0].changeFrequency).toBe("monthly");
    expect(entries[0].priority).toBe(1);
  });
});
