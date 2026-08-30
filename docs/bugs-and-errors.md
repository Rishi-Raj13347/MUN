# Bugs & Errors Report — Bharat Diplomacy Conclave

> Generated: 2026-08-30. Full static review of the codebase (API routes, pages, components, lib, config, SQL).
> `tsc --noEmit` passes — no type errors. All findings below are logic/security/runtime issues.

## Summary

| Severity | Count |
|---|---|
| Critical | 3 |
| High | 6 |
| Medium | 11 |
| Low | 9 |

---

## CRITICAL

### 1. Registrations CSV export (full PII) has NO authentication
- **Files:** `app/api/export/registrations/route.ts` (entire file), `app/export/page.tsx`
- Anyone can GET `/api/export/registrations` and download every delegate's name, email, phone, school, payment IDs and screenshot URLs. The route uses the admin client (bypasses RLS). Worse, it's linked from the **public homepage footer** ("Official Export", `app/page.tsx:725`) and not disallowed in `robots.ts`.
- Violates AGENTS.md §2 (no public SELECT on `registrations`).
- **Fix:** Gate both the page and the API route behind an organizer session/secret (e.g. reuse the guides session cookie or a dedicated admin token).

### 2. Webhook signature verification silently skipped when secret is unset
- **File:** `app/api/razorpay/webhook/route.ts:9-21`
- Verification is wrapped in `if (webhookSecret) { ... }`. If `RAZORPAY_WEBHOOK_SECRET` is missing, ANY unauthenticated forged POST with a `payment.captured` payload marks a registration `confirmed`/`paid` and allots its seat.
- **Fix:** If the secret is missing, return 500/503 and refuse to process. Never skip verification.

### 3. Client-controlled `isSimulated` flag bypasses payment signature verification
- **File:** `app/api/razorpay/verify/route.ts:19, 34-36`
- The client sends `isSimulated`; if true and the key secret is unset/`"your_secret_here"`, `isValid = true` with no signature check. Combined with the simulated-order fallback in `create-order` (writes `order_sim_...` IDs), this is a free-confirmation exploit.
- **Fix:** Never trust a client flag; gate simulation on `NODE_ENV !== "production"` server-side only, or remove it entirely.

---

## HIGH

### 4. `createAdminClient` silently falls back to the anon key
- **File:** `lib/supabase/server.ts:40`
- `SUPABASE_SERVICE_ROLE_KEY || NEXT_PUBLIC_SUPABASE_ANON_KEY` — if the service key is missing, seat-lock updates (register route 159-167), webhook confirms, and verify updates all **silently no-op** under RLS (call sites ignore returned errors), while registration inserts still succeed. Result: registrations saved, seats never locked, no error surfaced.
- Also: `createClient()` (:8) falls back to the service key when the anon key is missing — RLS bypass in a user-scoped context.
- **Fix:** Return `null`/throw when the expected key is absent; never substitute one key type for another.

### 5. Verify route doesn't check order↔registration ownership
- **File:** `app/api/razorpay/verify/route.ts:53-96`
- The signature only proves the order/payment pair is genuine — not which registration it belongs to. One legitimate paid order can be replayed to confirm **any other** `registrationId`.
- **Fix:** After fetching the registration, reject with 400 if `reg.razorpay_order_id !== razorpay_order_id`.

### 6. Waitlisted/expired registrations can pay and get "confirmed" with no seat
- **Files:** `app/api/razorpay/create-order/route.ts:26-46`, `app/api/razorpay/verify/route.ts:64-96`
- Nothing blocks order creation for `waitlisted`/`expired` registrations. In verify, the seat update matches zero rows, but the code still sets `status: 'confirmed', payment_status: 'paid'` — paid delegate, no country.
- **Fix:** create-order: reject non-`submitted` registrations (409). verify: abort if no pending seat row was promoted.

### 7. Path traversal in payment-proof upload + broken on serverless
- **File:** `app/api/upload/payment-proof/route.ts:36-65`
- Raw user-supplied `registrationId` is interpolated into the local-disk filename — a value containing `../` writes outside the proofs dir when the Supabase path isn't taken. Also: `mkdir`/`writeFile` throw on read-only serverless filesystems (500), locally stored proofs vanish on redeploy, and the `.update()` (69-73) ignores its error so the DB link can silently fail while success is returned.
- **Fix:** Validate `registrationId` as a UUID; drop the local-disk fallback; check the update result.

