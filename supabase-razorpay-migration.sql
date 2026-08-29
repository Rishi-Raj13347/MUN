-- ==============================================================================
-- Bharat Diplomacy Conclave 2026 - Razorpay & Payment Proof Database Migration
-- Execute this script in your Supabase SQL Editor to update an existing database.
-- ==============================================================================

-- 1. Add Razorpay & Payment Proof Columns to 'registrations' Table
ALTER TABLE registrations
  ADD COLUMN IF NOT EXISTS razorpay_order_id text,
  ADD COLUMN IF NOT EXISTS razorpay_payment_id text,
  ADD COLUMN IF NOT EXISTS razorpay_signature text,
  ADD COLUMN IF NOT EXISTS amount_paid integer,
  ADD COLUMN IF NOT EXISTS payment_screenshot_url text,
  ADD COLUMN IF NOT EXISTS allotted_committee_id uuid REFERENCES committees(id),
  ADD COLUMN IF NOT EXISTS allotted_country text;

-- 2. Update payment_status check constraint to support online checkout states
ALTER TABLE registrations 
  DROP CONSTRAINT IF EXISTS registrations_payment_status_check;

ALTER TABLE registrations 
  ADD CONSTRAINT registrations_payment_status_check 
  CHECK (payment_status IN (
    'pending',
    'paid',
    'failed',
    'refunded',
    'awaiting_manual_confirmation',
    'confirmed_by_organizer'
  ));

-- 3. Create Storage Bucket for Payment Screenshots (if storage extension is active)
INSERT INTO storage.buckets (id, name, public)
VALUES ('payment_proofs', 'payment_proofs', true)
ON CONFLICT (id) DO NOTHING;

-- 4. Enable public upload & read access for payment proof receipts
DROP POLICY IF EXISTS "Public Upload Payment Proofs" ON storage.objects;
CREATE POLICY "Public Upload Payment Proofs"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'payment_proofs');

DROP POLICY IF EXISTS "Public Read Payment Proofs" ON storage.objects;
CREATE POLICY "Public Read Payment Proofs"
ON storage.objects FOR SELECT
USING (bucket_id = 'payment_proofs');

-- 5. High-Concurrency Performance Indexes (for 9,000+ delegates)
CREATE INDEX IF NOT EXISTS idx_countries_portfolios_lookup 
  ON countries_portfolios (committee_id, status, country_name);

CREATE INDEX IF NOT EXISTS idx_countries_portfolios_reg 
  ON countries_portfolios (registration_id);

CREATE INDEX IF NOT EXISTS idx_registrations_order_lookup 
  ON registrations (razorpay_order_id);

CREATE INDEX IF NOT EXISTS idx_registrations_payment_status 
  ON registrations (payment_status, status);

CREATE INDEX IF NOT EXISTS idx_registrations_created_at 
  ON registrations (created_at DESC);

-- ==============================================================================
-- End of Migration Script
-- ==============================================================================
