# SEO: Google Visibility for "evroprotocol / evroprotokol / avaria" — Design Spec

Date: 2026-07-22

## Purpose

Make the site (a single-page, bilingual UZ/RU landing page for a Tashkent-based Yevroprotokol/Европротокол accident-documentation service, statically exported for Cloudflare Pages) rank and surface in Google search results / suggestions for queries like "evroprotocol", "evroprotokol", "avaria", and related uz/ru variants.

Scope is metadata/SEO plumbing only — no routing changes (the page stays single-URL with client-side UZ/RU toggle via `LanguageContext`, default-rendered language is `uz`).

## Facts established during brainstorming

- Production domain: `https://evroprotocol.uz`
- Business/brand name to use in metadata and structured data: **"Yevroprotokol"** (the attached `logo.png` says "Strike-Fix", but the user wants the service name used, not the logo wordmark)
- Contacts (`lib/contacts.ts`) are real (phones, Telegram `@mmp_7788`, Instagram `@yevro_protocol_uz`) — this is a real business page, not a placeholder/educational demo
- Google Search Console verification code provided: `google-site-verification=MFY26lzTY8PNUgJcbb40bZIYfE7WUkLn1JddwHM1CNA` (only the token after `=` goes into `metadata.verification.google`)
- `app/layout.tsx` currently has a weak, generic `title`/`description` and a `"Educational only"` disclaimer in the description — user approved removing that disclaimer since the site now represents a real service
- `logo.png` (500x500 PNG, provided by user, currently sitting at repo root) is the source image for favicon/apple-icon/OG image
- `next.config.ts` has `output: "export"` (static export for Cloudflare Pages) — confirmed via `node_modules/next/dist/docs/01-app/02-guides/static-exports.md` that `sitemap.ts`, `robots.ts`, and file-based icon conventions (`icon.png`, `apple-icon.png`) all work under static export (they render as static Route Handlers at build time, GET-only, no per-request logic)
- macOS `sips` is available for image resizing/padding (no ImageMagick installed); `sips` cannot produce `.ico` files, so the existing generic `app/favicon.ico` (default Next.js icon) is removed in favor of PNG-based `icon`/`apple-icon` file conventions, which modern browsers and Google support directly

## Keyword targets

User gave examples (evroprotocol, evroprotokol, avaria) and approved expanding the list. Full target set used across `title`, `description`, `keywords`, and structured data:

`yevroprotokol`, `evroprotokol`, `evroprotocol`, `европротокол`, `ДТП`, `DTP`, `ДТП без ГАИ`, `DTP bez GAI`, `avariya`, `авария`, `Toshkentda avariya`, `yevroprotokol Toshkent`, `avariya xizmati`

## Design

### 1. `app/layout.tsx` — metadata overhaul

Replace the current minimal `metadata` export with:

- `metadataBase: new URL("https://evroprotocol.uz")`
- `title`: bilingual, keyword-forward — `"Yevroprotokol Toshkent — DTP bez GAI | Европротокол — ДТП без ГАИ"`
- `description`: bilingual, keyword-forward, no "Educational only" disclaimer — describes the real service (fast on-site Yevroprotokol/Европротокол paperwork help in Tashkent)
- `keywords`: the list above
- `alternates.canonical: "/"`
- `openGraph`: `title`, `description`, `url: "/"`, `siteName: "Yevroprotokol"`, `images: [{ url: "/og-image.png", width: 1200, height: 630 }]`, `locale: "uz_UZ"`, `alternateLocale: ["ru_RU"]`, `type: "website"`
- `twitter`: `card: "summary_large_image"`, same title/description/images
- `verification.google: "MFY26lzTY8PNUgJcbb40bZIYfE7WUkLn1JddwHM1CNA"`
- `icons`: rely on file-based `app/icon.png` + `app/apple-icon.png` (no explicit `icons` field needed — Next auto-detects)

### 2. Structured data (JSON-LD)

Added as an inline `<script type="application/ld+json">` in `app/layout.tsx` (server component, safe to embed static JSON at build time). Two `@graph` entries:

- **LocalBusiness**: `name: "Yevroprotokol"`, `telephone` (from `CONTACTS.phones`), `areaServed: "Tashkent"`, `sameAs: [CONTACTS.telegramHref, CONTACTS.instagramHref]`, `image: "https://evroprotocol.uz/logo.png"`, `url: "https://evroprotocol.uz"`
- **FAQPage**: built from the 5 UZ FAQ items in `lib/dictionary.ts` (`uz.faq.items`) — matches the default server-rendered language, so it's consistent with what crawlers see in the prerendered HTML

### 3. `app/sitemap.ts`

Single-entry sitemap (site is one page):

```ts
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://evroprotocol.uz", lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
```

### 4. `app/robots.ts`

Allow all crawlers, point to the sitemap:

```ts
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://evroprotocol.uz/sitemap.xml",
  };
}
```

### 5. Images

- `public/logo.png` — copy of the provided logo (used by JSON-LD `image` field and available as a general brand asset)
- `app/icon.png` — logo resized to 512x512 via `sips -Z 512`
- `app/apple-icon.png` — logo resized to 180x180 via `sips -Z 180`
- `public/og-image.png` — logo padded onto a 1200x630 white canvas via `sips --padToHeightWidth 630 1200 --padColor FFFFFF`
- Remove `app/favicon.ico` (generic default Next.js icon, superseded by `icon.png`)

### 6. Content tweak

In `app/layout.tsx`, remove the `"Educational only."` clause from the description (user-approved) — the site represents a real service with real contacts.

## Testing

- `npm run build` must succeed with `output: "export"` and produce `out/sitemap.xml`, `out/robots.txt`, `out/icon.png`, `out/apple-icon.png`, `out/og-image.png` alongside `out/index.html`
- Manually inspect `out/index.html` `<head>` for the expected meta tags, canonical link, and the two JSON-LD `<script>` blocks
- Existing Jest suite (`npm test`) must still pass — no component logic changes, only `app/layout.tsx` additions and new `app/sitemap.ts`/`app/robots.ts` files

## Out of scope (not part of this change)

- Splitting `/uz` and `/ru` into separate routes for true multilingual `hreflang` SEO (current single-URL client-toggle approach stays as-is; flagged as a possible future upgrade if bilingual search visibility becomes a priority)
- Yandex/Bing-specific verification tags (only Google Search Console code was provided)
- Any redesign of the logo/OG image beyond padding it onto a proper canvas size