### 8. No idempotency on `razorpay_payment_id`; verify re-processes blindly
- **Files:** `app/api/razorpay/verify/route.ts:84-96`, `app/api/razorpay/webhook/route.ts:46-64`
- Verify never checks current status before re-updating/re-promoting seats, and no uniqueness constraint exists on `razorpay_payment_id`. Combined with bug #5, one payment ID can confirm multiple registrations.
- **Fix:** Add a unique constraint on `registrations.razorpay_payment_id`; add a status pre-check in verify.

### 9. Hardcoded fallback JWT signing secret
- **File:** `lib/session.ts:4`
- `|| "fallback-secret-for-development-only-do-not-use-in-prod"` — known to anyone who reads the repo. If the env var is missing in production, anyone can forge a valid `bdc_guides_session` JWT and bypass the passcode gate entirely.
- **Fix:** Throw at module load if the secret is undefined in production.

---

## MEDIUM

### 10. pg_cron expiry never matches the `payment_status` actually written
- **Files:** `supabase-schema.sql:139-144` vs `app/api/register/route.ts:96`
- Cron expires registrations where `payment_status = 'awaiting_manual_confirmation'`, but the register route inserts `payment_status: 'pending'`. Seats get released but registration rows stay `submitted` forever — phantom live submissions.
- **Fix:** Align the cron filter (`in ('pending','awaiting_manual_confirmation')`) or write `'awaiting_manual_confirmation'` at insert.

### 11. Auto-seeding inside request handlers → duplicates on concurrent cold start
- **Files:** `app/api/register/route.ts:47-69`, `app/api/matrix/route.ts:29-68`
- Both routes insert committees/portfolios when tables look empty. No unique constraint on `committees.code` or `(committee_id, country_name)`, so two concurrent requests double-seed. Also a mutation inside a GET handler (`/api/matrix`).
- **Fix:** Seed via SQL migration only; add unique constraints; remove seeding from request paths.

### 12. Webhook returns 200 even when processing fails
- **File:** `app/api/razorpay/webhook/route.ts:33-72`
- If admin client is null or registration not found, it still returns `{ status: "ok" }` → Razorpay treats it as delivered and stops retrying. Legitimate payments silently lost.
- **Fix:** Return 5xx on unavailable DB or failed lookup.

### 13. `order.paid` webhook event reads the wrong payload path
- **File:** `app/api/razorpay/webhook/route.ts:27-31`
- For `order.paid`, Razorpay sends `payload.payload.order.entity`, but the code reads `payment.entity` — fields are all undefined, handler silently no-ops. Only `payment.captured` works.
- **Fix:** Branch per event type.

### 14. Hardcoded fallback passcode `CONCLAVE2026`
- **File:** `app/api/auth/passcode/route.ts:23`
- If `GUIDES_PASSCODE` is unset in production, the gate falls back to a publicly documented value.
- **Fix:** Fail closed (500) when the env var is missing; consider `crypto.timingSafeEqual`.

### 15. In-memory rate limiter ineffective on serverless/multi-instance
- **File:** `lib/rate-limit.ts:11-23`
- Per-instance `Map`; each cold start/instance has its own counter — the 5-attempts/10-min passcode limit is trivially bypassable on Vercel-style deployments.
- **Fix:** Shared store (Upstash Redis / Supabase table), or document that it only works self-hosted single-node.

### 16. Register route: no server-side phone validation, leaks raw DB errors
- **File:** `app/api/register/route.ts:34-40, 112`
- `phone` accepts any string (AGENTS.md requires server-side phone validation); the 500 response echoes `regError.message` (internal Supabase details) to the client; `type` isn't validated before hitting the DB constraint.
- **Fix:** Validate phone regex and `type` enum; return generic error messages.

### 17. `amount_paid` written at order-creation time, before money moves
- **File:** `app/api/razorpay/create-order/route.ts:76-90`
- The export's "Amount Paid (INR)" shows amounts for people who never paid; verify reuses `reg.amount_paid` as the paid amount.
- **Fix:** Rename to `amount_due` at creation; only set an actual paid amount in verify/webhook.

