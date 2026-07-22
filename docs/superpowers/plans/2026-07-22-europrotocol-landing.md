# Europrotocol Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page, bilingual (UZ/RU) Next.js landing page teaching Uzbekistan's "Europrotocol" traffic-accident procedure, styled as glassmorphism over an animated liquid gradient background, fully responsive.

**Architecture:** Next.js App Router + TypeScript, static content in a typed `dictionary.ts`, a client `LanguageContext` for uz/ru switching (no routing), presentational components composed in `app/page.tsx`, Framer Motion for scroll-in and background animation, Tailwind for all layout/responsive/visual styling.

**Tech Stack:** Next.js (App Router, TypeScript), Tailwind CSS, Framer Motion, lucide-react, Jest + React Testing Library, npm.

## Global Constraints

- Language/package manager: TypeScript, npm (per user decision).
- No forms, no data collection, no analytics scripts.
- Contacts section uses **placeholder** phone/Telegram/Instagram values only — never the reference site's real business contact info (per user decision).
- Content (conditions, steps, FAQ text) must match `docs/superpowers/specs/2026-07-22-europrotocol-landing-design.md` verbatim — do not paraphrase.
- Every section must be responsive per the spec's "Responsive rules" section (mobile-first, `sm:`/`md:`/`lg:` breakpoints).
- Use `create-next-app@latest` — this installs whatever the current stable Next.js major version is; functionally we only require App Router support, not a specific minor version (spec said "Next.js 14" loosely — App Router behavior is what matters).
- All client-interactive components (context, hooks, anything using `useState`/`useEffect`/Framer Motion hooks) must have `"use client"` at the top.

---

### Task 1: Project Scaffold & Test Tooling

**Files:**
- Create: entire Next.js scaffold via `create-next-app` (app/, public/, package.json, tsconfig.json, tailwind.config.ts, postcss.config.mjs, next.config.mjs, .eslintrc.json, app/globals.css, app/layout.tsx, app/page.tsx)
- Create: `jest.config.js`
- Create: `jest.setup.js`
- Create: `sanity.test.ts` (repo root)
- Modify: `package.json` (add `test` script)

**Interfaces:**
- Consumes: nothing (first task)
- Produces: a working `npm test` command; `@/*` import alias resolving to repo root; `IntersectionObserver` and `matchMedia` mocked globally for all later tests (via `jest.setup.js`), so no later task needs to redefine them.

- [ ] **Step 1: Scaffold the Next.js app in the current directory**

Run:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm
```
Expected: creates `app/`, `package.json`, `tsconfig.json`, `tailwind.config.ts`, etc. in the current directory (the existing `.git/` and `docs/` are on create-next-app's safe-to-ignore list, so it will not refuse to run here).

- [ ] **Step 2: Install runtime and test dependencies**

```bash
npm install framer-motion lucide-react
npm install -D jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @types/jest
```

- [ ] **Step 3: Add the Jest config**

Create `jest.config.js`:
```js
const nextJest = require("next/jest");

const createJestConfig = nextJest({ dir: "./" });

const customJestConfig = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
};

module.exports = createJestConfig(customJestConfig);
```

- [ ] **Step 4: Add global test mocks (IntersectionObserver, matchMedia)**

Create `jest.setup.js`:
```js
require("@testing-library/jest-dom");

class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  configurable: true,
  value: IntersectionObserverMock,
});

Object.defineProperty(window, "matchMedia", {
  writable: true,
  configurable: true,
  value: (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }),
});
```

- [ ] **Step 5: Add the `test` script**

In `package.json`, inside `"scripts"`, add:
```json
"test": "jest"
```

- [ ] **Step 6: Write a sanity test**

Create `sanity.test.ts` at the repo root:
```ts
describe("test tooling sanity check", () => {
  it("runs and resolves basic assertions", () => {
    expect(1 + 1).toBe(2);
  });
});
```

- [ ] **Step 7: Run the sanity test and confirm it passes**

Run: `npm test`
Expected: `sanity.test.ts` passes, 1 test suite, 1 test, no errors about missing config.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "Scaffold Next.js app with Tailwind, Framer Motion, lucide-react, and Jest"
```

---

### Task 2: Content Data Layer (`dictionary.ts` + `contacts.ts`)

**Files:**
- Create: `lib/dictionary.ts`
- Create: `lib/dictionary.test.ts`
- Create: `lib/contacts.ts`
- Create: `lib/contacts.test.ts`

**Interfaces:**
- Consumes: nothing beyond Task 1's tooling.
- Produces:
  - `export type Lang = "uz" | "ru"`
  - `export interface Dictionary { nav, hero, services, conditions, faq, cta }` (full shape below)
  - `export const dictionary: Record<Lang, Dictionary>`
  - `export const CONTACTS: { phoneDisplay, phoneHref, telegramHandle, telegramHref, instagramHandle, instagramHref }`
  - All later components import `dictionary`/`Lang`/`Dictionary` from `@/lib/dictionary` and `CONTACTS` from `@/lib/contacts`.

- [ ] **Step 1: Write the failing content-shape test**

Create `lib/dictionary.test.ts`:
```ts
import { dictionary } from "./dictionary";

describe("dictionary", () => {
  it("has both uz and ru languages", () => {
    expect(Object.keys(dictionary).sort()).toEqual(["ru", "uz"]);
  });

  it("has matching structural shape between uz and ru", () => {
    expect(dictionary.uz.conditions.items).toHaveLength(7);
    expect(dictionary.ru.conditions.items).toHaveLength(7);
    expect(dictionary.uz.services.steps).toHaveLength(4);
    expect(dictionary.ru.services.steps).toHaveLength(4);
    expect(dictionary.uz.services.cards).toHaveLength(4);
    expect(dictionary.ru.services.cards).toHaveLength(4);
    expect(dictionary.uz.faq.items).toHaveLength(5);
    expect(dictionary.ru.faq.items).toHaveLength(5);
  });

  it("carries the real extracted condition text", () => {
    expect(dictionary.uz.conditions.items[4]).toBe(
      "Faqat 2 ta avtomobil ishtirok etgan, uchinchi tomon mulkiga zarar yetkazilmagan"
    );
    expect(dictionary.ru.conditions.items[4]).toBe(
      "В ДТП участвуют только 2 автомобиля, ущерб третьим лицам не нанесён"
    );
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- lib/dictionary.test.ts`
Expected: FAIL — `Cannot find module './dictionary'`.

- [ ] **Step 3: Write `lib/dictionary.ts`**

