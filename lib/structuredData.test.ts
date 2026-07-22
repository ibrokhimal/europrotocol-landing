import { buildLocalBusinessJsonLd, buildFaqJsonLd, buildJsonLd } from "./structuredData";
import { dictionary } from "./dictionary";
import { CONTACTS } from "./contacts";

describe("buildLocalBusinessJsonLd", () => {
  it("identifies as a LocalBusiness with the brand name", () => {
    const data = buildLocalBusinessJsonLd() as { "@type": string; name: string };
    expect(data["@type"]).toBe("LocalBusiness");
    expect(data.name).toBe("Yevroprotokol");
  });

  it("exposes the real contact phone and sameAs links", () => {
    const data = buildLocalBusinessJsonLd() as {
      telephone: string;
      sameAs: string[];
    };
    expect(data.telephone).toBe(CONTACTS.phones[0].display);
    expect(data.sameAs).toEqual([CONTACTS.telegramHref, CONTACTS.instagramHref]);
  });
});

describe("buildFaqJsonLd", () => {
  it("maps every uz FAQ item to a Question/Answer pair", () => {
    const data = buildFaqJsonLd() as {
      "@type": string;
      mainEntity: Array<{
        "@type": string;
        name: string;
        acceptedAnswer: { "@type": string; text: string };
      }>;
    };
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity).toHaveLength(dictionary.uz.faq.items.length);
    expect(data.mainEntity[0]).toEqual({
      "@type": "Question",
      name: dictionary.uz.faq.items[0].question,
      acceptedAnswer: {
        "@type": "Answer",
        text: dictionary.uz.faq.items[0].answer,
      },
    });
  });
});

describe("buildJsonLd", () => {
  it("wraps both schemas in a schema.org @graph", () => {
    const data = buildJsonLd() as { "@context": string; "@graph": unknown[] };
    expect(data["@context"]).toBe("https://schema.org");
    expect(data["@graph"]).toHaveLength(2);
  });
});
