# System Architecture: Zidd4You (Phase 1 Web Platform — Firebase)

## 1. High-Level Architecture Overview

Zidd4You is designed as a modern, full-stack web application using **Next.js (App Router)** for the frontend and BFF/API layer, **Firebase** (Firebase Authentication, Cloud Firestore, Firebase Storage, and Firebase Admin SDK) for persistence, auth, and real-time state, and a **Multi-Provider Free LLM Routing Layer** for AI homework evaluation and post-mastery business automation.

```
+-------------------------------------------------------------------+
|                        CLIENT (Browser)                           |
|  Next.js App Router + React + Tailwind CSS + GSAP / Three.js      |
|  - Firebase Client SDK (firebase/auth, firestore, storage)        |
|  - Focus Lock Kiosk (Fullscreen API + Visibility + Idle + Player) |
|  - Heartbeat Client (30s signed ID-token pings)                   |
+---------------------------------+---------------------------------+
                                  | HTTPS + Firebase ID Token
                                  v
+-------------------------------------------------------------------+
|                  NEXT.JS SERVER / EDGE MIDDLEWARE                 |
|  - Wildcard Subdomain & Path Portfolio Router                     |
|  - Server Actions / API Routes (firebase-admin Verification)      |
+----------------+----------------------------------+---------------+
                 |                                  |
                 v                                  v
+--------------------------------+   +------------------------------+
|           FIREBASE             |   |     AI ROUTING LAYER         |
|  - Firebase Auth (Email/Google)|   |  (freellmapi / OmniRoute /   |
|  - Cloud Firestore + Rules     |   |   Ollama / Gemini / Qwen /   |
|  - Firebase Storage + Rules    |   |   Sarvam Vision)             |
|  - Firebase Admin SDK (Server) |   +------------------------------+
+--------------------------------+
```

---

## 2. Tech Stack & Open-Source Integrations

- **Development Methodology (`obra/superpowers` & `open-gsd/gsd-core`):** Strict **Spec $\rightarrow$ Write Failing Tests $\rightarrow$ Implement $\rightarrow$ Verify** TDD loop per phase. Critical engines (`penalty-engine.ts`, `mastery-gate.ts`, `roadmap-generator.ts`, Zod validators) are tested with Vitest before UI/route integration.
- **Frontend & Animations (`iart-ai/awesome-motion-skills`):** Next.js (App Router, TypeScript), React, Tailwind CSS, `shadcn/ui` patterns + `lucide-react` (`#09090B` black base, `#DC2626` crimson lock/penalty alerts, `#10B981` emerald mastery pass states, **Z4U** monogram), GSAP (kinetic typography, scroll/state transitions), and Three.js (60fps 3D hero/badge/certificate visuals).
- **Backend, Auth & Database (Firebase):**
  - **Client SDK (`firebase/auth`, `firebase/firestore`, `firebase/storage`):** Uses strictly public `NEXT_PUBLIC_FIREBASE_*` keys.
  - **Server Admin SDK (`firebase-admin`):** Uses strictly server-only credentials (`FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`) in Next.js API routes / Server Actions for all authoritative mutations (`completed_study_minutes`, `ai_score`, `extended_days`, `certificate_code`, payment status).
- **Storage Adapter:** Firebase Storage primary + modular adapter interface ready for Telegram-backed storage bridges (**Tele2Drive** / **Teldra** pattern) for large student project archives.
- **AI & Vision Router:** Unified router (`OmniRoute` / `freellmapi`) switching across **Gemini**, **Qwen**, and local **Ollama**, plus **Sarvam Vision** for inspecting visual homework submissions (UI screenshots, diagrams, documents).
- **Post-Mastery Agentic Orchestration (`paperclipai/paperclip` pattern):** Goal-aware task orchestration with explicit human approval gates and auditable routine pipelines for Pillar 5 (Lead Discovery $\rightarrow$ Outreach Draft $\rightarrow$ Static Post Creative $\rightarrow$ Human Approval $\rightarrow$ CRM Stage progression).

---

## 3. Anti-Cheat & Web Focus Lock Mechanism ("Locked by Zidd4You")

1. **Fullscreen Kiosk Enforcement:** `document.documentElement.requestFullscreen()` + `fullscreenchange` listener pauses client timer on exit.
2. **Tab Visibility & Window Focus Tracking:** `visibilitychange` + `window.blur` pauses active time accumulation and logs violations.
3. **Idle & Playback Verification:** Tracks user input + YouTube IFrame Player API (`onStateChange`, `getPlaybackRate` $\le 2\times$).
4. **Server-Authoritative Heartbeat:** Every **30 seconds**, the client sends its Firebase ID Token to `POST /api/focus/heartbeat`. The server verifies the token via `firebase-admin` (`adminAuth.verifyIdToken`), computes elapsed time using server timestamps ($\le 35\text{s}$ per ping), and updates `daily_logs/{id}.completed_study_minutes` in Firestore.

---