```ts
export type Lang = "uz" | "ru";

export interface ServiceCard {
  title: string;
  desc: string;
}

export interface Step {
  title: string;
  desc: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Dictionary {
  nav: {
    home: string;
    services: string;
    conditions: string;
    faq: string;
    contact: string;
  };
  hero: {
    badge1: string;
    badge2: string;
    h1a: string;
    h1b: string;
    sub: string;
    cta: string;
  };
  services: {
    heading: string;
    sub: string;
    cards: ServiceCard[];
    stepsHeading: string;
    steps: Step[];
  };
  conditions: {
    tag: string;
    heading: string;
    cardTitle: string;
    items: string[];
    warningBold: string;
    warning: string;
  };
  faq: {
    heading: string;
    items: FaqItem[];
  };
  cta: {
    heading: string;
    sub: string;
    call: string;
    telegram: string;
    instagram: string;
  };
}

const uz: Dictionary = {
  nav: {
    home: "Asosiy",
    services: "Bizning xizmatlar",
    conditions: "Yevroprotokol shartlari",
    faq: "Savollar",
    contact: "Aloqa",
  },
  hero: {
    badge1: "24/7",
    badge2: "Toshkent",
    h1a: "Yevroprotokol",
    h1b: "15 daqiqada yetib boramiz.",
    sub: "Yo'llarda vaqt yo'qotmang. Tezkor va rasmiy yechim",
    cta: "Qanday ishlaydi?",
  },
  services: {
    heading: "Bizning xizmatlar",
    sub: "EVROPROTOKOL xizmatlari butun Toshkent shahri va Toshkent viloyati bo'ylab mavjud.",
    cards: [
      {
        title: "Sug'urta hujjatlari",
        desc: "Sug'urta kompaniyasiga topshirish uchun barcha kerakli hujjatlarni to'g'ri va to'liq tayyorlaymiz.",
      },
      {
        title: "Protokol",
        desc: "Yevroprotokol bayonnomasini qonun talablariga muvofiq to'liq va aniq to'ldiramiz.",
      },
      {
        title: "DYH Fiksatsiyasi",
        desc: "Hodisa joyini, avtomobillar holatini va zararlangan joylarni professional ravishda qayd etamiz.",
      },
      {
        title: "Ekspertiza",
        desc: "Avtomobilga yetkazilgan moddiy zararni rasmiy tartibda tekshirib, dalolatnoma tuzamiz.",
      },
    ],
    stepsHeading: "Qanday Ishlaydi?",
    steps: [
      {
        title: "Hodisa joyiga borish",
        desc: "Mutaxassisimiz darhol hodisa joyiga boradi, fotosuratlar oladi va yevroprotokol blankini to'ldiradi.",
      },
      {
        title: "Narkologik tekshiruv",
        desc: "Har ikkala haydovchi belgilangan muassasada alkogol va giyohvand moddalar testidan o'tkaziladi.",
      },
      {
        title: "Zararni baholash",
        desc: "Avtomobillarga yetkazilgan moddiy zararni ko'zdan kechiradi va rasmiy dalolatnoma tuzadi.",
      },
      {
        title: "Sug'urtaga topshirish",
        desc: "Barcha hujjatlar tayyor bo'lgach, ikki haydovchini sug'urta kompaniyasiga olib borib topshiramiz.",
      },
    ],
  },
  conditions: {
    tag: "Shartlar",
    heading: "Yevroprotokol Shartlari",
    cardTitle: "O'zbekistonda yevroprotokol shartlari",
    items: [
      "DYHda ishtirok etgan haydovchilar mast yoki giyohvand ta'sirida emas",
      "DYHda ishtirok etgan haydovchilardan biri o'z aybini to'liq tan olgan",
      "Hodisada shaxsiy jarohat yoki halokat sodir bo'lmagan",
      "DYH piyodaning ishtirokisiz sodir bo'lgan",
      "Faqat 2 ta avtomobil ishtirok etgan, uchinchi tomon mulkiga zarar yetkazilmagan",
      "Har ikkala avtomobil egasining fuqarolik javobgarligi (OSAGO) DYHgacha sug'urtalangan",
      "Moddiy zarar belgilangan qonuniy miqdordan oshmagan",
    ],
    warningBold: "Diqqat:",
    warning:
      "Yuqoridagi shartlardan biri bajarilmasa — yevroprotokol qo'llab bo'lmaydi. Bunday hollarda yo'l harakati xodimlarini (GAI) chaqirish shart.",
  },
  faq: {
    heading: "Ko'p So'raladigan Savollar",
    items: [
      {
        question: "Yevroprotokol nima?",
        answer:
          "Yevroprotokol yo'l-transport hodisalarini hujjatlashtirishning soddalashtirilgan tartibi bo'lib, unda haydovchilar yo'l harakati xodimlarining (GAI) ishtirokisiz mustaqil ravishda maxsus baxtsiz hodisa bayonnomasini to'ldiradilar. Ushbu tizim O'zbekistonda 2021-yil 25-noyabrda joriy etilgan.",
      },
      {
        question: "Yevroprotokol qachon qo'llaniladi?",
        answer:
          "Faqat quyidagi shartlar bajarilganda: aynan 2 ta transport vositasi ishtirok etganda, jarohatlar yo'q va uchinchi tomon mulkiga zarar yetkazilmaganda, ikki haydovchi ham hodisa sharoitlari va aybdorlik masalasida kelishib olgan, va moddiy zarar belgilangan miqdordan oshmagan hollarda.",
      },
      {
        question: "Yevroprotokol hujjati qonuniy kuchga egami?",
        answer:
          "Ha, yevroprotokol O'zbekiston Respublikasining «Yo'l harakati xavfsizligi to'g'risida»gi qonuni bilan rasmiy tan olingan hujjat bo'lib, OSAGO sug'urta to'lovlari uchun to'liq qonuniy asos hisoblanadi.",
      },
      {
        question: "Hujjatni to'ldirish uchun nima kerak?",
        answer:
          "Haydovchilik guvohnomasi, avtomobil texnik pasporti (texpasport), OSAGO majburiy sug'urta polisi, hodisa joyining aniq fotosuratlari (kamida 4–6 ta), va avtomobillardagi shikastlanish fotosuratlari.",
      },
      {
        question: "Hujjat sug'urta kompaniyasiga qancha muddat ichida taqdim etilishi kerak?",
        answer:
          "Qonun bo'yicha hodisadan keyin 5 ish kuni ichida sug'urta kompaniyasiga taqdim etilishi lozim. Muddatni kechiktirmaslik uchun hujjatni hodisa sodir bo'lgandan so'ng imkon qadar tezroq to'ldiring.",
      },
    ],
  },
  cta: {
    heading: "Yordam kerakmi?",
    sub: "Bizga qo'ng'iroq qiling yoki Telegram orqali yozing!",
    call: "Qo'ng'iroq Qilish",
    telegram: "Telegram",
    instagram: "Instagram",
  },
};

const ru: Dictionary = {
  nav: {
    home: "Главная",
    services: "Наши услуги",
    conditions: "Условия",
    faq: "Вопросы",
    contact: "Контакты",
  },
  hero: {
    badge1: "24/7",
    badge2: "Ташкент",
    h1a: "Европротокол",
    h1b: "Приедем за 15 минут.",
    sub: "Не теряйте время на дорогах. Быстрое и официальное решение",
    cta: "Как работает?",
  },
  services: {
    heading: "Наши услуги",
    sub: "Услуги ЕВРОПРОТОКОЛА доступны по всему Ташкенту и Ташкентской области.",
    cards: [
      {
        title: "Документы для СК",
        desc: "Готовим все необходимые документы для подачи в страховую компанию правильно и в полном объёме.",
      },
      {
        title: "Протокол",
        desc: "Заполняем извещение о ДТП строго в соответствии с требованиями действующего законодательства.",
      },
      {
        title: "Фиксация ДТП",
        desc: "Профессионально фиксируем место ДТП, состояние автомобилей и характер повреждений.",
      },
      {
        title: "Экспертиза",
        desc: "Официально оцениваем материальный ущерб, причинённый автомобилю, и составляем акт.",
      },
    ],
    stepsHeading: "Как это работает?",
    steps: [
      {
        title: "Выезд на место",
        desc: "Наш специалист немедленно выезжает на место ДТП, делает фотографии и заполняет бланк Европротокола.",
      },
      {
        title: "Нарколог. освидетельствование",
        desc: "Оба водителя проходят тест на алкоголь и наркотики в уполномоченном медицинском учреждении.",
      },
      {
        title: "Оценка ущерба",
        desc: "Специалист осматривает повреждения автомобилей и составляет официальный акт об ущербе.",
      },
      {
        title: "Подача в страховую",
        desc: "После готовности документов сопровождаем обоих водителей в страховую компанию для подачи.",
      },
    ],
  },
  conditions: {
    tag: "Условия",
    heading: "Условия Европротокола",
    cardTitle: "Условия Европротокола в Узбекистане",
    items: [
      "Водители, участвовавшие в ДТП, не находятся в состоянии опьянения",
      "Один из водителей, участвовавших в ДТП, полностью признал свою вину",
      "В ДТП нет пострадавших или погибших",
      "ДТП произошло без участия пешехода",
      "В ДТП участвуют только 2 автомобиля, ущерб третьим лицам не нанесён",
      "Гражданская ответственность обоих водителей застрахована по ОСАГО до ДТП",
      "Материальный ущерб не превышает установленного законом лимита",
    ],
    warningBold: "Внимание:",
    warning:
      "Если хотя бы одно условие не выполнено — оформить Европротокол нельзя. В таком случае необходимо вызвать сотрудников ГИБДД.",
  },
  faq: {
    heading: "Часто задаваемые вопросы",
    items: [
      {
        question: "Что такое Европротокол?",
        answer:
          "Европротокол — это упрощённый порядок оформления ДТП без участия сотрудников ГИБДД. Водители самостоятельно заполняют специальный бланк извещения о ДТП. Система введена в Узбекистане 25 ноября 2021 года.",
      },
      {
        question: "Когда применяется Европротокол?",
        answer:
          "Применяется только при следующих условиях: в ДТП участвуют ровно 2 транспортных средства, нет пострадавших, не нанесён ущерб имуществу третьих лиц, оба водителя согласны с обстоятельствами и виной, материальный ущерб не превышает установленного лимита.",
      },
      {
        question: "Имеет ли документ юридическую силу?",
        answer:
          "Да, Европротокол — официально признанный документ в Республике Узбекистан. Он является полным правовым основанием для страховых выплат по ОСАГО и может быть использован в суде.",
      },
      {
        question: "Что нужно для оформления?",
        answer:
          "Водительское удостоверение, техпаспорт транспортного средства, страховой полис ОСАГО, чёткие фотографии места ДТП (не менее 4–6 штук) и фотографии повреждений автомобилей.",
      },
      {
        question: "В течение какого срока нужно предоставить документ в страховую?",
        answer:
          "По закону — в течение 5 рабочих дней с момента ДТП. Не откладывайте оформление, чтобы не пропустить установленный срок.",
      },
    ],
  },
  cta: {
    heading: "Нужна помощь?",
    sub: "Позвоните нам или напишите в Telegram!",
    call: "Позвонить",
    telegram: "Telegram",
    instagram: "Instagram",
  },
};

export const dictionary: Record<Lang, Dictionary> = { uz, ru };
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- lib/dictionary.test.ts`
Expected: PASS, 3 tests.

