# KPSMUN 2026 — Setup, Scaling & Customization Guide

This document contains step-by-step instructions for connecting the Supabase database, scaling the platform for **9,000+ delegates and high traffic spikes**, and easily swapping out images, text, and committee data when final conference details are ready.

---

## Table of Contents
1. [Database Setup (Supabase)](#1-database-setup-supabase)
2. [Scaling Architecture for 9,000+ Traffic](#2-scaling-architecture-for-9000-traffic)
3. [Updating Content & Media Assets](#3-updating-content--media-assets)
4. [Deployment to Vercel](#4-deployment-to-vercel)
5. [Managing Registrations & Payments](#5-managing-registrations--payments)

---

## 1. Database Setup (Supabase)

### Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Choose a region closest to your primary audience (e.g., `ap-south-1` Mumbai).

### Step 2: Initialize Database Schema
1. Open your Supabase Dashboard and navigate to the **SQL Editor**.
2. Copy and paste the entire contents of [`supabase-schema.sql`](./supabase-schema.sql).
3. Click **Run**. This creates:
   - `committees` table
   - `countries_portfolios` table (with atomic seat-holding status)
   - `registrations` table
   - `eb_members` table
   - `background_guides` table
   - Row Level Security (RLS) policies and performance indexes

### Step 3: Configure Storage Bucket for Guides
1. In the Supabase Dashboard, go to **Storage**.
2. Create a **Private Bucket** named `guides`.
3. Upload background guide PDFs with the path structure: `<committee_code>/guide.pdf`.

### Step 4: Add Environment Variables
Update your local `.env.local` and your Vercel Project Settings with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-secret-key
GUIDES_SESSION_SECRET=kpsmun_secure_random_string_here_2026
```

---

## 2. Scaling Architecture for 9,000+ Traffic

Handling 9,000+ delegates requires decoupling read traffic (landing page, matrix browsing) from write traffic (registration submissions).

### A. Read Scaling (99.9% of Traffic)
- **Static Asset Caching**: Next.js pre-renders all pages at build time. Vercel's global Edge CDN serves HTML, CSS, fonts, and images directly from edge cache locations with 0 database hits.
- **Matrix Edge Caching**: The Country Matrix API (`/api/matrix`) is configured with `export const revalidate = 60;`. During traffic spikes, thousands of simultaneous users fetch the cached snapshot from Vercel Edge nodes rather than querying PostgreSQL directly.
- **Image Optimization**: `next/image` automatically optimizes JPEG/PNGs to WebP/AVIF and caches resized variants at the edge using the responsive `sizes` prop.

### B. Write Scaling & Seat Locking (Registrations)
- **Race Condition Prevention**: The registration API ([`app/api/register/route.ts`](./app/api/register/route.ts)) uses atomic SQL updates with optimistic locking:
  ```sql
  UPDATE countries_portfolios
  SET status = 'pending', pending_since = NOW(), registration_id = $id
  WHERE committee_id = $commId AND country_name = $country AND status = 'available';
  ```
  If two delegates submit for the same seat at the exact same millisecond, only one transaction locks it. The second submission automatically rolls over to their 2nd preference or waitlists them without database corruption.
- **Connection Pooling**: When deploying, connect using Supabase's Transaction Connection Pooler (Port 6543 / Supavisor) if using direct database connections, preventing connection exhaustion under heavy load.
- **Pending Hold Expiration**: Automated directly in PostgreSQL via Supabase `pg_cron` extension, running every hour to release unconfirmed seats held for more than 48 hours back to `available` with zero external dependencies.

---

## 3. Updating Content & Media Assets

### A. Updating Executive Board & Secretariat Profiles
1. Place image files into [`public/media/`](./public/media/) (e.g. `public/media/john-doe.jpg`).
2. Open [`data/eb-members.ts`](./data/eb-members.ts) and edit/add the members:
   ```ts
   {
     id: "eb-1",
     name: "Full Name",
     role: "Secretary-General",
     committee_code: null, // null for Secretariat, "UNSC" / "UNGA" for committee chairs
     bio: "2-3 sentence biography here...",
     photo_url: "/media/john-doe.jpg"
   }
   ```

### B. Updating Committee Details & Agendas
Edit committee descriptions and agendas in [`app/page.tsx`](./app/page.tsx#L130) inside the `HoverEffect` item array:
- `title`: Full Committee Name
- `code`: Committee Acronym (e.g. `UNSC`, `WHO`, `AIPPM`)
- `description`: Detailed committee agenda and overview
- `diff`: Difficulty level (`Beginner`, `Intermediate`, `Advanced`, `All Levels`)

### C. Updating Registration Tiers & Pricing
Edit pricing and perk bullet points in [`app/page.tsx`](./app/page.tsx#L228):
- Tier Title (e.g. Individual Delegate, School Delegation, EB)
- Price string (e.g. `₹1,500`)
- Perks list

### D. Updating Schedule / Itinerary
Edit the conference timeline in [`app/page.tsx`](./app/page.tsx#L180) under the `DAY ONE` and `DAY TWO` lists.

### E. Updating Venue Navigation & Map Location
- Open [`components/sections/VenueMap.tsx`](./components/sections/VenueMap.tsx)
- Replace the Google Maps `iframe` `src` with your school's Google Maps Embed link (from Google Maps → Share → Embed a map).
- Update the room legends and directions in the left column.

---

## 4. Deployment to Vercel

1. Push your repository to GitHub / GitLab.
2. In Vercel, click **Add New Project** → Import repository.
3. In **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `GUIDES_SESSION_SECRET`
4. Click **Deploy**. Your site is now live with zero Vercel cron limitations!

---

## 5. Managing Registrations & Payments

Since manual payment confirmation is used:
1. Open your **Supabase Dashboard → Table Editor → registrations**.
2. When a delegate completes payment via UPI / Bank Transfer / School Office:
   - Change `payment_status` from `awaiting_manual_confirmation` to `confirmed_by_organizer`.
3. In **countries_portfolios**, change `status` from `pending` to `allotted` to permanently assign the portfolio.
