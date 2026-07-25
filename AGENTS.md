<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md — Phase 2: Dynamic Features (Country Matrix, Registration, Content Portals)

> Append this as a second phase after the static landing page (see AGENTS.md Phase 1) is live. Do not start Phase 2 until Phase 1 sections are built and passing their Definition of Done.

## 0. Scope Change — Read Before Starting

Phase 1 was a static page with no backend. Phase 2 introduces a database and live-writing forms. This is a real scope increase — confirm the following before writing code:
- A Supabase project exists (reuse the existing self-hosted instance if already provisioned for other KPS projects; otherwise provision one).
- Environment variables for `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are available and NOT committed to git.
- **Payment integration is explicitly OUT OF SCOPE for this phase.** Do not install Razorpay/Stripe SDKs. Do not build a payment UI. The registration flow ends with manual-payment instructions, not a checkout. See §4 for exactly how this is stubbed.

## 1. Build Order

1. Supabase schema + RLS policies (§2)
2. EB/Secretariat Profiles — static-content section, no live data needed beyond a read-only table (§3)
3. RoP Cheat Sheet — pure static content, no DB at all (§3)
4. Venue Map — static SVG hotspots + embedded map, no DB required unless room assignments are dynamic (§3)
5. Country/Portfolio Matrix — read-heavy, wired to Supabase (§4)
6. Registration Form — writes to Supabase, triggers the pending-hold logic (§4)
7. Background Guides Portal — passcode-gated file downloads (§5)

Build and verify each numbered item before starting the next — items 5 and 6 depend on the schema in §2 being correct first.

## 2. Supabase Schema

```sql
-- committees: static reference data, seed manually
create table committees (
  id uuid primary key default gen_random_uuid(),
  code text not null,           -- "UNSC"
  name text not null,           -- "Security Council"
  agenda text not null,
  level text not null check (level in ('Beginner','Intermediate','Advanced')),
  total_seats int not null default 0,
  sort_order int not null default 0
);

-- countries_portfolios: one row per country-seat per committee
create table countries_portfolios (
  id uuid primary key default gen_random_uuid(),
  committee_id uuid references committees(id) not null,
  country_name text not null,
  status text not null default 'available'
    check (status in ('available','pending','allotted')),
  pending_since timestamptz,     -- set when status flips to 'pending'
  registration_id uuid references registrations(id)
);

-- registrations: one row per delegate submission
create table registrations (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('individual','school')),
  delegate_name text not null,
  school_name text,
  email text not null,
  phone text not null,
  prior_conferences_count int default 0,
  awards_summary text,
  committee_pref_1 uuid references committees(id),
  country_pref_1 text,
  committee_pref_2 uuid references committees(id),
  country_pref_2 text,
  committee_pref_3 uuid references committees(id),
  country_pref_3 text,
  status text not null default 'submitted'
    check (status in ('submitted','confirmed','waitlisted','expired')),
  payment_status text not null default 'awaiting_manual_confirmation'
    check (payment_status in ('awaiting_manual_confirmation','confirmed_by_organizer')),
  created_at timestamptz not null default now()
);

-- eb_members: static-ish, organizer-updated occasionally
create table eb_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,             -- "Secretary-General", "Chair, UNSC"
  committee_id uuid references committees(id),  -- null for Secretariat-level roles
  bio text,
  photo_url text,
  sort_order int not null default 0
);

-- background_guides: PDF metadata; files live in Supabase Storage
create table background_guides (
  id uuid primary key default gen_random_uuid(),
  committee_id uuid references committees(id) not null,
  title text not null,
  file_path text not null,        -- path within Supabase Storage bucket
  uploaded_at timestamptz not null default now()
);
```

RLS policies:
```sql
-- Public read on all reference/content tables
alter table committees enable row level security;
alter table countries_portfolios enable row level security;
alter table eb_members enable row level security;
alter table background_guides enable row level security;
create policy "public read" on committees for select using (true);
create policy "public read" on countries_portfolios for select using (true);
create policy "public read" on eb_members for select using (true);
create policy "public read" on background_guides for select using (true);

