# Bharat Diplomacy Conclave 2026 — Rollback & Disaster Recovery Playbook

This document details operational procedures for instant rollbacks, database point-in-time recovery, emergency offline registration workflows, and rate-limit adjustments during high-traffic Conclave operations.

---

## 1. Instant Application Rollback (Vercel)

If a breaking bug or unexpected production issue occurs after deploying to Vercel:

1. Log into your [Vercel Dashboard](https://vercel.com).
2. Go to your **Bharat Diplomacy Conclave Project → Deployments**.
3. Locate the last known working deployment (tagged green).
4. Click the three dots `(...)` → **Instant Rollback** (or **Promote to Production**).
5. Vercel will route 100% of global traffic back to the previous immutable build in **under 3 seconds** with zero downtime.

---

## 2. Git Version Rollback

To revert commits locally and push a fix to GitHub:

```bash
# Option A: Revert the most recent commit safely
git revert HEAD --no-edit
git push origin main

# Option B: Rollback to a specific commit hash
git checkout -b hotfix-rollback <commit_hash>
git push origin hotfix-rollback
```

---

## 3. Database Disaster Recovery (Supabase)

### A. Point-In-Time Recovery (PITR)
1. In the [Supabase Dashboard](https://supabase.com/dashboard), navigate to **Project Settings → Backups**.
2. Select **Point in Time Recovery** or **Scheduled Backups**.
3. Choose the exact timestamp prior to data corruption and click **Restore**.

### B. Restoring from Snapshots
Snapshots can be restored via Supabase Table Editor using **Import Data from CSV / JSON**.

---

## 4. Emergency Offline Registration Reconciliation

If a delegate completes payment directly at the Secretariat office or via bank transfer outside the website:

1. Open **Supabase Dashboard → Table Editor → `registrations`**.
2. Click **Insert row** (or update the delegate's pending row).
3. Set:
   - `payment_status`: `confirmed_by_organizer`
   - `status`: `confirmed`
   - `allotted_country`: Selected Country / Portfolio Name
   - `allotted_committee_id`: Chamber UUID
4. In **`countries_portfolios`**:
   - Find the allotted seat and update `status` to `allotted`.

---

## 5. Live Monitoring & Health Diagnostic

- **Health Endpoint**: `https://your-domain.com/api/health`
  - Returns database connection status, response latency in milliseconds, process uptime, and memory usage.
- **Export Registry**: `https://your-domain.com/export`
  - Provides real-time counts of confirmed allotments, pending payments, and instant CSV export.
