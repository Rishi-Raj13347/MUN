# Bharat Diplomacy Conclave 2026 (BDC)

> **"Negotiate Today. Shape Tomorrow. Lead Bhaarat."**  
> Official web platform and delegate registration engine for Bharat Diplomacy Conclave 2026.

---

## 🏛️ Overview

**Bharat Diplomacy Conclave** is an elite diplomatic simulation, high-intensity crisis management forum, and executive leadership engineering experience.

### Flagship Chambers & Simulations
- **National Policy Assembly (NPA)**: Governance crises, national reform, and internal political conflict.
- **Global Security Council (GSC)**: International deterrence, peace negotiations, and geopolitical conflict.
- **Strategic War Room (SWR)**: Continuous, unpredictable crisis simulation with real-time intelligence dispatches.
- **General Assembly (UNGA - DISEC)**: Artificial Intelligence in Warfare & Autonomous Arms Regulation.
- **All India Political Parties Meet (AIPPM)**: Uniform Civil Code & Legislative Consensus.
- **International Press Corps (IPC)**: Investigative journalism, live dispatches, and press conferences.

---

## 🎨 Visual Identity & Color Palette

The platform features a royal midnight navy and antique gold visual system:
- **Base Background**: `#040814` / `#060E1E` (Deep Midnight Royal Navy)
- **Primary & Accent Gold**: `#D4AF37`, `#F2C94C`, `#EABF43`, `#F6E5A6` (Regal Antique Gold)
- **Surfaces & Cards**: `#071022`, `#0A162F` (Deep Navy Glassmorphic Cards)
- **Typography**: Display serif (`Cinzel`, `Playfair Display`) and clean modern sans-serif (`Inter`).

---

## 🚀 Key Features

1. **Real-time Portfolio Matrix**: Live seat availability tracking with atomic temporary holds.
2. **5-Step Delegate Application**: Category selection (Individual vs. Institutional Delegation), preference ranking, and Razorpay gateway integration.
3. **Verified Receipt Upload**: Screenshot / PDF proof upload for audit and Secretariat records.
4. **Passcode-Gated Background Guides**: Soft-gated research portal for verified delegates.
5. **Live Export Registry**: Server-rendered audit dashboard and `.csv` export for administrative review.
6. **Built-in Rate Limiting & Resilience**: Sliding-window API rate limiting, custom 404/500 error boundaries, and health monitoring endpoint (`/api/health`).

---

## 🛠️ Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.local.example` to `.env.local` and provide your Supabase & Razorpay credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

RAZORPAY_KEY_ID=rzp_live_xxx
RAZORPAY_KEY_SECRET=your-secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_xxx

GUIDES_SESSION_SECRET=your-secure-random-token
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the portal.

### 4. Production Build & Export
```bash
npm run build
npm run start
```

---

## 📁 Repository Structure

```
.
├── app/                  # Next.js 16 App Router (pages, layouts, API routes)
│   ├── api/              # Secure backend endpoints (matrix, register, razorpay, export)
│   ├── export/           # Organizer registration & revenue audit registry
│   ├── guides/           # Passcode-gated background guide research portal
│   ├── matrix/           # Dedicated 156-seat live portfolio matrix
│   └── register/         # 4-step delegate registration & payment flow
├── components/           # UI components, layout headers, and section blocks
│   ├── layout/           # Navbar, footer, and navigation overlays
│   ├── sections/         # CountryMatrix, RegistrationForm, RulesOfProcedure, etc.
│   └── ui/               # BackgroundVideo, cards, and animated elements
├── data/                 # Static references, chamber seeds, and site metadata
├── docs/                 # Operational, setup, scaling, and recovery guides
│   ├── SETUP_AND_SCALING_GUIDE.md
│   ├── ROLLBACK_AND_DISASTER_RECOVERY.md
│   └── BUGS_AND_ERRORS.md
├── lib/                  # Server utilities (Supabase clients, Razorpay, rate limits)
├── public/               # Static brand assets, high-res seal logos, and video media
├── scripts/              # Maintenance and automated database backup utilities
└── supabase/             # Postgres schema definitions, RLS policies, and migrations
    ├── supabase-schema.sql
    └── supabase-razorpay-migration.sql
```
