# AGENTS.md — KPSMUN Landing Page

> Place this file at the project root. Antigravity reads `AGENTS.md` automatically as workspace context on session start. Reference it explicitly in your first task prompt if it doesn't pick it up: "Follow AGENTS.md at the project root."

## 0. Project Summary

Build one landing page for KPSMUN — the Model United Nations conference at Krishna Public School, Raipur. Single page, multiple sections, no backend beyond a registration link. Tone: formal, institutional, editorial — not a typical playful SaaS landing page.

## 1. Stack — MUST use exactly this

```
Framework:   Next.js 14+ (App Router)
Language:    TypeScript (strict mode)
Styling:     Tailwind CSS
Components:  shadcn/ui as the base registry
Animation:   Framer Motion (package name: "motion")
Fonts:       Self-hosted .woff2, no external font CDN at runtime
```

Do not substitute Vue, plain HTML, or CSS-in-JS libraries. Do not add a CMS or database — content is static, hardcoded in typed data files (see §4).

## 2. Design Tokens — MUST match exactly, no substitutions

```css
--navy-950: #0a0e1a;   /* page background, deepest sections */
--navy-900: #0e1424;   /* hero gradient start */
--navy-700: #1c2a4d;   /* hero gradient end, register section */
--gold-500: #c9a24b;   /* primary accent — CTAs, rules, borders */
--gold-400: #dcb968;   /* hover states, secondary accent */
--paper:    #f4efe4;   /* light section background */
--ink:      #171712;   /* body text on paper background */
--ink-soft: #4a4740;   /* secondary/muted text on paper */
```

Typography:
- Display/headings: Fraunces (serif). Weights 300–600. Use italic cut for pull-quotes.
- Body: Work Sans. Weights 300–500.
- Type scale: `0.7rem` eyebrow / `0.9rem` body / `1.35rem` card title / `2.1–3rem` section h2 / `clamp(3.2rem,8vw,6.4rem)` hero h1.

Spacing/shape:
- Base unit: 8px.
- Section padding: 120px vertical / 32px horizontal on desktop; reduce to 60px/20px under 900px viewport.
- Card padding: 32–38px.
- Border radius: 2px everywhere. Do NOT use `rounded-lg`/`rounded-2xl` Tailwind defaults — this design is sharp-edged, not soft.

Motion:
- Duration 300–500ms. Easing: `cubic-bezier(.16,.84,.44,1)`.
- One entrance animation per section: fade + translateY(24px) → 0, triggered on scroll into view.
- MUST NOT: bounce easing, scroll-jacking, parallax on more than one element per section, autoplay video with sound.

Components:
- Buttons: solid gold OR outline-on-navy. Uppercase text, `letter-spacing: 0.1em`. Sharp corners (2px radius, not pill-shaped).
- Cards: hairline border (1px, `--paper-dim` or `rgba(244,239,228,.12)` on dark), gold top-border that animates in on hover (width 0 → 100%). No drop shadows.
- Nav: transparent over hero, becomes solid `--navy-950` with backdrop-blur on scroll past 40px.

If any installed component's default styling conflicts with this section, override it. This section is the source of truth — do not loosen tokens to match a component's defaults.

## 3. Page Sections — build in this order

Each section is a separate component file under `components/sections/`. Build and verify each one before starting the next.

1. **Header** (`components/layout/Header.tsx`) — sticky nav, logo + school name left, nav links + "Register" CTA right, mobile hamburger menu under 900px.
2. **Hero** (`Hero.tsx`) — h1 "KPSMUN 2026" + tagline, date/venue/delegate-count chips, two CTA buttons ("Register Now", "View Committees"). Background: navy gradient (tokens above) + ONE motion effect max — see §5 for options, pick exactly one.
3. **About** (`About.tsx`) — two-column: italic pull-quote left, description + 3-stat row right.
4. **Highlights** (`Highlights.tsx`) — 4-column stat strip on `--navy-950` background.
5. **Committees** (`Committees.tsx`) — grid of committee cards, data-driven from `data/committees.ts`. Render as a semantic `<ul>/<li>` list, not bare `<div>`s.
6. **Agenda** (`Agenda.tsx`) — real semantic `<table>` with `<caption>` and `<th scope="col">`, data from `data/schedule.ts`. Use `<time datetime="...">` for every date/time cell.
7. **Register** (`Register.tsx`) — two-column: pitch + CTA left, fee table right.
8. **FAQ** (`FAQ.tsx`) — native `<details>/<summary>` per item, no JS accordion library.
9. **Footer** (`Footer.tsx`) — crest + school name, link columns, contact, copyright.

