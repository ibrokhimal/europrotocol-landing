# SEO Google Visibility Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make `evroprotocol.uz` (the Tashkent Yevroprotokol/Европротокол landing page) surface in Google search results for "evroprotocol", "evroprotokol", "avaria", and related uz/ru queries by adding real metadata, structured data, a sitemap, robots.txt, and brand icons.

**Architecture:** Centralize SEO copy/constants in `lib/seo.ts`, build JSON-LD (LocalBusiness + FAQPage) from existing `lib/contacts.ts` / `lib/dictionary.ts` data via a pure `lib/structuredData.ts` module, wire both into `app/layout.tsx`'s `metadata` export and a `<script type="application/ld+json">`, and add the file-based `app/sitemap.ts` / `app/robots.ts` conventions. Brand icons/OG image are generated once from the provided `logo.png` using macOS `sips` (no new dependency). No routing changes — the site stays a single URL with client-side UZ/RU toggling.

**Tech Stack:** Next.js 16 App Router (static export, `output: "export"`), TypeScript, Jest + `next/jest`, macOS `sips` for image processing.

## Global Constraints

- Production domain: `https://evroprotocol.uz` (no trailing slash in `SITE_URL`)
- Brand name for metadata/structured data: `Yevroprotokol` (not the logo's "Strike-Fix" wordmark)
- Google Search Console verification token: `MFY26lzTY8PNUgJcbb40bZIYfE7WUkLn1JddwHM1CNA`
- Keyword set (must appear across title/description/keywords/structured data): `yevroprotokol`, `evroprotokol`, `evroprotocol`, `европротокол`, `ДТП`, `DTP`, `ДТП без ГАИ`, `DTP bez GAI`, `avariya`, `авария`, `Toshkentda avariya`, `yevroprotokol Toshkent`, `avariya xizmati`
- Remove the `"Educational only."` disclaimer from the site description (user-approved — the site represents a real service with real contacts)
- No routing changes: single URL, `LanguageProvider` defaults to `"uz"` server-rendered content — any structured data built from bilingual content must use the `uz` dictionary entries to match what's actually prerendered
- `next.config.ts` has `output: "export"` — every new file must work as a static, build-time-only export (no `Request`-dependent logic in `sitemap.ts`/`robots.ts`)
- Image tooling available: macOS `sips` only (no ImageMagick). `sips` cannot produce `.ico` files, so `app/favicon.ico` is deleted in favor of the `icon.png`/`apple-icon.png` file conventions
- Source logo: `/Users/ibrokhimal/PROJECTS/evro/logo.png` (500x500 PNG, currently untracked at repo root)

---

### Task 1: Brand image assets

**Files:**
- Move: `logo.png` (repo root) → `public/logo.png`
- Create: `app/icon.png` (512x512, generated from logo)
- Create: `app/apple-icon.png` (180x180, generated from logo)
- Create: `public/og-image.png` (1200x630, logo padded on white, generated from logo)
- Delete: `app/favicon.ico`

**Interfaces:**
- Produces: `public/logo.png` (referenced by `lib/structuredData.ts` in Task 3 as `${SITE_URL}/logo.png`), `public/og-image.png` (referenced by `app/layout.tsx` in Task 6 as `/og-image.png`). `app/icon.png` / `app/apple-icon.png` are picked up automatically by Next's file-based metadata convention — no code references them by name.

- [ ] **Step 1: Generate the three derived images from the source logo**

Run from the repo root (`/Users/ibrokhimal/PROJECTS/evro`):

```bash
sips -Z 512 logo.png --out app/icon.png
sips -Z 180 logo.png --out app/apple-icon.png
sips --padToHeightWidth 630 1200 --padColor FFFFFF logo.png --out public/og-image.png
```

- [ ] **Step 2: Move the source logo into `public/`**

```bash
mv logo.png public/logo.png
```

- [ ] **Step 3: Remove the generic default favicon**

```bash
rm app/favicon.ico
```

- [ ] **Step 4: Verify the generated images have the expected dimensions and format**

```bash
sips -g pixelWidth -g pixelHeight -g format app/icon.png
sips -g pixelWidth -g pixelHeight -g format app/apple-icon.png
sips -g pixelWidth -g pixelHeight -g format public/og-image.png
sips -g pixelWidth -g pixelHeight -g format public/logo.png
```

Expected:
- `app/icon.png`: `512 x 512`, `png`
- `app/apple-icon.png`: `180 x 180`, `png`
- `public/og-image.png`: `1200 x 630`, `png`
- `public/logo.png`: `500 x 500`, `png`

- [ ] **Step 5: Commit**

```bash
git add app/icon.png app/apple-icon.png public/og-image.png public/logo.png
git rm app/favicon.ico
git commit -m "Add brand icons and OG image generated from logo.png"
```

---

### Task 2: `lib/seo.ts` — shared SEO constants

**Files:**
- Create: `lib/seo.ts`
- Test: `lib/seo.test.ts`

**Interfaces:**
- Produces: `SITE_URL: string`, `SITE_NAME: string`, `SEO_TITLE: string`, `SEO_DESCRIPTION: string`, `SEO_KEYWORDS: string[]` — consumed by `lib/structuredData.ts` (Task 3), `app/sitemap.ts` (Task 4), `app/robots.ts` (Task 5), and `app/layout.tsx` (Task 6).

- [ ] **Step 1: Write the failing test**

```ts
// lib/seo.test.ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest lib/seo.test.ts`
Expected: FAIL — `Cannot find module './seo' from 'lib/seo.test.ts'`

- [ ] **Step 3: Write the implementation**

```ts
// lib/seo.ts
export const SITE_URL = "https://evroprotocol.uz";
export const SITE_NAME = "Yevroprotokol";

export const SEO_TITLE =
  "Yevroprotokol Toshkent — DTP bez GAI | Европротокол — ДТП без ГАИ";

export const SEO_DESCRIPTION =
  "Yevroprotokol / Европротокол: Toshkentda DTP (avariya) bo'lganda 15 daqiqada yetib borib, hujjatlarni GAI/GIBDD chaqirmasdan rasmiylashtiramiz. Avariya, ДТП без ГАИ, DTP bez GAI bo'yicha tezkor yordam.";

export const SEO_KEYWORDS = [
  "yevroprotokol",
  "evroprotokol",
  "evroprotocol",
  "европротокол",
  "ДТП",
  "DTP",
  "ДТП без ГАИ",
  "DTP bez GAI",
  "avariya",
  "авария",
  "Toshkentda avariya",
  "yevroprotokol Toshkent",
  "avariya xizmati",
];
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx jest lib/seo.test.ts`
Expected: PASS (5 tests)

- [ ] **Step 5: Commit**

```bash
git add lib/seo.ts lib/seo.test.ts
git commit -m "Add shared SEO constants (title, description, keywords)"
```

---

### Task 3: `lib/structuredData.ts` — JSON-LD builders

**Files:**
- Create: `lib/structuredData.ts`
- Test: `lib/structuredData.test.ts`

**Interfaces:**
- Consumes: `SITE_URL`, `SITE_NAME` from `lib/seo.ts` (Task 2); `CONTACTS` from `lib/contacts.ts` (`{ phones: { display, href }[], telegramHref, instagramHref }`, existing); `dictionary.uz.faq.items` from `lib/dictionary.ts` (`{ question: string; answer: string }[]`, existing)
- Produces: `buildLocalBusinessJsonLd(): Record<string, unknown>`, `buildFaqJsonLd(): Record<string, unknown>`, `buildJsonLd(): Record<string, unknown>` — consumed by `app/layout.tsx` (Task 6)

- [ ] **Step 1: Write the failing test**

```ts
// lib/structuredData.test.ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest lib/structuredData.test.ts`
Expected: FAIL — `Cannot find module './structuredData' from 'lib/structuredData.test.ts'`

- [ ] **Step 3: Write the implementation**

```ts
// lib/structuredData.ts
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx jest lib/structuredData.test.ts`
Expected: PASS (4 tests)

- [ ] **Step 5: Commit**

```bash
git add lib/structuredData.ts lib/structuredData.test.ts
git commit -m "Add LocalBusiness and FAQPage JSON-LD builders"
```

---

### Task 4: `app/sitemap.ts`

**Files:**
- Create: `app/sitemap.ts`
- Test: `app/sitemap.test.ts`

**Interfaces:**
- Consumes: `SITE_URL` from `lib/seo.ts` (Task 2)
- Produces: default-exported `sitemap(): MetadataRoute.Sitemap` — a static Route Handler picked up by Next's build (no other module calls it directly)

- [ ] **Step 1: Write the failing test**

```ts
// app/sitemap.test.ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest app/sitemap.test.ts`
Expected: FAIL — `Cannot find module './sitemap' from 'app/sitemap.test.ts'`

- [ ] **Step 3: Write the implementation**

```ts
// app/sitemap.ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx jest app/sitemap.test.ts`
Expected: PASS (1 test)

- [ ] **Step 5: Commit**

```bash
git add app/sitemap.ts app/sitemap.test.ts
git commit -m "Add sitemap.xml generation for the site root"
```

---

### Task 5: `app/robots.ts`

**Files:**
- Create: `app/robots.ts`
- Test: `app/robots.test.ts`

**Interfaces:**
- Consumes: `SITE_URL` from `lib/seo.ts` (Task 2)
- Produces: default-exported `robots(): MetadataRoute.Robots` — a static Route Handler picked up by Next's build

- [ ] **Step 1: Write the failing test**

```ts
// app/robots.test.ts
import robots from "./robots";
import { SITE_URL } from "@/lib/seo";

describe("robots", () => {
  it("allows all crawlers and points to the sitemap", () => {
    const result = robots();
    expect(result.rules).toEqual({ userAgent: "*", allow: "/" });
    expect(result.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest app/robots.test.ts`
Expected: FAIL — `Cannot find module './robots' from 'app/robots.test.ts'`

- [ ] **Step 3: Write the implementation**

```ts
// app/robots.ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx jest app/robots.test.ts`
Expected: PASS (1 test)

- [ ] **Step 5: Commit**

```bash
git add app/robots.ts app/robots.test.ts
git commit -m "Add robots.txt allowing all crawlers with sitemap link"
```

---

### Task 6: `app/layout.tsx` — wire metadata and JSON-LD

**Files:**
- Modify: `app/layout.tsx`
- Test: `app/layout.test.tsx`

**Interfaces:**
- Consumes: `SITE_URL`, `SITE_NAME`, `SEO_TITLE`, `SEO_DESCRIPTION`, `SEO_KEYWORDS` from `lib/seo.ts` (Task 2); `buildJsonLd()` from `lib/structuredData.ts` (Task 3)
- Produces: updated `metadata: Metadata` export (title, description, keywords, canonical, Open Graph, Twitter card, Google verification) and a `<script type="application/ld+json">` embedded in the rendered `RootLayout`

- [ ] **Step 1: Write the failing test**

```tsx
// app/layout.test.tsx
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx jest app/layout.test.tsx`
Expected: FAIL — `expect(metadata.title).toBe(SEO_TITLE)` fails because `metadata.title` is still the old `"Europrotocol — DTP bez GAI / ДТП без ГАИ"` string

- [ ] **Step 3: Write the implementation**

Replace the full contents of `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { buildJsonLd } from "@/lib/structuredData";
import {
  SEO_DESCRIPTION,
  SEO_KEYWORDS,
  SEO_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  keywords: SEO_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "uz_UZ",
    alternateLocale: ["ru_RU"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/og-image.png"],
  },
  verification: {
    google: "MFY26lzTY8PNUgJcbb40bZIYfE7WUkLn1JddwHM1CNA",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = buildJsonLd();

  return (
    <html lang="uz">
      <body className={`${inter.className} bg-white text-blue-950 antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx jest app/layout.test.tsx`
Expected: PASS (3 tests)

- [ ] **Step 5: Commit**

```bash
git add app/layout.tsx app/layout.test.tsx
git commit -m "Wire SEO metadata and JSON-LD structured data into root layout"
```

---

### Task 7: Full build verification

**Files:**
- None created — this task verifies the combined output of Tasks 1–6.

**Interfaces:**
- Consumes: the full app (all prior tasks)
- Produces: verified static export in `out/`

- [ ] **Step 1: Run the full Jest suite**

Run: `npm test`
Expected: All suites pass, including the 4 new ones from Tasks 2–6 (`lib/seo.test.ts`, `lib/structuredData.test.ts`, `app/sitemap.test.ts`, `app/robots.test.ts`, `app/layout.test.tsx`) plus every pre-existing test.

- [ ] **Step 2: Run the static export build**

Run: `npm run build`
Expected: Build succeeds with no errors.

- [ ] **Step 3: Verify the expected static files exist in `out/`**

```bash
ls out/sitemap.xml out/robots.txt out/icon.png out/apple-icon.png out/og-image.png out/logo.png out/index.html
```

Expected: all seven files listed, no "No such file" errors.

- [ ] **Step 4: Inspect the generated `<head>` for the expected tags**

```bash
grep -o '<title>[^<]*</title>' out/index.html
grep -o 'name="google-site-verification" content="[^"]*"' out/index.html
grep -o 'rel="canonical" href="[^"]*"' out/index.html
grep -c 'application/ld+json' out/index.html
```

Expected:
- `<title>` contains `Yevroprotokol Toshkent — DTP bez GAI | Европротокол — ДТП без ГАИ`
- `google-site-verification` content is `MFY26lzTY8PNUgJcbb40bZIYfE7WUkLn1JddwHM1CNA`
- canonical `href` is `https://evroprotocol.uz/`
- the `ld+json` grep count is `1` (one script tag containing both schemas in `@graph`)

- [ ] **Step 5: Inspect `out/sitemap.xml` and `out/robots.txt` contents**

```bash
cat out/sitemap.xml
cat out/robots.txt
```

Expected: `sitemap.xml` contains a single `<url><loc>https://evroprotocol.uz</loc>...` entry; `robots.txt` contains `User-agent: *`, `Allow: /`, and `Sitemap: https://evroprotocol.uz/sitemap.xml`.

- [ ] **Step 6: Run lint**

Run: `npm run lint`
Expected: No errors.

No commit for this task — it's verification only; if any step fails, fix the relevant task's files and re-run from Step 1.
