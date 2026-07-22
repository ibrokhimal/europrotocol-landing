# Europrotocol Landing Page — Design Spec

Date: 2026-07-22

## Purpose

A single-page, bilingual (UZ/RU) educational landing page explaining the "Europrotocol" simplified traffic-accident procedure in Uzbekistan. No forms, no data collection — purely informational, with a contacts section (placeholder social/phone links). Visual style is "Liquid Glass" (glassmorphism) over an animated fluid gradient background, in a trustworthy blue/white palette.

## Stack

- Next.js 14 (App Router), TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react
- npm

## Content Source

Extracted directly from `evroprotokol24.uz`'s client-side Nuxt bundle (the SSR HTML shell was empty; content lives in JS). All UZ and RU strings below are taken verbatim/near-verbatim from that bundle.

### Facts to encode

- Europrotocol = simplified traffic-accident paperwork process without calling road-police (GAI/GIBDD); drivers fill out an accident notice themselves. Introduced in Uzbekistan on **2021-11-25**.
- Legally recognized under Uzbekistan's "On Road Traffic Safety" law; valid basis for OSAGO insurance payout and admissible in court.
- Document must reach the insurance company within **5 working days** of the accident.
- Required documents: driver's license, vehicle tech passport, OSAGO policy, 4–6 clear photos of the accident scene, photos of vehicle damage.

### Eligibility conditions (7 items, both languages)

UZ:
1. DYHda ishtirok etgan haydovchilar mast yoki giyohvand ta'sirida emas
2. DYHda ishtirok etgan haydovchilardan biri o'z aybini to'liq tan olgan
3. Hodisada shaxsiy jarohat yoki halokat sodir bo'lmagan
4. DYH piyodaning ishtirokisiz sodir bo'lgan
5. Faqat 2 ta avtomobil ishtirok etgan, uchinchi tomon mulkiga zarar yetkazilmagan
6. Har ikkala avtomobil egasining fuqarolik javobgarligi (OSAGO) DYHgacha sug'urtalangan
7. Moddiy zarar belgilangan qonuniy miqdordan oshmagan

Warning: **Diqqat:** Yuqoridagi shartlardan biri bajarilmasa — yevroprotokol qo'llab bo'lmaydi. Bunday hollarda yo'l harakati xodimlarini (GAYI) chaqirish shart.

RU:
1. Водители, участвовавшие в ДТП, не находятся в состоянии опьянения
2. Один из водителей, участвовавших в ДТП, полностью признал свою вину
3. В ДТП нет пострадавших или погибших
4. ДТП произошло без участия пешехода
5. В ДТП участвуют только 2 автомобиля, ущерб третьим лицам не нанесён
6. Гражданская ответственность обоих водителей застрахована по ОСАГО до ДТП
7. Материальный ущерб не превышает установленного законом лимита

Warning: **Внимание:** Если хотя бы одно условие не выполнено — оформить Европротокол нельзя. В таком случае необходимо вызвать сотрудников ГИБДД.

### Process steps (4 items, both languages)

UZ: Hodisa joyiga borish / Narkologik tekshiruv / Zararni baholash / Sug'urtaga topshirish (each with a one-line description — see dictionary file for full text).
RU: Выезд на место / Нарколог. освидетельствование / Оценка ущерба / Подача в страховую.

### FAQ (5 Q&A, both languages)

What is it / when applies / legal force / what's needed to file / submission deadline — full text carried into the dictionary object as-is from the source (see Implementation Notes).

### Contacts

Per user decision: **placeholder values**, not the reference site's real business contacts.
- Phone: `+998 90 000 00 00` (placeholder, visually formatted, `tel:` link disabled-looking or just illustrative)
- Telegram: `@your_telegram` → `https://t.me/your_telegram`
- Instagram: `@your_instagram` → `https://instagram.com/your_instagram`

These must be trivially findable/editable — defined as named constants at the top of the Contacts component (or in the dictionary file), not buried in JSX, so the user can swap them in later without hunting.

## Architecture

