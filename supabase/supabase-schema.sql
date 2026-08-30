-- ==============================================================================
-- Bharat Diplomacy Conclave 2026 - Supabase Schema Initialization
-- Execute this entirely in your Supabase SQL Editor to provision the tables.
-- ==============================================================================

-- 1. COMMITTEES: static reference data, seed manually
create table if not exists committees (
  id uuid primary key default gen_random_uuid(),
  code text not null,           -- e.g. "UNSC"
  name text not null,           -- e.g. "Security Council"
  agenda text not null,
  level text not null check (level in ('Beginner','Intermediate','Advanced', 'All Levels')),
  total_seats int not null default 0,
  sort_order int not null default 0
);

-- 2. REGISTRATIONS: one row per delegate submission
create table if not exists registrations (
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
  payment_status text not null default 'pending'
    check (payment_status in ('pending','paid','failed','refunded','awaiting_manual_confirmation','confirmed_by_organizer')),
  razorpay_order_id text,
  razorpay_payment_id text,
  razorpay_signature text,
  amount_paid integer,
  payment_screenshot_url text,
  allotted_committee_id uuid references committees(id),
  allotted_country text,
  created_at timestamptz not null default now()
);

-- 3. COUNTRIES & PORTFOLIOS: one row per country-seat per committee
create table if not exists countries_portfolios (
  id uuid primary key default gen_random_uuid(),
  committee_id uuid references committees(id) not null,
  country_name text not null,
  status text not null default 'available'
    check (status in ('available','pending','allotted')),
  pending_since timestamptz,     -- set when status flips to 'pending'
  registration_id uuid references registrations(id)
);

-- 4. EXECUTIVE BOARD MEMBERS: static-ish, organizer-updated occasionally
create table if not exists eb_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,             -- e.g. "Secretary-General", "Chair, UNSC"
  committee_id uuid references committees(id),  -- null for Secretariat-level roles
  bio text,
  photo_url text,
  sort_order int not null default 0
);

-- 5. BACKGROUND GUIDES: PDF metadata; files live in Supabase Storage
create table if not exists background_guides (
  id uuid primary key default gen_random_uuid(),
  committee_id uuid references committees(id) not null,
  title text not null,
  file_path text not null,        -- path within Supabase Storage bucket
  uploaded_at timestamptz not null default now()
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all tables
alter table committees enable row level security;
alter table countries_portfolios enable row level security;
alter table eb_members enable row level security;
alter table background_guides enable row level security;
alter table registrations enable row level security;

-- Public READ access for static content and matrix data
DROP POLICY IF EXISTS "public_read_committees" ON committees;
create policy "public_read_committees" on committees for select using (true);

DROP POLICY IF EXISTS "public_read_countries_portfolios" ON countries_portfolios;
create policy "public_read_countries_portfolios" on countries_portfolios for select using (true);

DROP POLICY IF EXISTS "public_read_eb_members" ON eb_members;
create policy "public_read_eb_members" on eb_members for select using (true);

DROP POLICY IF EXISTS "public_read_background_guides" ON background_guides;
create policy "public_read_background_guides" on background_guides for select using (true);

-- Public INSERT access for registrations (delegates submitting forms)
-- Note: There is NO select, update, or delete policy for registrations on the anon role.
DROP POLICY IF EXISTS "public_insert_registrations" ON registrations;
create policy "public_insert_registrations" on registrations for insert with check (true);

-- ==============================================================================
-- HIGH-CONCURRENCY INDEXES (Optimized for 9,000+ Delegate Traffic)
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_countries_portfolios_lookup 
  ON countries_portfolios (committee_id, status, country_name);

CREATE INDEX IF NOT EXISTS idx_countries_portfolios_reg 
  ON countries_portfolios (registration_id);

CREATE INDEX IF NOT EXISTS idx_registrations_order_lookup 
  ON registrations (razorpay_order_id);

-- Uniqueness guards: prevent double-seeding on concurrent cold starts and
-- prevent a single Razorpay payment from confirming multiple registrations.
CREATE UNIQUE INDEX IF NOT EXISTS uq_committees_code ON committees (code);
CREATE UNIQUE INDEX IF NOT EXISTS uq_portfolios_committee_country
  ON countries_portfolios (committee_id, country_name);
CREATE UNIQUE INDEX IF NOT EXISTS uq_registrations_razorpay_payment_id
  ON registrations (razorpay_payment_id) WHERE razorpay_payment_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_registrations_payment_status 
  ON registrations (payment_status, status);

CREATE INDEX IF NOT EXISTS idx_registrations_created_at 
  ON registrations (created_at DESC);

-- ==============================================================================
-- AUTOMATED SEAT EXPIRATION (pg_cron)
-- Reverts unconfirmed 'pending' seat holds older than 48 hours back to 'available'
-- every hour, and marks unconfirmed registrations as 'expired'.
-- ==============================================================================

-- Enable pg_cron extension
create extension if not exists pg_cron;

-- Schedule the cleanup job to run every hour at minute 0
select cron.schedule(
  'expire-pending-seat-holds',
  '0 * * * *',
  $$
    -- Step 1: Mark unpaid registrations older than 48 hours as expired.
    -- The register route writes payment_status = 'pending', so match both legacy
    -- ('awaiting_manual_confirmation') and current ('pending') values — matching
    -- only the legacy value silently leaves phantom 'submitted' rows forever.
    UPDATE registrations
    SET status = 'expired'
    WHERE status = 'submitted'
      AND payment_status IN ('pending', 'awaiting_manual_confirmation')
      AND created_at < NOW() - INTERVAL '48 hours';

    -- Step 2: Release pending seats back to available
    UPDATE countries_portfolios
    SET status = 'available',
        pending_since = NULL,
        registration_id = NULL
    WHERE status = 'pending'
      AND pending_since < NOW() - INTERVAL '48 hours';
  $$
);

-- ==============================================================================
-- INITIAL REFERENCE SEED: 6 Flagship Chambers of Bharat Diplomacy Conclave
-- ==============================================================================
INSERT INTO committees (id, code, name, agenda, level, total_seats, sort_order)
VALUES
  ('a0000000-0000-0000-0000-000000000001', 'NPA', 'National Policy Assembly', 'Navigating Governance Crises, Federal Reforms, and Internal Political Conflict', 'Advanced', 40, 1),
  ('a0000000-0000-0000-0000-000000000002', 'GSC', 'Global Security Council', 'Escalating Geopolitical Tensions, Deterrence Architecture, and Peace Treaties', 'Advanced', 35, 2),
  ('a0000000-0000-0000-0000-000000000003', 'SWR', 'Strategic War Room', 'High-Velocity Crisis Response: Border Escalation and Asymmetric Defense Emergencies', 'Advanced', 25, 3),
  ('a0000000-0000-0000-0000-000000000004', 'UNGA', 'General Assembly (DISEC)', 'Geopolitical Ramifications of Autonomous Weapons and Artificial Intelligence in Warfare', 'Intermediate', 60, 4),
  ('a0000000-0000-0000-0000-000000000005', 'AIPPM', 'All India Political Parties Meet', 'Review of the Uniform Civil Code, Electoral Reforms, and Legislative Consensus', 'Advanced', 35, 5),
  ('a0000000-0000-0000-0000-000000000006', 'IPC', 'International Press Corps', 'Real-time Diplomatic Reporting, Press Briefings, Exposés, and Editorial Scrutiny', 'All Levels', 20, 6)
ON CONFLICT (id) DO NOTHING;

-- ==============================================================================
-- END OF SCHEMA
-- ==============================================================================