### 18. Broken `mailto:` link in error page
- **Files:** `app/error.tsx:143-144` + `data/site.ts:14`
- `siteMetadata.social.email` already includes the `mailto:` prefix; error.tsx prepends another → `mailto:mailto:...` (dead link).
- **Fix:** Use `siteMetadata.social.email` directly as href.

### 19. CountryMatrix skeleton-flash every 30 s
- **File:** `components/sections/CountryMatrix.tsx:36-55`
- `fetchData` calls `setLoading(true)` on every poll tick — the table flashes skeleton rows 2×/minute and loses scroll position.
- **Fix:** Show skeleton only on initial load (`data.length === 0` or separate `initialLoading` state).

### 20. Theme toggle ships but breaks the site (and is dead code)
- **Files:** `components/ThemeToggle.tsx:21-26`, imported in `register/matrix/privacy` pages but rendered nowhere
- Toggling to light removes the `dark` class while every page hardcodes `bg-[#040814] text-[#E2E8F0]` — broken visuals. Currently latent because the toggle is never rendered.
- **Fix:** Remove next-themes/toggle, or make the design genuinely theme-aware.

---

## LOW

21. **Health endpoint leaks internals** — `app/api/health/route.ts:42-63`: publicly returns memory usage, uptime, raw Supabase errors, and which services are configured. Return minimal `status`; gate details behind auth.

22. **Payment-proof update has no existence check** — `app/api/upload/payment-proof/route.ts:68-79`: anyone holding a registration UUID can overwrite its screenshot URL; nonexistent IDs silently return success. `.select()` the update and 404 on zero rows.

23. **Export revenue math fabricates amounts** — `app/export/page.tsx:30-32`: `r.amount_paid || 1299` counts null amounts as ₹1,299, inflating "Total Revenue". Use `?? 0`.

24. **Internal links use plain `<a href>`** — `app/page.tsx:119,128,335,661,684,730-737`, `CountryMatrix.tsx:289`, navbar `/register`: full-page reloads instead of SPA navigation. Use `next/link`.

25. **`text-generate-effect.tsx` issues** — `components/ui/text-generate-effect.tsx:29-42,57`: meaningless `scope.current` in dep array, missing `animate`/`filter`/`duration` deps, and the `word === "\n"` branch never triggers since `split(" ")` never yields `"\n"`. Component also appears unused (dead code).

26. **Background-guide links are public Google Docs *edit* links** — `app/guides/page.tsx:26`, `data/matrix-seed.ts`: delegates get edit links instead of view/PDF; per AGENTS.md §5 these should be signed storage URLs.

27. **Registration progress bar never reaches 100%** — `components/sections/RegistrationForm.tsx:564`: magic `* 0.88` fudge factor caps the fill at 88% on the final step.

28. **Razorpay script cleanup wart** — `components/sections/RegistrationForm.tsx:96-107`: script tag removed on unmount but `window.Razorpay` global remains; minor StrictMode double-mount noise.

29. **Video preload + no poster** — `app/layout.tsx:55`, `components/ui/BackgroundVideo.tsx`: `as="video"` preload is largely ignored by Chrome; no poster means blank navy area until video frames arrive.

### 30. setState after unmount in error boundary
- `app/error.tsx:31-35`: `setTimeout(() => setRetrying(false), 1000)` with no cleanup — warns if the boundary unmounts within the second. Clear via `useEffect` cleanup or a ref guard.

---

## Verified NOT bugs (checked and cleared)

- **Seat-lock race in register route** (lines 131-144): Postgres re-evaluates the `status='available'` predicate under row lock; `.single()` errors on the loser — concurrent double-booking is handled. (Depends on the service key actually being used — see #4.)
- **HMAC + `timingSafeEqual`** in `lib/razorpay.ts`: correct, including length-mismatch handling.
- **CSV escaping** in export route: quotes doubled correctly; headers contain no commas.
- **Hydration safety**: `suppressHydrationWarning` on `<html>`, ThemeToggle gated on `mounted`, no SSR `Date.now()`/`Math.random()` in render paths.
- **All client components** using hooks/browser APIs have `"use client"`; intervals/listeners/observers have proper cleanup.
- **sitemap/robots syntax**: valid Next.js 16 API usage.