```
app/
  layout.tsx          – root layout, font, metadata, LanguageProvider wrapper
  page.tsx             – composes sections in order
  globals.css          – Tailwind base + custom keyframes/utilities (glass, blob blur)
contexts/
  LanguageContext.tsx  – LanguageProvider + useLanguage() hook (uz/ru, localStorage-persisted)
lib/
  dictionary.ts        – { uz: {...}, ru: {...} } typed content object, single source of truth
  contacts.ts           – placeholder phone/telegram/instagram constants
components/
  LiquidBackground.tsx – fixed, behind everything, animated blurred gradient blobs
  GlassCard.tsx         – reusable glass container (variants: default, hoverable)
  Header.tsx            – logo + UZ/RU toggle, sticky, glass
  Hero.tsx
  ConditionsSection.tsx – grid of condition cards + warning callout
  StepsSection.tsx       – vertical-on-mobile / connected timeline on desktop
  ContactsSection.tsx    – 3 large tappable buttons (phone, Telegram, Instagram)
  FaqSection.tsx         – accordion, glass styled (bonus section beyond the original ask, since the source site treats FAQ as core content — confirm you want it kept in scope)
  AnimatedSection.tsx    – small wrapper: whileInView fade+slide, used by every section
```

### LanguageContext

```ts
type Lang = "uz" | "ru";
LanguageProvider: holds lang state, default "uz" (falls back to source site's default; source itself defaults to "ru" client-side — we pick "uz" since the app targets Uzbekistan primarily, but this is a one-line default and trivially flippable)
useLanguage(): { lang, setLang, t } // t = dictionary[lang]
```

Persisted via `localStorage` key `europrotocol:lang`, read on mount (client component, `"use client"`), no hydration flash handled by rendering a neutral/loading-safe default until mounted.

### LiquidBackground

- `fixed inset-0 -z-10 overflow-hidden`, 4 blobs (`div`s with `bg-gradient-to-br` blue/white/deep-blue, `blur-3xl`, `rounded-full`, large size e.g. `w-[40vw] h-[40vw]`).
- Each blob: Framer Motion `animate={{ x: [...], y: [...], scale: [...] }}` with `transition={{ duration: 18-30s, repeat: Infinity, ease: "easeInOut" }}`, staggered durations/delays per blob so motion doesn't look synced.
- Mobile: fewer/smaller blobs (`hidden sm:block` on 1-2 of the 4, or size scaled down via responsive classes) to protect performance and avoid visual clutter on small screens.
- Wrapped in a check for `prefers-reduced-motion` (via a small hook) — if set, blobs render statically (no `animate`).

### GlassCard

Base classes: `bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg shadow-blue-900/5`. Hoverable variant adds `hover:scale-[1.02] hover:border-blue-300/40 transition-transform` (used for condition cards, step cards, contact buttons).

### Responsive rules (applies across all sections)

- Section padding: `p-4 sm:p-6 md:p-8`
- Conditions grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6`
- Steps: vertical stack with left-aligned icon+connector line on mobile (`flex-col`), switching to a horizontal 4-column connected timeline at `lg:flex-row`
- Header: logo text shrinks (`text-lg sm:text-xl`), language toggle is a compact pill switch at all sizes, no hamburger menu needed (no nav links beyond anchor scroll, single page)
- Contacts buttons: full-width stacked on mobile (`flex-col`), 3-across on `sm:flex-row`, each with generous tap target (`min-h-[64px]`, `p-4 sm:p-6`)

## Animation Rules

- Every section wrapped in `AnimatedSection`: `initial={{ opacity: 0, y: 24 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, margin: "-80px" }}`.
- Contact buttons and glass cards: `whileHover={{ scale: 1.03 }}` plus a border-glow via a `hover:` Tailwind class (avoid animating box-shadow with Framer Motion for perf; let CSS transition handle it).
- LiquidBackground blobs run continuously as described above; everything else animates once on scroll-into-view (no repeated re-triggering) to keep it calm rather than busy.

## Error Handling / Edge Cases

- No forms, no network calls beyond static assets → no error states to design for.
- `localStorage` access guarded for SSR (only read/write in `useEffect`/client context).
- `prefers-reduced-motion` respected for the background loop.

## Out of Scope

- No routing beyond the single page (no `/uz`, `/ru` URLs).
- No CMS/database — all content is a static TS object.
- No analytics/tracking scripts (reference site had Google Tag Manager; we deliberately omit it — this is a from-scratch educational page, not a clone).
- No real business contact info (per decision above).

## Decision: FAQ Section Included

The reference site's content includes a 5-question **FAQ** (legal force, required documents, submission deadline, etc.) beyond the 5 sections the original request enumerated. Since it's source-backed content directly serving the page's educational goal, it's included as a 5th section (`FaqSection`, accordion-style, placed between Steps and Contacts) rather than dropped. Noting this as a deliberate, small scope addition — not a silent one.
