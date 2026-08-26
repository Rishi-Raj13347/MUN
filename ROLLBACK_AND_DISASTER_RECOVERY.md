# KPSMUN 2026 — Rollback & Disaster Recovery Playbook

This document details the operational procedures for instant rollbacks, database point-in-time recovery, emergency offline registration workflows, and rate-limit adjustments during high-traffic conference operations.

---

## 1. Instant Application Rollback (Vercel)

If a breaking bug or unexpected production issue occurs after deploying to Vercel:

1. Log into your [Vercel Dashboard](https://vercel.com).
2. Go to your **KPSMUN Project → Deployments**.
3. Locate the last known working deployment (tagged green).
4. Click the three dots `(...)` → **Instant Rollback** (or **Promote to Production**).
5. Vercel will instantly route 100% of global traffic back to the previous immutable build in **under 3 seconds** with zero downtime and zero database loss.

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
2. Select **Point in Time Recovery** (available on Pro/Team tier) or **Scheduled Backups**.
3. Choose the exact timestamp prior to data corruption and click **Restore**.

### B. Restoring from Automated Local Snapshot
Whenever you run `npm run backup` (or automated cron), snapshots are saved in `/backups/backup_TIMESTAMP/`.

To restore records:
1. Open the Supabase SQL Editor or Table Editor.
2. Inspect the JSON files in `backups/backup_TIMESTAMP/registrations.json`.
3. Use the Table Editor's **Import Data from CSV** to restore any missing or deleted rows.

---

## 4. Emergency Offline Registration Reconciliation

If a delegate completes payment directly at the school office or via bank transfer outside the website:

1. Open **Supabase Dashboard → Table Editor → `registrations`**.
2. Click **Insert row** (or update the delegate's pending row).
3. Set:
   - `payment_status`: `confirmed_by_organizer`
   - `status`: `confirmed`
   - `allotted_country`: Selected Country Name
   - `allotted_committee_id`: Committee UUID
4. In **`countries_portfolios`**:
   - Find the allotted seat and update `status` to `allotted`.

---

## 5. Live Monitoring & Health Diagnostic

- **Health Endpoint**: `https://your-domain.com/api/health`
  - Returns database connection status, response latency in milliseconds, process uptime, and memory usage.
- **Export Registry**: `https://your-domain.com/export`
  - Provides real-time counts of confirmed allotments, pending payments, and instant CSV export.
