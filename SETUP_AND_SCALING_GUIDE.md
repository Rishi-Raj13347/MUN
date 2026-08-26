# KPSMUN 2026 — Setup, Scaling & Customization Guide

This document contains step-by-step instructions for connecting the Supabase database, setting up **Razorpay payment integration**, scaling the platform for **9,000+ delegates and high traffic spikes**, exporting database records to **Microsoft Excel**, and easily customizing images, text, and committee data.

---

## Table of Contents
1. [Database Setup (Supabase)](#1-database-setup-supabase)
2. [Razorpay Payment Gateway Setup](#2-razorpay-payment-gateway-setup)
3. [Scaling Architecture for 9,000+ Traffic](#3-scaling-architecture-for-9000-traffic)
4. [Customizing Content, Pricing & Media](#4-customizing-content-pricing--media)
5. [Excel Export & Database Management](#5-excel-export--database-management)
6. [Deployment to Vercel](#6-deployment-to-vercel)

---

## 1. Database Setup (Supabase)

### Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Choose a region closest to your primary audience (e.g., `ap-south-1` Mumbai).

### Step 2: Initialize Database Schema
1. Open your Supabase Dashboard and navigate to the **SQL Editor**.
2. If setting up a fresh database, run [`supabase-schema.sql`](./supabase-schema.sql).
3. If updating an existing database, run [`supabase-razorpay-migration.sql`](./supabase-razorpay-migration.sql).
4. Click **Run**. This provisions:
   - `committees` table
   - `countries_portfolios` table (atomic seat-holding status)
   - `registrations` table (with Razorpay IDs, amounts, and screenshot URLs)
   - `eb_members` and `background_guides` tables
   - Row Level Security (RLS) policies and high-concurrency performance indexes
   - `payment_proofs` storage bucket configuration

### Step 3: Storage Buckets Setup
1. Go to **Storage** in the Supabase Dashboard.
2. Ensure two buckets are created:
   - `guides` (Private bucket for committee Background Guides)
   - `payment_proofs` (Public bucket for delegate payment screenshot uploads)

### Step 4: Add Environment Variables
Update your local `.env.local` and your Vercel Project Settings with:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-secret-key

# Guides Gating Secret
GUIDES_SESSION_SECRET=kpsmun_secure_random_string_here_2026

# Razorpay Payment Gateway
RAZORPAY_KEY_ID=rzp_live_your_key_id
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret
RAZORPAY_WEBHOOK_SECRET=your_optional_webhook_secret

# Configurable Pricing (INR)
NEXT_PUBLIC_INDIVIDUAL_FEE_INR=1500
NEXT_PUBLIC_SCHOOL_FEE_INR=1200
```

---

## 2. Razorpay Payment Gateway Setup

### How the Payment Flow Works:
1. **Seat Hold**: When a delegate completes step 5 of the registration form, their 1st available committee preference is atomically locked in `countries_portfolios` as `status = 'pending'`.
2. **Order Generation**: `/api/razorpay/create-order` creates a Razorpay Order linked to the registration ID.
3. **Checkout Modal**: The Razorpay Checkout popup opens with delegate details (name, email, phone) and theme styling.
4. **Signature Verification**: `/api/razorpay/verify` uses HMAC SHA-256 to verify payment authenticity.
5. **Seat Confirmation**: The held seat in `countries_portfolios` is automatically updated to `status = 'allotted'`, and `registrations.payment_status` becomes `'paid'`.
6. **Payment Screenshot Proof**: The delegate is prompted on the confirmation screen to attach/upload their payment receipt / UPI screenshot, saved directly to Supabase Storage and linked to the registration.

---

## 3. Scaling Architecture for 9,000+ Traffic

Handling 9,000+ delegates requires decoupling read traffic (landing page, matrix browsing) from write traffic (registration submissions).

### A. Read Scaling (99.9% of Traffic)
- **Static Asset Caching**: Next.js pre-renders all pages at build time. Vercel's global Edge CDN serves HTML, CSS, fonts, and images directly from edge cache locations with 0 database hits.
- **Matrix Edge Caching**: The Country Matrix API (`/api/matrix`) is configured with `revalidate = 60`. During traffic spikes, thousands of simultaneous users fetch the cached snapshot from Vercel Edge nodes rather than querying PostgreSQL directly.
- **High-Concurrency PostgreSQL Indexes**:
  - `idx_countries_portfolios_lookup` on `(committee_id, status, country_name)`
  - `idx_registrations_order_lookup` on `(razorpay_order_id)`
  - `idx_registrations_payment_status` on `(payment_status, status)`
  - `idx_registrations_created_at` on `(created_at DESC)`

### B. Write Scaling & Seat Locking
- **Atomic Optimistic Locking**: [`app/api/register/route.ts`](./app/api/register/route.ts) updates only if `status = 'available'`. If two delegates submit for the same seat at the exact same millisecond, only one transaction succeeds; the other automatically falls back to preference 2 or 3.
- **Automated Hold Cleanup**: Automated via Supabase `pg_cron`, releasing unconfirmed seat holds older than 48 hours back to `available`.

---

## 4. Customizing Content, Pricing & Media

### A. Changing Pricing
Edit [`lib/config/pricing.ts`](./lib/config/pricing.ts) or set the environment variables in `.env.local` / Vercel:
- `NEXT_PUBLIC_INDIVIDUAL_FEE_INR=1500`
- `NEXT_PUBLIC_SCHOOL_FEE_INR=1200`

### B. Executive Board & Secretariat Profiles
1. Place image files into [`public/media/`](./public/media/) (e.g. `public/media/chair-unsc.jpg`).
2. Edit [`data/eb-members.ts`](./data/eb-members.ts).

### C. Committee Details & Agendas
Edit committee descriptions and agendas in [`app/page.tsx`](./app/page.tsx) inside the committee array.

### D. Venue & Google Maps
Edit [`components/sections/VenueMap.tsx`](./components/sections/VenueMap.tsx) to update the embedded campus map and room assignments.

---

## 5. Excel Export & Database Management

### Live Excel Export Portal (`/export`)
- Access `/export` on your live website to view real-time statistics:
  - Total Submissions
  - Paid & Confirmed Count
  - Pending Payments
  - Total Revenue Collected
- Click **"Download Excel Report (.CSV)"** or navigate to `/api/export/registrations` to instantly download a clean, UTF-8 formatted `.csv` file containing:
  - Registration ID & Delegate Name
  - Registration Type & School Name
  - Contact Details (Email & Phone)
  - Prior Experience & Awards Summary
  - Ranked Preferences (1, 2, 3)
  - Allotted Committee & Country
  - Payment Status, Amount Paid & Razorpay Payment ID
  - Clickable URL to the uploaded Payment Screenshot Proof
  - Registration Timestamp

---

## 6. Deployment to Vercel

1. Push your repository to GitHub / GitLab.
2. In Vercel, click **Add New Project** → Import repository.
3. In **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `GUIDES_SESSION_SECRET`
   - `RAZORPAY_KEY_ID`
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
   - `RAZORPAY_WEBHOOK_SECRET`
   - `NEXT_PUBLIC_INDIVIDUAL_FEE_INR`
   - `NEXT_PUBLIC_SCHOOL_FEE_INR`
4. Click **Deploy**. Your high-scale MUN platform is live!
