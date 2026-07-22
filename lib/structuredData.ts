import { CONTACTS } from "./contacts";
import { dictionary } from "./dictionary";
import { SITE_NAME, SITE_URL } from "./seo";

export function buildLocalBusinessJsonLd() {
  return {
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/logo.png`,
    telephone: CONTACTS.phones[0].display,
    areaServed: {
      "@type": "City",
      name: "Tashkent",
    },
    sameAs: [CONTACTS.telegramHref, CONTACTS.instagramHref],
  };
}

export function buildFaqJsonLd() {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: dictionary.uz.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [buildLocalBusinessJsonLd(), buildFaqJsonLd()],
  };
}