- [ ] **Step 5: Write the failing contacts test**

Create `lib/contacts.test.ts`:
```ts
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
```

- [ ] **Step 6: Run the test to verify it fails**

Run: `npm test -- lib/contacts.test.ts`
Expected: FAIL — `Cannot find module './contacts'`.

- [ ] **Step 7: Write `lib/contacts.ts`**

```ts
export const CONTACTS = {
  phoneDisplay: "+998 90 000 00 00",
  phoneHref: "tel:+998900000000",
  telegramHandle: "@your_telegram",
  telegramHref: "https://t.me/your_telegram",
  instagramHandle: "@your_instagram",
  instagramHref: "https://instagram.com/your_instagram",
} as const;
```

- [ ] **Step 8: Run the test to verify it passes**

Run: `npm test -- lib/contacts.test.ts`
Expected: PASS, 3 tests.

- [ ] **Step 9: Commit**

```bash
git add lib/dictionary.ts lib/dictionary.test.ts lib/contacts.ts lib/contacts.test.ts
git commit -m "Add uz/ru content dictionary and placeholder contacts"
```

---

### Task 3: `LanguageContext`

**Files:**
- Create: `contexts/LanguageContext.tsx`
- Create: `contexts/LanguageContext.test.tsx`

**Interfaces:**
- Consumes: `Lang`, `Dictionary`, `dictionary` from `@/lib/dictionary` (Task 2).
- Produces:
  - `export function LanguageProvider({ children, initialLang }: { children: React.ReactNode; initialLang?: Lang })`
  - `export function useLanguage(): { lang: Lang; setLang: (lang: Lang) => void; t: Dictionary }`
  - All later components call `useLanguage()` and must be rendered under `<LanguageProvider>`. Tests for later components wrap in `<LanguageProvider initialLang="uz">` (or `"ru"`) to get deterministic language without touching `localStorage`.

- [ ] **Step 1: Write the failing test**