-- registrations: public INSERT only, no public SELECT/UPDATE/DELETE
alter table registrations enable row level security;
create policy "public insert" on registrations for insert with check (true);
-- No select/update/delete policy for the anon role — organizer reads via Supabase dashboard or a service-role key on the server only.
```

## 3. Static / Low-Risk Content Sections

Build these first — no database writes involved, lowest risk, fastest to ship.

**EB & Secretariat Profiles** (`components/sections/EBProfiles.tsx`)
- Read `eb_members` table (read-only, public policy).
- Group by role hierarchy: Secretariat first (Secretary-General, Deputy SG), then Committee Chairs grouped by committee.
- Grid of cards: photo (use `next/image`, require `alt` = member name + role), name, role, 2–3 line bio.
- If Supabase isn't wired yet, this section can ship against a static `data/eb-members.ts` file matching the same shape, then swap the data source later without changing the component.

**RoP Cheat Sheet** (`components/sections/RulesOfProcedure.tsx`)
- Fully static content — no DB, ever. Hardcode as typed content in the component or a local `data/rop-terms.ts` file.
- Content structure: term (e.g. "Moderated Caucus") + one-paragraph plain-English explanation + when a delegate would use it.
- Present as an accordion (`<details>/<summary>`, consistent with the FAQ section) or a simple definition list (`<dl>/<dt>/<dd>`) — `<dl>` is the more semantically correct choice here since it's genuinely a glossary.
- Minimum terms to cover: General Speakers List, Moderated Caucus, Unmoderated Caucus, Point of Order, Point of Personal Privilege, Motion to extend/close debate, Right of Reply.

**Venue Map** (`components/sections/VenueMap.tsx`)
- Two parts: (1) an embedded Google Maps iframe pointed at the KPS Raipur campus for arrival directions — no API key needed for a basic `<iframe>` embed; (2) an interactive campus floor plan.
- For the floor plan: use a static SVG or image of the campus layout with clickable/tappable hotspots positioned by percentage coordinates (not pixel-absolute, so it stays correct when the image scales responsively). Each hotspot shows a tooltip/popover with committee name + room name on hover/tap.
- Room-to-committee mapping can be a static `data/venue-rooms.ts` file — this rarely changes on conference day, doesn't need to be a live DB table.

## 4. Country/Portfolio Matrix + Registration Form

These two are built together because the registration form writes into the matrix's data.

**Country Matrix** (`components/sections/CountryMatrix.tsx`)
- Fetch `countries_portfolios` joined with `committees` (committee name/code).
- Render as a searchable, filterable table: filter by committee (dropdown), filter by status (Available/Pending/Allotted — multi-select), free-text search on country name.
- Real `<table>` element, sortable columns are a nice-to-have, not required.
- Status badges: Available = gold outline, Pending = neutral/grey, Allotted = filled navy. Do not let this table imply a country is guaranteed available just because it shows "Available" at page-load time — add a short note under the table: "Availability updates live but isn't final until registration is confirmed."
- Revalidate on an interval (e.g. `revalidate: 60` if using Next.js ISR, or client-side polling every 60s) — this table needs to feel current, not once-a-day-stale.

**Registration Form** (`components/sections/RegistrationForm.tsx`)
- Multi-step, client-side state machine (React state or a lightweight state library — don't add a new dependency just for this, use `useState`/`useReducer`).
- Steps:
  1. **Type selection** — Individual or School Delegation (branches step 3's fields).
  2. **Prior experience** — number of conferences attended, awards won (free text or structured, your call).
  3. **Preferences** — three ranked (committee, country) pairs. Each committee dropdown should filter the country dropdown to only that committee's `countries_portfolios` rows, and visually flag if the delegate's chosen country is already Pending/Allotted before they submit (real-time check against the matrix data) — this prevents a doomed submission.
  4. **Personal & school details** — name, email, phone, school name (if school-delegation), consent checkbox.
  5. **Review & submit.**
- On submit:
  1. Insert a row into `registrations` with `payment_status = 'awaiting_manual_confirmation'`.
  2. For `country_pref_1`'s matching `countries_portfolios` row: if currently `available`, update it to `pending`, set `pending_since = now()`, and set `registration_id` to the new registration's id. Do this server-side (a Next.js Route Handler or Supabase Edge Function using the service-role key) — never let the anon/public key perform this write directly, since it's a privileged state change beyond a plain insert.
  3. If `country_pref_1` is no longer available by the time of submission (race condition — two delegates submit near-simultaneously), fall back to `country_pref_2`, then `country_pref_3`. If all three are taken, still save the registration with `status = 'waitlisted'` and show the delegate a clear message rather than a silent failure.
- On success: show manual-payment instructions (bank transfer / UPI details / link to pay in person at school office) — **this is the payment stub**. Do not build a payment form. A static instructions block with an amount, payment reference note ("mention your registration email as reference"), and organizer contact is sufficient for this phase.
- **Pending-hold expiry**: a scheduled job (Supabase's `pg_cron` extension, or a simple cron-triggered Edge Function) runs periodically (e.g. hourly) and reverts any `countries_portfolios` row still `pending` more than 48 hours after `pending_since` back to `available`, clearing `registration_id`. This is the mechanism that stops unpaid submissions from permanently locking a country. Mark the corresponding `registrations.status` as `expired` at the same time.

## 5. Background Guides Portal

`components/sections/BackgroundGuides.tsx` + `app/guides/page.tsx`

- Do NOT build full user accounts/authentication for this — out of proportion to the need. Use a single shared passcode instead:
  1. A simple form asking for a passcode (distributed to registered delegates via email/WhatsApp after registration).
  2. On correct passcode, set an HTTP-only session cookie (short expiry, e.g. 30 days) via a Next.js Route Handler — do not store the passcode itself in the cookie, store a signed session token.
  3. Gate the `/guides` route: if no valid session cookie, show the passcode form instead of the guide list.
- Guide files live in a Supabase Storage bucket (private, not public) — serve download links via short-lived signed URLs generated server-side per request, not permanent public URLs, so the passcode gate can't be bypassed by sharing a direct file link.
- List guides grouped by committee, reading from `background_guides` + `committees` join.
- This is a soft gate, not real security — say so in your own notes/comments in the code; it's proportionate to "keep casual scraping/search-engine indexing away," not to protect sensitive data (there isn't any in a PDF study guide).

## 6. Guardrails

- Never expose the Supabase service-role key to the client — it's used only in Route Handlers/Edge Functions running server-side.
- Registration form: validate email format and phone format client-side AND server-side (client-side alone is not enough — a direct API call could bypass it).
- Rate-limit the registration insert endpoint (basic IP-based throttling) to reduce spam/duplicate submissions.
- All new forms need the same accessibility bar as Phase 1: labeled inputs, visible focus states, error messages tied to fields via `aria-describedby`, keyboard-navigable multi-step flow (don't trap focus, don't rely on hover-only interactions).
- The Country Matrix and Registration Form must read from the same source of truth (`countries_portfolios`) — never let the matrix have a separately-maintained "available seats" number that can drift from what the registration form actually checks against.
- Explicitly confirm with the organizer (you) what the pending-hold window should be (48 hours suggested above) before shipping — this is a policy decision, not a technical one, and the agent shouldn't silently pick a number that doesn't match how KPSMUN actually plans to review payments.

## 7. Explicitly Out of Scope (this phase too)

- An organizer-facing admin dashboard for confirming payments/allotments — for now, confirm via direct Supabase dashboard access; build a proper admin UI as a separate future phase if the manual process becomes painful at scale.