## 4. Stacked Penalty & Mastery Gate Engine

- **Stacked Penalty Rollover:** Computed server-side via `calculateStackedPenalty`. Any uncompleted minutes from Day $d$ stack 1:1 onto Day $d+1$ (`target_study_minutes = 60 + deficit_minutes`), recorded in `penalties/{id}`.
- **50% Mastery Gate:** `POST /api/homework/evaluate` grades submissions via the AI Router, writes to `homework_submissions/{id}` via `firebase-admin`, and runs an atomic Firestore transaction:
  - `score >= 50%`: marks `homework_gate_status = 'passed'`, increments `roadmaps.current_day_index`.
  - `score < 50%`: marks `homework_gate_status = 'failed'`, increments `roadmaps.extended_days += 1` and `roadmaps.total_days += 1`, and re-assigns the same lesson.

---

## 5. Portfolio & Certificate Routing

- **Path-based:** `zidd4you.com/u/[username]` $\rightarrow$ `src/app/u/[username]/page.tsx`.
- **Subdomain-based:** `[username].zidd4you.com` $\rightarrow$ `src/middleware.ts` rewrites to `/u/[username]`.
- **Certificate Verification:** `zidd4you.com/verify/[certificateCode]` queries `portfolios` where `is_public == true`.

---

## 6. Post-Mastery Business & Client Automation Pipeline

- **Access Guard:** Server routes and `firestore.rules` verify the user owns a `portfolios` document before unlocking `/business/*` or `leads` collection access.
- **Static Creatives Only:** AI generates outreach copy and static social media post creatives (no video reels).

---

## 7. Proposed Project Folder Structure

```text
Zidd4You/
├── docs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   └── SCHEMA.md
├── firestore.rules              # Cloud Firestore Security Rules
├── storage.rules                # Firebase Storage Security Rules
├── firestore.indexes.json       # Composite Firestore indexes
├── public/                      # Static assets, fonts, certificate templates
├── src/
│   ├── app/
│   │   ├── (auth)/              # /login, /signup, /onboarding
│   │   ├── (dashboard)/         # /dashboard, /roadmap, /focus/[id]
│   │   ├── (business)/          # /business/blueprints, /assistant, /crm
│   │   ├── u/[username]/        # Public verified portfolio
│   │   ├── verify/[code]/       # Public certificate verification
│   │   ├── api/
│   │   │   ├── auth/            # session / profile sync
│   │   │   ├── onboarding/      # roadmap + Day 1 daily_log creation
│   │   │   ├── focus/           # heartbeat, start, pause
│   │   │   ├── homework/        # evaluate (AI gate)
│   │   │   └── business/        # leads, static-posts
│   │   ├── layout.tsx
│   │   └── page.tsx             # Landing page (GSAP / Three.js)
│   ├── components/
│   │   ├── auth/                # LoginForm, SignupForm, OnboardingWizard
│   │   ├── focus-lock/          # Fullscreen kiosk, YouTube tracker, timer
│   │   ├── dashboard/           # Penalty meter, streak, gate modal
│   │   ├── portfolio/           # Public profile & certificate renderer
│   │   ├── business/            # CRM board, static post builder
│   │   └── ui/                  # Shared high-contrast UI primitives
│   ├── lib/
│   │   ├── firebase/            # client.ts, admin.ts
│   │   ├── ai/                  # Unified LLM router (OmniRoute/Gemini/Ollama/Sarvam)
│   │   ├── penalty-engine.ts    # Stacked penalty & rollover math
│   │   ├── mastery-gate.ts      # 50% gate & +1 day extension logic
│   │   └── roadmap-generator.ts # 180d / 90d / 30d curriculum builder
│   └── types/                   # TypeScript interfaces & Firestore types
├── middleware.ts                # Subdomain portfolio rewrite & security
├── package.json
└── vitest.config.ts
```

---

## 8. Four Mandatory Production Playbooks (Enforced From Day 1)

1. **Technical SEO & Social Share Playbook:** Root `metadata`, dynamic `generateMetadata` for `/u/[username]` & `/verify/[code]`, `robots.ts`, `sitemap.ts`, JSON-LD (`Organization`, `WebSite`), Semantic HTML.
2. **Firebase-First Security & Hardening Playbook:** Client SDK uses only `NEXT_PUBLIC_FIREBASE_*`; `firebase-admin` stays strictly server-side; `firestore.rules` & `storage.rules` enforce strict ownership and block client tampering on verified minutes, AI scores, extensions, certificates, and payments; production security headers + `redactSecrets`.
3. **Mobile-First Responsiveness Playbook:** `viewport` meta, `16px` minimum body/input font-size, single-column collapse `<768px`, `44x44px` touch targets, hamburger menu, zero horizontal overflow.
4. **SaaS Payment Gateway Readiness (Razorpay / Stripe):** `users` subscription fields + `payments` collection with idempotent `event_id` + `/pricing`, `/contact`, `/privacy-policy`, `/terms`, `/refund-policy`.