Create `contexts/LanguageContext.test.tsx`:
```tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageProvider, useLanguage } from "./LanguageContext";

function Consumer() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <span data-testid="hero-title">{t.hero.h1a}</span>
      <button onClick={() => setLang("ru")}>switch</button>
    </div>
  );
}

describe("LanguageProvider / useLanguage", () => {
  it("defaults to uz when no initialLang and no stored value", () => {
    render(
      <LanguageProvider>
        <Consumer />
      </LanguageProvider>
    );
    expect(screen.getByTestId("lang")).toHaveTextContent("uz");
    expect(screen.getByTestId("hero-title")).toHaveTextContent("Yevroprotokol");
  });

  it("respects an explicit initialLang", () => {
    render(
      <LanguageProvider initialLang="ru">
        <Consumer />
      </LanguageProvider>
    );
    expect(screen.getByTestId("lang")).toHaveTextContent("ru");
    expect(screen.getByTestId("hero-title")).toHaveTextContent("Европротокол");
  });

  it("setLang updates the language and persists to localStorage", () => {
    render(
      <LanguageProvider>
        <Consumer />
      </LanguageProvider>
    );
    fireEvent.click(screen.getByText("switch"));
    expect(screen.getByTestId("lang")).toHaveTextContent("ru");
    expect(window.localStorage.getItem("europrotocol:lang")).toBe("ru");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- contexts/LanguageContext.test.tsx`
Expected: FAIL — `Cannot find module './LanguageContext'`.

- [ ] **Step 3: Write `contexts/LanguageContext.tsx`**

```tsx
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { dictionary } from "@/lib/dictionary";
import type { Dictionary, Lang } from "@/lib/dictionary";

const STORAGE_KEY = "europrotocol:lang";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
  initialLang,
}: {
  children: ReactNode;
  initialLang?: Lang;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang ?? "uz");

  useEffect(() => {
    if (initialLang) return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "uz" || stored === "ru") {
      setLangState(stored);
    }
    // initialLang is a one-time override read only on mount; intentionally excluded from deps beyond initial render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionary[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- contexts/LanguageContext.test.tsx`
Expected: PASS, 3 tests.

- [ ] **Step 5: Commit**

```bash
git add contexts/LanguageContext.tsx contexts/LanguageContext.test.tsx
git commit -m "Add LanguageContext for uz/ru switching with localStorage persistence"
```

---

### Task 4: `useReducedMotion` Hook

**Files:**
- Create: `hooks/useReducedMotion.ts`
- Create: `hooks/useReducedMotion.test.tsx`

