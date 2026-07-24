# KPS Raipur MUN — Landing Page Implementation Plan

**Goal:** One landing page that makes Model United Nations at Krishna Public School, Raipur look serious, prestigious, and worth attending/joining — built with clean semantics, a proper design system, and a stack you can ship fast in.

---

## 1. Stack Decision

**Recommended: Next.js 14 (App Router) + TypeScript + Tailwind CSS**

Why, given your constraints:
- It's a single landing page but you'll likely reuse it as a template for future events (Founders' Day, TMAA-style microsites) — Next gives you that without extra setup cost.
- App Router lets you keep everything server-rendered (fast, good SEO) with zero client JS unless a section truly needs it (countdown timer, mobile nav).
- TypeScript catches prop mistakes in a way that matters once you start reusing components (`<StatCard>`, `<CommitteeCard>`, etc.).
- Tailwind lets you drop in your saved gradient palettes directly as design tokens instead of hunting through CSS files.

If you want zero build step: plain semantic HTML5 + CSS custom properties + a sprinkle of vanilla JS works identically for a single static page — the section plan and semantics below apply unchanged. Only the component/folder structure section (Part 6) is Next-specific.

---

## 2. Design Language for a MUN Site

MUN sites need to read as **institutional + global + a little formal**, not like a typical school club page. Visual cues that signal this:

- **Color:** UN-adjacent palette — deep blue / navy as primary, gold or bronze as accent, off-white/paper background. Avoid playful gradients (pink-purple SaaS gradients) — instead use subtle navy→indigo or navy→charcoal gradients, used sparingly (hero background, section dividers), not everywhere.
- **Typography:** A serif or slab-serif for headings (signals "formal proceedings," think conference/summit branding) paired with a clean sans-serif for body text. Avoid rounded/friendly fonts.
- **Imagery/motifs:** flags, gavel, podium, delegate placards, world map/globe line art, laurel or seal-style emblem for the committee/school crest.
- **Motion:** minimal — fade/slide-in on scroll is enough. No bouncy animations; MUN audiences (parents, delegates, sponsors) read this as unserious.
- **Density:** MUN sites carry more text/data than a typical landing page (committees, agenda, dates) — plan for structured data blocks (tables/cards), not just big hero statements.

---

## 3. Information Architecture — Sections (in order)

1. **Header / Nav** — sticky, transparent-over-hero → solid on scroll. Logo/emblem + school name + MUN edition (e.g., "KPSMUN 2026"), nav links (About, Committees, Agenda, Register, Contact), CTA button ("Register Now").
2. **Hero** — MUN edition name, tagline, date + venue, primary CTA ("Register") + secondary CTA ("Download Brochure"). Background: subtle navy gradient or globe/flag motif. Optional: live countdown to the event.
3. **About MUN / About This Edition** — 2–3 short paragraphs: what MUN is (for first-timers/parents) + what makes this edition specific (theme, expected delegate count, past editions if any).
4. **Why Attend / Highlights** — 3–4 stat or highlight cards: delegates expected, committees, awards, guest speakers/EB experience. Good place for a stat-card grid.
5. **Committees** — grid/list of committees (e.g., UNSC, UNHRC, DISEC, Lok Sabha, Press Corps) each with name, brief agenda line, level (Beginner/Intermediate/Advanced). This is usually the most content-heavy section — use cards with consistent structure.
6. **Agenda / Schedule** — timeline or table: Day 1/Day 2 committee sessions, opening ceremony, closing ceremony timings.
7. **Organizing Team / Secretariat** (optional but adds credibility) — Secretary-General, Deputy SG, USGs — name, role, photo.
8. **Registration** — how to register, fees (delegate/individual/school), deadline, link/button to Google Form or a `/register` route.
9. **Sponsors / Past Editions / Gallery** (optional) — logos or photos, builds trust for first edition or repeat.
10. **FAQ** — allotment process, dress code, eligibility, what to bring.
11. **Contact / Footer** — school name & address (Krishna Public School, Raipur), email, social links, secretariat contact, copyright.

You don't need all 11 for v1 — sections 1–3, 5, 6, 8, 11 are the non-negotiable minimum for a page that reads as "complete."

---

## 4. Semantic HTML Structure (applies regardless of stack)

```html
<body>
  <header> <!-- sticky nav --> </header>

  <main>
    <section id="hero" aria-label="Introduction"> ... </section>

    <section id="about" aria-labelledby="about-heading">
      <h2 id="about-heading">About KPSMUN</h2>
    </section>

    <section id="highlights" aria-label="Event highlights"> ... </section>

    <section id="committees" aria-labelledby="committees-heading">
      <h2 id="committees-heading">Committees</h2>
      <ul> <!-- one <li> per committee, not <div> soup --> </ul>
    </section>

    <section id="agenda" aria-labelledby="agenda-heading">
      <h2 id="agenda-heading">Schedule</h2>
      <table> <!-- real <table> for the timetable, not divs --> </table>
    </section>

    <section id="register" aria-labelledby="register-heading"> ... </section>

    <section id="faq" aria-labelledby="faq-heading">
      <!-- use <details>/<summary> for accordion, works without JS -->
    </section>
  </main>

  <footer> ... </footer>
</body>
```

Rules to hold yourself to:
- One `<h1>` per page (hero title). Every section gets exactly one heading (`h2`), sub-items `h3`.
- Nav is a `<nav>` with a real `<ul>/<li>` list of links.
- Schedule is a real `<table>` (with `<caption>`, `<th scope="col">`) — screen readers and SEO both benefit; don't fake tables with flexbox divs.
- Committee list is a `<ul>`/`<li>`, not a bare `<div>` grid — grids are still lists semantically.
- FAQ uses native `<details>/<summary>` — free accordion behavior, no JS, accessible by default.
- All images (crest, sponsor logos, delegate photos) get meaningful `alt` text — not `alt="image"`.
- CTA buttons are real `<button>` or `<a>` elements, never `<div onclick>`.
- Use `<time datetime="2026-09-12">` for event dates so it's machine-readable.

---

## 5. Design Tokens (starting point — swap in your saved gradients)

```css
:root {
  --color-navy-950: #0a0f1f;
  --color-navy-800: #12203f;
  --color-navy-600: #1e3a6e;
  --color-gold-500: #c9a24b;
  --color-paper-50: #f8f6f1;
  --color-ink-900: #16181d;

  --font-heading: "Playfair Display", "Georgia", serif;
  --font-body: "Inter", system-ui, sans-serif;

  --gradient-hero: linear-gradient(135deg, var(--color-navy-950), var(--color-navy-600));
  --radius-card: 12px;
  --shadow-card: 0 4px 24px rgba(10,15,31,0.08);
}
```

Treat this as a starting palette, not a mandate — drop in your own saved gradient set here as long as it stays in the navy/gold/paper family rather than bright SaaS gradients.

---

## 6. Next.js Project Structure (if you go that route)

```
kpsmun/
├── app/
│   ├── layout.tsx        # fonts, metadata, header/footer shell
│   ├── page.tsx          # assembles all sections in order
│   └── globals.css       # design tokens + Tailwind base
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Highlights.tsx
│   │   ├── Committees.tsx
│   │   ├── Agenda.tsx
│   │   ├── Register.tsx
│   │   └── FAQ.tsx
│   └── ui/
│       ├── StatCard.tsx
│       ├── CommitteeCard.tsx
│       └── Countdown.tsx   # only client component ("use client")
├── data/
│   ├── committees.ts     # typed array of committee data
│   └── schedule.ts
├── public/
│   ├── crest.svg
│   └── sponsors/
└── lib/
    └── types.ts          # Committee, ScheduleItem interfaces
```

Keep `data/committees.ts` and `data/schedule.ts` as typed content files — this means updating committee names/agenda later is a data edit, not a JSX edit:

```ts
export interface Committee {
  code: string;        // "UNSC"
  name: string;
  agenda: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}
```

---

## 7. Performance & SEO Checklist

- `next/image` (or plain `<img loading="lazy">` outside Next) for all photos except the hero's first paint image.
- Proper `<meta>` title/description + Open Graph tags so a shared WhatsApp/Instagram link shows the crest + tagline as a card.
- `metadata` export in `layout.tsx` (Next) with title like "KPSMUN 2026 | Krishna Public School, Raipur".
- One `sitemap.xml`/`robots.txt` even for a single page — helps it get indexed under the school's name.
- Lighthouse target before calling it done: 90+ on Performance, 100 on Accessibility, 100 on SEO.

---

## 8. Build Order (so you're never stuck on a blank page)

1. Lock content first: committee list, dates, venue, fees, FAQ copy — even placeholder text, so components aren't built against guesses.
2. Design tokens + fonts + global layout (header/footer shell).
3. Hero section (this sets the tone for everything after it).
4. About + Highlights (low-complexity, builds momentum).
5. Committees grid (most content-heavy — do this once data shape is settled).
6. Agenda table.
7. Registration CTA/section (link to a Google Form is fine for v1; a real form can come later).
8. FAQ accordion.
9. Footer + meta/SEO pass.
10. Accessibility + Lighthouse pass, then mobile-responsiveness pass at 375px width.

---

## 9. Content You Still Need to Gather Before Building

- MUN edition name/number and theme (if any)
- Confirmed dates, venue, and registration deadline
- Final committee list with one-line agendas
- Fee structure (if any)
- Secretariat names/photos (if featuring them)
- School crest/logo in vector form (SVG) for crisp rendering at all sizes