## 4. Data Files — MUST be typed, MUST NOT hardcode content in JSX

```ts
// lib/types.ts
export interface Committee {
  code: string;
  name: string;
  agenda: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}
export interface ScheduleItem {
  day: "Day One" | "Day Two";
  time: string;       // ISO 8601, e.g. "2026-09-12T09:00"
  label: string;
  session: string;
}
```
Populate `data/committees.ts` and `data/schedule.ts` with placeholder content flagged `// TODO: confirm with organizer` — do not invent final dates/fees as if real; mark every placeholder value clearly in a comment.

## 5. Component Sourcing — pick ONE hero effect, no more

Do not install all of the below. Pick exactly one primary hero effect per the guardrail in §7.

| Library | Install method | Use for |
|---|---|---|
| shadcn/ui | `npx shadcn@latest init`, then `npx shadcn@latest add <component>` | Base primitives: button, navigation-menu, accordion fallback |
| Aceternity UI | Copy exact command from each component's page at ui.aceternity.com/components/\<name\> (either `npx shadcn@latest add <registry-url>.json` or raw copy-paste — varies per component) | Spotlight or Background Beams (hero bg), Globe (hero/about), Sparkles (register section, ONE instance only), Moving Border (primary CTA button), Timeline (agenda, supplementary to the real table) |
| Origin Kit | MCP server if available in this environment, else copy code from originkit.dev | Globe with custom markers (preferred over Aceternity's globe if you want delegate-country pins), Kinetic Grid (hero background alternative to Spotlight) |
| Skiper UI | `npx shadcn add @skiper-ui/<slug>` — get exact slug from skiper-ui.com | Card Carousel (optional sponsors/gallery section), Minimal Card base |

Required utility setup before installing Aceternity components:
```bash
npm i motion clsx tailwind-merge
```
Check current React version compatibility for `motion` before installing — Framer Motion had React 19 compatibility caveats as of early 2026; verify against the installed Next.js/React version in `package.json` first.

## 6. Fonts

Self-host Fraunces and Work Sans (or substitutes sourced from freefaces.gallery — verify each font's individual license on its own page before use) as `.woff2` in `public/fonts/`. Load via `next/font/local`, not a `<link>` tag to an external CDN. Do not use `next/font/google` unless self-hosting is confirmed impractical.

## 7. Guardrails — MUST follow

- Exactly one animated hero background effect. Do not combine Spotlight + Globe + Sparkles + Kinetic Grid in the same hero.
- Tokens in §2 override any installed component's default theme — always.
- Every image requires descriptive `alt` text. No `alt="image"`.
- One `<h1>` per page. Every section has exactly one `<h2>`.
- Schedule data renders as a real `<table>` — never simulate a table with flex/grid divs.
- FAQ uses native `<details>/<summary>` — no JS accordion dependency.
- Respect `prefers-reduced-motion`: disable/simplify entrance animations and any animated gradient/background when set.
- Lighthouse targets before considering a section done: Performance 90+, Accessibility 100, SEO 100.

## 8. Definition of Done (per section)

A section is complete when:
1. It matches the tokens in §2 exactly (no ad-hoc colors/spacing).
2. It uses semantic HTML per §3/§7.
3. It's responsive at 375px, 768px, and 1440px widths.
4. It passes an axe/Lighthouse accessibility check with no critical issues.
5. Placeholder content is clearly commented as placeholder, not silently treated as final.

## 9. Explicitly Out of Scope

- CMS integration, multi-page site, blog, backend registration form (link to an external Google Form instead), user authentication, payment processing.