**Interfaces:**
- Consumes: nothing beyond global `window.matchMedia` (mocked in Task 1's `jest.setup.js`; each test in this task overrides that mock locally).
- Produces: `export function useReducedMotion(): boolean` — consumed by `LiquidBackground` (Task 6).

- [ ] **Step 1: Write the failing test**

Create `hooks/useReducedMotion.test.tsx`:
```tsx
import { render, screen } from "@testing-library/react";
import { useReducedMotion } from "./useReducedMotion";

function Probe() {
  const reduced = useReducedMotion();
  return <span data-testid="reduced">{String(reduced)}</span>;
}

function mockMatchMedia(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

describe("useReducedMotion", () => {
  it("returns false when the media query does not match", () => {
    mockMatchMedia(false);
    render(<Probe />);
    expect(screen.getByTestId("reduced")).toHaveTextContent("false");
  });

  it("returns true when the media query matches", () => {
    mockMatchMedia(true);
    render(<Probe />);
    expect(screen.getByTestId("reduced")).toHaveTextContent("true");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- hooks/useReducedMotion.test.tsx`
Expected: FAIL — `Cannot find module './useReducedMotion'`.

- [ ] **Step 3: Write `hooks/useReducedMotion.ts`**

```ts
"use client";

import { useEffect, useState } from "react";

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);

    const handler = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener("change", handler);
    return () => query.removeEventListener("change", handler);
  }, []);

  return reduced;
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- hooks/useReducedMotion.test.tsx`
Expected: PASS, 2 tests.

- [ ] **Step 5: Commit**

```bash
git add hooks/useReducedMotion.ts hooks/useReducedMotion.test.tsx
git commit -m "Add useReducedMotion hook for prefers-reduced-motion support"
```

---

### Task 5: UI Primitives — `GlassCard` + `AnimatedSection`

**Files:**
- Create: `components/GlassCard.tsx`
- Create: `components/GlassCard.test.tsx`
- Create: `components/AnimatedSection.tsx`
- Create: `components/AnimatedSection.test.tsx`

**Interfaces:**
- Consumes: `framer-motion`'s `motion` (AnimatedSection only); nothing else.
- Produces:
  - `export function GlassCard({ children, className, hoverable }: { children: React.ReactNode; className?: string; hoverable?: boolean })` — renders a `div` with `data-testid="glass-card"`.
  - `export function AnimatedSection({ children, className, id }: { children: React.ReactNode; className?: string; id?: string })` — renders a `motion.section`.
  - Consumed by every section component in Tasks 6, 7 (Header does not use these), 9, 10, 11, 12.

- [ ] **Step 1: Write the failing GlassCard test**

Create `components/GlassCard.test.tsx`:
```tsx
import { render, screen } from "@testing-library/react";
import { GlassCard } from "./GlassCard";

describe("GlassCard", () => {
  it("renders children", () => {
    render(<GlassCard>hello</GlassCard>);
    expect(screen.getByText("hello")).toBeInTheDocument();
  });

  it("applies hover classes only when hoverable is true", () => {
    render(<GlassCard hoverable>content</GlassCard>);
    expect(screen.getByTestId("glass-card").className).toContain("hover:scale-[1.02]");
  });

  it("does not apply hover classes by default", () => {
    render(<GlassCard>content</GlassCard>);
    expect(screen.getByTestId("glass-card").className).not.toContain("hover:scale-[1.02]");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- components/GlassCard.test.tsx`
Expected: FAIL — `Cannot find module './GlassCard'`.

- [ ] **Step 3: Write `components/GlassCard.tsx`**

```tsx
import type { ReactNode } from "react";

export function GlassCard({
  children,
  className = "",
  hoverable = false,
}: {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
}) {
  const hoverClasses = hoverable
    ? "transition-transform duration-300 hover:scale-[1.02] hover:border-blue-300/40 hover:shadow-blue-400/20"
    : "";

  return (
    <div
      data-testid="glass-card"
      className={`rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-blue-900/5 p-4 sm:p-6 ${hoverClasses} ${className}`}
    >
      {children}
    </div>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- components/GlassCard.test.tsx`
Expected: PASS, 3 tests.

- [ ] **Step 5: Write the failing AnimatedSection test**

Create `components/AnimatedSection.test.tsx`:
```tsx
import { render, screen } from "@testing-library/react";
import { AnimatedSection } from "./AnimatedSection";

describe("AnimatedSection", () => {
  it("renders children inside a section with the given id", () => {
    render(
      <AnimatedSection id="conditions" className="px-4">
        <p>content</p>
      </AnimatedSection>
    );
    const section = screen.getByText("content").closest("section");
    expect(section).toHaveAttribute("id", "conditions");
  });
});
```

- [ ] **Step 6: Run the test to verify it fails**

Run: `npm test -- components/AnimatedSection.test.tsx`
Expected: FAIL — `Cannot find module './AnimatedSection'`.

- [ ] **Step 7: Write `components/AnimatedSection.tsx`**

```tsx
"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function AnimatedSection({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
```

- [ ] **Step 8: Run the test to verify it passes**

Run: `npm test -- components/AnimatedSection.test.tsx`
Expected: PASS, 1 test. (The `IntersectionObserver` mock from `jest.setup.js` in Task 1 is what makes this render without crashing.)

- [ ] **Step 9: Commit**

```bash
git add components/GlassCard.tsx components/GlassCard.test.tsx components/AnimatedSection.tsx components/AnimatedSection.test.tsx
git commit -m "Add GlassCard and AnimatedSection UI primitives"
```

---

### Task 6: `LiquidBackground`

**Files:**
- Create: `components/LiquidBackground.tsx`
- Create: `components/LiquidBackground.test.tsx`

**Interfaces:**
- Consumes: `useReducedMotion` from `@/hooks/useReducedMotion` (Task 4).
- Produces: `export function LiquidBackground()` — no props. Rendered once in `app/page.tsx` (Task 13).

- [ ] **Step 1: Write the failing test**

Create `components/LiquidBackground.test.tsx`:
```tsx
import { render, screen } from "@testing-library/react";
import { LiquidBackground } from "./LiquidBackground";

describe("LiquidBackground", () => {
  it("renders as a decorative, non-interactive background with 4 blobs", () => {
    render(<LiquidBackground />);
    const background = screen.getByTestId("liquid-background");
    expect(background).toHaveAttribute("aria-hidden", "true");
    expect(screen.getAllByTestId("liquid-blob")).toHaveLength(4);
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- components/LiquidBackground.test.tsx`
Expected: FAIL — `Cannot find module './LiquidBackground'`.

- [ ] **Step 3: Write `components/LiquidBackground.tsx`**

```tsx
"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const BLOBS = [
  {
    className:
      "top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-gradient-to-br from-blue-400/40 via-blue-200/30 to-white/10",
    duration: 22,
    delay: 0,
  },
  {
    className:
      "top-[20%] right-[-15%] w-[50vw] h-[50vw] bg-gradient-to-br from-sky-300/30 via-blue-500/20 to-white/10 hidden sm:block",
    duration: 26,
    delay: 2,
  },
  {
    className:
      "bottom-[-15%] left-[10%] w-[45vw] h-[45vw] bg-gradient-to-tr from-blue-600/30 via-sky-300/20 to-white/10",
    duration: 30,
    delay: 4,
  },
  {
    className:
      "bottom-[5%] right-[5%] w-[35vw] h-[35vw] bg-gradient-to-tl from-blue-300/30 via-white/20 to-blue-100/10 hidden sm:block",
    duration: 20,
    delay: 1,
  },
];

export function LiquidBackground() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      data-testid="liquid-background"
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-white"
    >
      {BLOBS.map((blob, i) => (
        <motion.div
          key={i}
          data-testid="liquid-blob"
          className={`absolute rounded-full blur-3xl ${blob.className}`}
          animate={
            reducedMotion
              ? undefined
              : {
                  x: [0, 40, -30, 0],
                  y: [0, -30, 20, 0],
                  scale: [1, 1.1, 0.95, 1],
                }
          }
          transition={{
            duration: blob.duration,
            delay: blob.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- components/LiquidBackground.test.tsx`
Expected: PASS, 1 test.

- [ ] **Step 5: Commit**

```bash
git add components/LiquidBackground.tsx components/LiquidBackground.test.tsx
git commit -m "Add animated LiquidBackground with reduced-motion support"
```

---

### Task 7: `Header`

**Files:**
- Create: `components/Header.tsx`
- Create: `components/Header.test.tsx`

**Interfaces:**
- Consumes: `useLanguage` from `@/contexts/LanguageContext` (Task 3).
- Produces: `export function Header()` — no props, must be rendered under `LanguageProvider`.

- [ ] **Step 1: Write the failing test**

Create `components/Header.test.tsx`:
```tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Header } from "./Header";

describe("Header", () => {
  it("shows UZ as active by default and switches to RU on click", () => {
    render(
      <LanguageProvider initialLang="uz">
        <Header />
      </LanguageProvider>
    );

    const uzButton = screen.getByRole("button", { name: "UZ" });
    const ruButton = screen.getByRole("button", { name: "RU" });

    expect(uzButton).toHaveAttribute("aria-pressed", "true");
    expect(ruButton).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(ruButton);

    expect(uzButton).toHaveAttribute("aria-pressed", "false");
    expect(ruButton).toHaveAttribute("aria-pressed", "true");
  });

  it("renders the site title", () => {
    render(
      <LanguageProvider initialLang="uz">
        <Header />
      </LanguageProvider>
    );
    expect(screen.getByText("Europrotocol")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- components/Header.test.tsx`
Expected: FAIL — `Cannot find module './Header'`.

- [ ] **Step 3: Write `components/Header.tsx`**

```tsx
"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Header() {
  const { lang, setLang } = useLanguage();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-white/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <span className="text-lg font-bold text-blue-900 sm:text-xl">Europrotocol</span>

        <div
          role="group"
          aria-label="Language"
          className="flex items-center gap-1 rounded-full border border-white/30 bg-white/50 p-1 text-sm font-medium"
        >
          <Globe className="mx-1 h-4 w-4 text-blue-700" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setLang("uz")}
            aria-pressed={lang === "uz"}
            className={`rounded-full px-3 py-1 transition-colors ${
              lang === "uz" ? "bg-blue-600 text-white" : "text-blue-800"
            }`}
          >
            UZ
          </button>
          <button
            type="button"
            onClick={() => setLang("ru")}
            aria-pressed={lang === "ru"}
            className={`rounded-full px-3 py-1 transition-colors ${
              lang === "ru" ? "bg-blue-600 text-white" : "text-blue-800"
            }`}
          >
            RU
          </button>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- components/Header.test.tsx`
Expected: PASS, 2 tests.

- [ ] **Step 5: Commit**

```bash
git add components/Header.tsx components/Header.test.tsx
git commit -m "Add Header with UZ/RU language toggle"
```

---

### Task 8: `Hero`

**Files:**
- Create: `components/Hero.tsx`
- Create: `components/Hero.test.tsx`

**Interfaces:**
- Consumes: `useLanguage` from `@/contexts/LanguageContext` (Task 3).
- Produces: `export function Hero()` — no props, rendered under `LanguageProvider`.

- [ ] **Step 1: Write the failing test**

Create `components/Hero.test.tsx`:
```tsx
import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders uz hero content", () => {
    render(
      <LanguageProvider initialLang="uz">
        <Hero />
      </LanguageProvider>
    );
    expect(screen.getByText("Yevroprotokol")).toBeInTheDocument();
    expect(screen.getByText("Qanday ishlaydi?")).toBeInTheDocument();
  });

  it("renders ru hero content", () => {
    render(
      <LanguageProvider initialLang="ru">
        <Hero />
      </LanguageProvider>
    );
    expect(screen.getByText("Европротокол")).toBeInTheDocument();
    expect(screen.getByText("Как работает?")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- components/Hero.test.tsx`
Expected: FAIL — `Cannot find module './Hero'`.

- [ ] **Step 3: Write `components/Hero.tsx`**

```tsx
"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-4 pt-24 text-center sm:px-6">
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        <span className="rounded-full border border-white/30 bg-white/30 px-3 py-1 text-xs font-semibold text-blue-800 backdrop-blur-md sm:text-sm">
          {t.hero.badge1}
        </span>
        <span className="rounded-full border border-white/30 bg-white/30 px-3 py-1 text-xs font-semibold text-blue-800 backdrop-blur-md sm:text-sm">
          {t.hero.badge2}
        </span>
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-4xl font-extrabold tracking-tight text-blue-950 sm:text-5xl md:text-6xl"
      >
        {t.hero.h1a}
        <br />
        <span className="text-blue-600">{t.hero.h1b}</span>
      </motion.h1>

      <p className="mt-4 max-w-xl text-base text-blue-800/80 sm:text-lg">{t.hero.sub}</p>

      <a
        href="#how-it-works"
        className="mt-8 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-transform hover:scale-105 sm:text-base"
      >
        {t.hero.cta}
      </a>
    </section>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- components/Hero.test.tsx`
Expected: PASS, 2 tests.

- [ ] **Step 5: Commit**

```bash
git add components/Hero.tsx components/Hero.test.tsx
git commit -m "Add Hero section"
```

---

### Task 9: `ConditionsSection`

**Files:**
- Create: `components/ConditionsSection.tsx`
- Create: `components/ConditionsSection.test.tsx`

**Interfaces:**
- Consumes: `useLanguage` (Task 3), `GlassCard` (Task 5), `AnimatedSection` (Task 5).
- Produces: `export function ConditionsSection()` — no props.

- [ ] **Step 1: Write the failing test**

Create `components/ConditionsSection.test.tsx`:
```tsx
import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ConditionsSection } from "./ConditionsSection";

describe("ConditionsSection", () => {
  it("renders all 7 uz conditions plus the warning", () => {
    render(
      <LanguageProvider initialLang="uz">
        <ConditionsSection />
      </LanguageProvider>
    );
    expect(screen.getAllByTestId("glass-card")).toHaveLength(7);
    expect(screen.getByText("Diqqat:")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Faqat 2 ta avtomobil ishtirok etgan, uchinchi tomon mulkiga zarar yetkazilmagan"
      )
    ).toBeInTheDocument();
  });

  it("renders all 7 ru conditions plus the warning", () => {
    render(
      <LanguageProvider initialLang="ru">
        <ConditionsSection />
      </LanguageProvider>
    );
    expect(screen.getAllByTestId("glass-card")).toHaveLength(7);
    expect(screen.getByText("Внимание:")).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- components/ConditionsSection.test.tsx`
Expected: FAIL — `Cannot find module './ConditionsSection'`.

- [ ] **Step 3: Write `components/ConditionsSection.tsx`**

```tsx
"use client";

import { CheckCircle2, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { GlassCard } from "./GlassCard";
import { AnimatedSection } from "./AnimatedSection";

export function ConditionsSection() {
  const { t } = useLanguage();
  const { conditions } = t;

  return (
    <AnimatedSection id="conditions" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            {conditions.tag}
          </span>
          <h2 className="mt-2 text-3xl font-bold text-blue-950 sm:text-4xl">{conditions.heading}</h2>
          <p className="mt-3 text-blue-800/70">{conditions.cardTitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {conditions.items.map((item, i) => (
            <GlassCard key={i} hoverable className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600" aria-hidden="true" />
              <p className="text-sm text-blue-900 sm:text-base">{item}</p>
            </GlassCard>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-300/40 bg-amber-50/60 p-4 backdrop-blur-md sm:p-6">
          <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600" aria-hidden="true" />
          <p className="text-sm text-amber-900 sm:text-base">
            <strong>{conditions.warningBold}</strong> {conditions.warning}
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- components/ConditionsSection.test.tsx`
Expected: PASS, 2 tests.

- [ ] **Step 5: Commit**

```bash
git add components/ConditionsSection.tsx components/ConditionsSection.test.tsx
git commit -m "Add ConditionsSection with responsive grid of eligibility cards"
```

---

### Task 10: `StepsSection`

**Files:**
- Create: `components/StepsSection.tsx`
- Create: `components/StepsSection.test.tsx`

**Interfaces:**
- Consumes: `useLanguage` (Task 3), `GlassCard` (Task 5), `AnimatedSection` (Task 5).
- Produces: `export function StepsSection()` — no props.

- [ ] **Step 1: Write the failing test**

Create `components/StepsSection.test.tsx`:
```tsx
import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { StepsSection } from "./StepsSection";

describe("StepsSection", () => {
  it("renders the 4 ru steps in order", () => {
    render(
      <LanguageProvider initialLang="ru">
        <StepsSection />
      </LanguageProvider>
    );
    const headings = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(headings).toEqual([
      "Выезд на место",
      "Нарколог. освидетельствование",
      "Оценка ущерба",
      "Подача в страховую",
    ]);
  });

  it("renders the 4 uz steps in order", () => {
    render(
      <LanguageProvider initialLang="uz">
        <StepsSection />
      </LanguageProvider>
    );
    const headings = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(headings).toEqual([
      "Hodisa joyiga borish",
      "Narkologik tekshiruv",
      "Zararni baholash",
      "Sug'urtaga topshirish",
    ]);
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- components/StepsSection.test.tsx`
Expected: FAIL — `Cannot find module './StepsSection'`.

- [ ] **Step 3: Write `components/StepsSection.tsx`**

```tsx
"use client";

import { MapPin, Stethoscope, ClipboardCheck, FileCheck2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { GlassCard } from "./GlassCard";
import { AnimatedSection } from "./AnimatedSection";

const STEP_ICONS = [MapPin, Stethoscope, ClipboardCheck, FileCheck2];

export function StepsSection() {
  const { t } = useLanguage();
  const { services } = t;

  return (
    <AnimatedSection id="how-it-works" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold text-blue-950 sm:text-4xl">
          {services.stepsHeading}
        </h2>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:gap-6">
          {services.steps.map((step, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <GlassCard
                key={i}
                className="flex flex-1 items-start gap-4 lg:flex-col lg:items-center lg:text-center"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-blue-500">{`0${i + 1}`}</div>
                  <h3 className="mt-1 font-semibold text-blue-950">{step.title}</h3>
                  <p className="mt-1 text-sm text-blue-800/70">{step.desc}</p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- components/StepsSection.test.tsx`
Expected: PASS, 2 tests.

- [ ] **Step 5: Commit**

```bash
git add components/StepsSection.tsx components/StepsSection.test.tsx
git commit -m "Add StepsSection with mobile-stacked / desktop-row timeline"
```

---

### Task 11: `FaqSection`

**Files:**
- Create: `components/FaqSection.tsx`
- Create: `components/FaqSection.test.tsx`

**Interfaces:**
- Consumes: `useLanguage` (Task 3), `GlassCard` (Task 5), `AnimatedSection` (Task 5).
- Produces: `export function FaqSection()` — no props.

- [ ] **Step 1: Write the failing test**

Create `components/FaqSection.test.tsx`:
```tsx
import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { FaqSection } from "./FaqSection";

describe("FaqSection", () => {
  it("renders 5 uz questions with answers collapsed by default", () => {
    render(
      <LanguageProvider initialLang="uz">
        <FaqSection />
      </LanguageProvider>
    );
    expect(screen.getAllByRole("button")).toHaveLength(5);
    expect(screen.queryByText(/Ushbu tizim O'zbekistonda/)).not.toBeInTheDocument();
  });

  it("expands and collapses an answer on click", () => {
    render(
      <LanguageProvider initialLang="uz">
        <FaqSection />
      </LanguageProvider>
    );
    const firstQuestion = screen.getByText("Yevroprotokol nima?");
    fireEvent.click(firstQuestion);
    expect(screen.getByText(/Ushbu tizim O'zbekistonda/)).toBeInTheDocument();

    fireEvent.click(firstQuestion);
    expect(screen.queryByText(/Ushbu tizim O'zbekistonda/)).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- components/FaqSection.test.tsx`
Expected: FAIL — `Cannot find module './FaqSection'`.

- [ ] **Step 3: Write `components/FaqSection.tsx`**

```tsx
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { GlassCard } from "./GlassCard";
import { AnimatedSection } from "./AnimatedSection";

export function FaqSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <AnimatedSection id="faq" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-bold text-blue-950 sm:text-4xl">{t.faq.heading}</h2>

        <div className="mt-8 flex flex-col gap-3">
          {t.faq.items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <GlassCard key={i} className="p-0">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left sm:p-6"
                >
                  <span className="font-semibold text-blue-950">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 flex-shrink-0 text-blue-600 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="px-4 pb-4 text-sm text-blue-800/80 sm:px-6 sm:pb-6 sm:text-base">
                    {item.answer}
                  </p>
                )}
              </GlassCard>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- components/FaqSection.test.tsx`
Expected: PASS, 2 tests.

- [ ] **Step 5: Commit**

```bash
git add components/FaqSection.tsx components/FaqSection.test.tsx
git commit -m "Add FaqSection accordion"
```

---

### Task 12: `ContactsSection`

**Files:**
- Create: `components/ContactsSection.tsx`
- Create: `components/ContactsSection.test.tsx`

**Interfaces:**
- Consumes: `useLanguage` (Task 3), `AnimatedSection` (Task 5), `CONTACTS` from `@/lib/contacts` (Task 2).
- Produces: `export function ContactsSection()` — no props.

- [ ] **Step 1: Write the failing test**

Create `components/ContactsSection.test.tsx`:
```tsx
import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ContactsSection } from "./ContactsSection";
import { CONTACTS } from "@/lib/contacts";

describe("ContactsSection", () => {
  it("renders phone, telegram, and instagram links with correct hrefs", () => {
    render(
      <LanguageProvider initialLang="uz">
        <ContactsSection />
      </LanguageProvider>
    );

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(3);

    const hrefs = links.map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual([CONTACTS.phoneHref, CONTACTS.telegramHref, CONTACTS.instagramHref]);
  });

  it("opens telegram and instagram in a new tab, but not the phone link", () => {
    render(
      <LanguageProvider initialLang="uz">
        <ContactsSection />
      </LanguageProvider>
    );
    const links = screen.getAllByRole("link");
    expect(links[0]).not.toHaveAttribute("target");
    expect(links[1]).toHaveAttribute("target", "_blank");
    expect(links[2]).toHaveAttribute("target", "_blank");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- components/ContactsSection.test.tsx`
Expected: FAIL — `Cannot find module './ContactsSection'`.

- [ ] **Step 3: Write `components/ContactsSection.tsx`**

Note: the installed `lucide-react` version (Task 1's scaffold resolved `^1.25.0`) dropped brand/logo icons entirely, including `Instagram` — verify with `node -e "console.log('Instagram' in require('lucide-react'))"` before assuming it exists. Use `Camera` instead (the standard semantic stand-in for Instagram when a brand icon isn't available — not `Heart` or another unrelated icon, which would confuse users clicking what they expect to be a photo-sharing link).

```tsx
"use client";

import { Phone, Send, Camera } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { CONTACTS } from "@/lib/contacts";
import { AnimatedSection } from "./AnimatedSection";

export function ContactsSection() {
  const { t } = useLanguage();

  return (
    <AnimatedSection id="contact" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold text-blue-950 sm:text-4xl">{t.cta.heading}</h2>
        <p className="mt-3 text-blue-800/70">{t.cta.sub}</p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <a
            href={CONTACTS.phoneHref}
            className="flex min-h-[64px] flex-1 items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 font-semibold text-blue-950 backdrop-blur-xl shadow-lg shadow-blue-900/5 transition-transform hover:scale-[1.03] hover:border-blue-300/40 hover:shadow-blue-400/20 sm:p-6"
          >
            <Phone className="h-5 w-5 text-blue-600" aria-hidden="true" />
            {t.cta.call}
          </a>
          <a
            href={CONTACTS.telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[64px] flex-1 items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 font-semibold text-blue-950 backdrop-blur-xl shadow-lg shadow-blue-900/5 transition-transform hover:scale-[1.03] hover:border-blue-300/40 hover:shadow-blue-400/20 sm:p-6"
          >
            <Send className="h-5 w-5 text-blue-600" aria-hidden="true" />
            {t.cta.telegram}
          </a>
          <a
            href={CONTACTS.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[64px] flex-1 items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 font-semibold text-blue-950 backdrop-blur-xl shadow-lg shadow-blue-900/5 transition-transform hover:scale-[1.03] hover:border-blue-300/40 hover:shadow-blue-400/20 sm:p-6"
          >
            <Camera className="h-5 w-5 text-blue-600" aria-hidden="true" />
            {t.cta.instagram}
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- components/ContactsSection.test.tsx`
Expected: PASS, 2 tests.

- [ ] **Step 5: Commit**

```bash
git add components/ContactsSection.tsx components/ContactsSection.test.tsx
git commit -m "Add ContactsSection with tappable phone/telegram/instagram buttons"
```

---

### Task 13: Composition — `layout.tsx` + `page.tsx` + `globals.css`

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`
- Create: `app/page.test.tsx`

**Interfaces:**
- Consumes: `LanguageProvider` (Task 3), `Header` (Task 7), `Hero` (Task 8), `LiquidBackground` (Task 6), `ConditionsSection` (Task 9), `StepsSection` (Task 10), `FaqSection` (Task 11), `ContactsSection` (Task 12).
- Produces: the final composed page. Nothing downstream depends on this task except the browser.

- [ ] **Step 1: Write the failing integration test**

Create `app/page.test.tsx`:
```tsx
import { render, screen } from "@testing-library/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Home from "./page";

describe("Home page composition", () => {
  it("renders all sections with their headings", () => {
    render(
      <LanguageProvider initialLang="uz">
        <Home />
      </LanguageProvider>
    );

    expect(screen.getByTestId("liquid-background")).toBeInTheDocument();
    expect(screen.getByText("Europrotocol")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Yevroprotokol");
    expect(screen.getByRole("heading", { name: "Yevroprotokol Shartlari" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Qanday Ishlaydi?" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Ko'p So'raladigan Savollar" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Yordam kerakmi?" })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- app/page.test.tsx`
Expected: FAIL — the default `create-next-app` boilerplate page does not contain this content (mismatched text/roles).

- [ ] **Step 3: Rewrite `app/page.tsx`**

```tsx
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LiquidBackground } from "@/components/LiquidBackground";
import { ConditionsSection } from "@/components/ConditionsSection";
import { StepsSection } from "@/components/StepsSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactsSection } from "@/components/ContactsSection";

export default function Home() {
  return (
    <>
      <LiquidBackground />
      <Header />
      <main className="relative">
        <Hero />
        <ConditionsSection />
        <StepsSection />
        <FaqSection />
        <ContactsSection />
      </main>
    </>
  );
}
```

- [ ] **Step 4: Rewrite `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Europrotocol — DTP bez GAI / ДТП без ГАИ",
  description:
    "Yevroprotokol / Европротокол haqida: O'zbekistonda qo'llash shartlari va bosqichlari. Educational only.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uz">
      <body className={`${inter.className} bg-white text-blue-950 antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 5: Update `app/globals.css`**

Note: the actual scaffold (Task 1) generated Tailwind v4's CSS-based config — `app/globals.css` starts with `@import "tailwindcss";` followed by a `:root`/`@theme inline` block, not the `@tailwind base/components/utilities` directives the plan originally assumed. Keep all of that generated content as-is (do not remove or restructure it — we use no custom theme tokens) and append at the end of the file:
```css
html {
  scroll-behavior: smooth;
}

body {
  overflow-x: hidden;
}
```

- [ ] **Step 6: Run the test to verify it passes**

Run: `npm test -- app/page.test.tsx`
Expected: PASS, 1 test.

- [ ] **Step 7: Run the full test suite**

Run: `npm test`
Expected: all test suites from Tasks 1–13 PASS.

- [ ] **Step 8: Commit**

```bash
git add app/layout.tsx app/page.tsx app/globals.css app/page.test.tsx
git commit -m "Compose full landing page in app/page.tsx and app/layout.tsx"
```

---

### Task 14: Build & Manual Responsive Verification

**Files:** none created/modified — verification only.

**Interfaces:** none (terminal task).

- [ ] **Step 1: Run a production build**

Run: `npm run build`
Expected: build completes with no TypeScript or ESLint errors, all routes compile (`/`).

- [ ] **Step 2: Run the full test suite once more against the built code**

Run: `npm test`
Expected: all suites still PASS (14 test files: sanity, dictionary, contacts, LanguageContext, useReducedMotion, GlassCard, AnimatedSection, LiquidBackground, Header, Hero, ConditionsSection, StepsSection, FaqSection, ContactsSection, page).

- [ ] **Step 3: Start the dev server**

Run: `npm run dev` (leave running in background)
Expected: server starts on `http://localhost:3000`.

- [ ] **Step 4: Manual responsive smoke test — mobile (375px)**

Open `http://localhost:3000` in a browser, set viewport width to 375px (e.g. Chrome DevTools device toolbar). Confirm:
- Header stays compact: title + UZ/RU pill fit on one line without wrapping or overflow.
- ConditionsSection cards render in a single column (`grid-cols-1`).
- StepsSection cards stack vertically (`flex-col`), each full-width.
- ContactsSection buttons stack vertically and each is at least 64px tall (easily tappable).
- No horizontal scrollbar appears anywhere on the page.

- [ ] **Step 5: Manual responsive smoke test — tablet (768px)**

Set viewport width to 768px. Confirm:
- ConditionsSection switches to a 2-column grid (`sm:grid-cols-2`).
- StepsSection still stacks vertically (row layout only kicks in at `lg:` / 1024px).
- ContactsSection buttons switch to a horizontal row (`sm:flex-row`).

- [ ] **Step 6: Manual responsive smoke test — desktop (1280px)**

Set viewport width to 1280px. Confirm:
- ConditionsSection shows a 3-column grid (`lg:grid-cols-3`).
- StepsSection shows all 4 steps in a horizontal row (`lg:flex-row`).
- LiquidBackground shows all 4 blobs (2 of them are `hidden` below the `sm:` breakpoint, so this is the first width where all 4 are visible).
- Hovering a condition card scales it slightly and brightens its border; hovering a contact button does the same.

- [ ] **Step 7: Verify reduced-motion respect**

In Chrome DevTools, open the Rendering tab and emulate `prefers-reduced-motion: reduce`. Reload the page. Confirm the background blobs are static (no drifting motion) while the rest of the page still renders normally.

- [ ] **Step 8: Stop the dev server**

Stop the background `npm run dev` process.

- [ ] **Step 9: Commit any final fixes**

If any manual check in Steps 4–7 revealed a layout bug, fix it in the relevant component file, re-run `npm test` and `npm run build` to confirm nothing broke, then:
```bash
git add -A
git commit -m "Fix responsive/reduced-motion issues found in manual verification"
```
If no issues were found, no commit is needed for this task.
