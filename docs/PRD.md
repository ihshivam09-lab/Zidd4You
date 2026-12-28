# Product Requirements Document (PRD): Zidd4You (Phase 1 Web Platform)

**Product Name:** Zidd4You (`zidd4you.com`)  
**Phase:** Phase 1 — Core Web Platform MVP  
**Status:** Draft for Approval  

---

## 1. Vision & Core Philosophy

**Zidd4You** is a strict, discipline-first EdTech & Business Automation ecosystem built to make students **future-proof**—not just chase quick money, but genuinely master a skill through:
1. **Unbreakable Daily Discipline:** Zero-skip focus enforcement with mathematically stacked penalties for missed time.
2. **Verified Proof-of-Work:** Daily practical implementation tasks graded by AI with a strict **50% Mastery Gate** that extends course timelines rather than letting weak work pass.
3. **Automated Client Acquisition:** Public, verifiable portfolios and a post-mastery AI Business Assistant that helps skilled graduates find leads, generate static social creatives, and manage client pipelines.

---

## 2. Target User Personas

1. **The Inconsistent Self-Learner (Beginner / Intermediate):** Starts tutorials but quits after 3–5 days due to distractions, tutorial hell, and lack of accountability. Needs strict focus enforcement and structured daily milestones.
2. **The Skill Upgrader (Master Track):** Has foundational knowledge and wants a high-intensity 30-day sprint with daily AI-evaluated proof-of-work and a verifiable portfolio to land higher-paying clients.
3. **The Skilled Graduate Who Struggles With Sales:** Completes technical/creative learning but doesn't know how to pitch, price, or find clients. Needs step-by-step monetization blueprints and an AI assistant for outreach and CRM.

---

## 3. Core Functional Pillars & User Stories

### Pillar 1: Skill Onboarding & Adaptive Roadmaps
**Requirements:**
- Users select a target skill (e.g., Full-Stack Web Dev, UI/UX Design, Video Editing, AI Automation, Copywriting) and their current proficiency level:
  - **Beginner:** 6-Month (**180-Day**) Structured Roadmap
  - **Intermediate:** 3-Month (**90-Day**) Structured Roadmap
  - **Master:** **30-Day** Deep-Mastery Roadmap
- **Curated Multi-Platform Learning Feed:** Each daily lesson aggregates high-value free resources (YouTube videos, official open docs, GitHub repositories) alongside optional paid course links.

**User Stories:**
- *US-1.1:* As a new user, I want to pick my target skill and proficiency level so the system generates my exact 180-day, 90-day, or 30-day roadmap.
- *US-1.2:* As a learner, I want my daily lesson to include curated YouTube embeds, documentation links, and GitHub starter repos in one place so I don't waste time searching.

---

### Pillar 2: Strict Focus Timer, Web Lock Mode & Stacked Penalty Engine
**Requirements:**
- **Zero-Skip Policy:** Users cannot skip a day or jump ahead in the roadmap.
- **Minimum Daily Commitment:** Minimum **1 hour (60 minutes)** of active learning per day (user may extend their session goal, never reduce below 60 minutes).
- **Web Focus Lock Mode ("Locked by Zidd4You"):**
  - Entering a study session triggers browser fullscreen/kiosk focus mode.
  - Only the assigned lesson player, notes/code workspace, and timer are accessible.
  - Tracks active engagement via tab visibility (`visibilitychange`), window focus, idle input detection, and video playback state.
  - Leaving fullscreen or switching tabs triggers a warning countdown and pauses the active timer.
- **Stacked Penalty System:**
  - Failing to complete the required daily active study time stacks the uncompleted requirement onto the next day.
  - **Standard Day-Miss Formula:**
    - Let $B = 60\text{ min}$ (1 hour base daily requirement).
    - Let $P_d$ be the penalty minutes carried into Day $d$ ($P_1 = 0$).
    - Total required study minutes on Day $d$: $R_d = B + P_d$.
    - If user completes $C_d$ active minutes on Day $d$ ($C_d < R_d$), the uncompleted deficit is $U_d = R_d - C_d$.
    - Next day's penalty: $P_{d+1} = U_d$, so $R_{d+1} = 60 + U_d$.
    - **Full-Miss Example:**
      - Day 1 missed completely ($C_1 = 0$): $U_1 = 60\text{ min}$ $\rightarrow$ Day 2 requires $60 + 60 = 120\text{ min}$ (2 hours).
      - Day 2 missed completely ($C_2 = 0$): $U_2 = 120\text{ min}$ $\rightarrow$ Day 3 requires $60 + 120 = 180\text{ min}$ (3 hours).
      - Day 3 user completes all $180\text{ min}$ ($C_3 = 180$): $U_3 = 0$ $\rightarrow$ Day 4 resets to $60\text{ min}$ (1 hour).

**User Stories:**
- *US-2.1:* As a learner, I want a distraction-free "Locked by Zidd4You" fullscreen session that tracks my real active study time so I cannot cheat myself.
- *US-2.2:* As a learner who missed yesterday, I want to see my exact stacked hours (e.g., 2h today) clearly on my dashboard and clear the debt to return to 1h/day.

---

### Pillar 3: Daily Homework, AI Evaluation & The "Mastery Gate" Loop
**Requirements:**
- **Daily Implementation Task:** Completing a day's study session unlocks a mandatory **10-minute practical homework task** tied to that lesson.
- **Next-Day AI Verification Gate (1h 10m Daily Cycle):**
  - Before unlocking the next day's 1-hour class, the user must spend ~10 minutes submitting their homework (code snippet, GitHub/live link, text answer, or file/screenshot).
  - Total standard daily cycle = **1 Hour Study + 10 Minutes Homework/Verification**.
- **AI Grading & Portfolio Logging:**
  - Integrated AI evaluates the submission against the lesson's rubric, outputs a percentage score ($0\text{--}100\%$) and actionable feedback, and logs the verified activity to the student's live progress record.
- **The 50% Mastery Gate (Timeline Extension):**
  - **Pass ($\ge 50\%$):** Unlocks the next day's lesson/topic.
  - **Fail ($< 50\%$):** Blocks progression to the next topic, re-assigns the **exact same lesson/video and task**, and **adds $+1$ day** to the user's total course duration (e.g., 30 days $\rightarrow$ 31 days; 180 days $\rightarrow$ 181 days) until they score $\ge 50\%$.

**User Stories:**
- *US-3.1:* As a learner, I want to submit my practical homework before starting the next day's class and get an instant AI score and critique.
- *US-3.2:* As a learner who scored 38%, I should be blocked from advancing, re-assigned the same lesson, and see my roadmap duration increase by +1 day so I actually master the topic.

---

### Pillar 4: Auto-Generated Verified Web Portfolio & Certification
**Requirements:**
- Upon completing 100% of the roadmap (all days + all Mastery Gates passed), Zidd4You automatically publishes a public, verifiable web portfolio:
  - URL formats: `zidd4you.com/u/[username]` and `[username].zidd4you.com`.
- Portfolio showcases:
  - Verified daily streak & total active focus hours.
  - AI evaluation score average & per-module breakdown.
  - Completed practical projects / homework artifacts.
  - Official **Zidd4You Mastery Certificate** with a unique verification code/URL (`/verify/[certificate_code]`).

**User Stories:**
- *US-4.1:* As a graduate, I want my public portfolio and certificate to be auto-generated with verified focus hours and AI scores so clients can trust my proof-of-work.

---

### Pillar 5: Post-Mastery Business & Client Automation Suite
**Requirements:**
- **Strictly Gated:** Unlocks **only** after the user earns their Zidd4You Mastery Certificate.
- **Monetization Blueprints:** Skill-specific step-by-step guides on pitching, pricing, proposals, and closing clients.
- **Built-in AI Business Assistant:**
  - **Lead Discovery:** Generates targeted business lead lists/prospect profiles based on the user's skill and niche.
  - **Static Social Creatives (No Reels):** Generates static social media post copy + static image/card creatives for LinkedIn/X/Instagram (explicitly **no video reels**).
  - **Client Pipeline / CRM:** Tracks leads from discovery $\rightarrow$ drafted $\rightarrow$ contacted $\rightarrow$ replied $\rightarrow$ negotiating $\rightarrow$ won/lost.

**User Stories:**
- *US-5.1:* As a newly certified graduate, I want skill-specific pricing and outreach blueprints so I know how to sell my skill.
- *US-5.2:* As a graduate who struggles with outreach, I want the AI Business Assistant to help me discover leads, draft static social posts, and track my client pipeline.

---

## 4. Edge Cases: Stacked Penalty & Mastery Gate Math

| Scenario | System Behavior |
| :--- | :--- |
| **Partial Session Completion** | User owes $120\text{ min}$ on Day 2, completes $90\text{ min}$ before midnight. Deficit = $30\text{ min}$. Day 3 requirement = $60 + 30 = 90\text{ min}$. |
| **Failing Mastery Gate ($<50\%$) on a Penalty-Cleared Day** | User clears $120\text{ min}$ study, submits homework, scores $42\%$. Focus penalty is cleared ($P=0$), **but** Mastery Gate adds $+1$ day to `total_days` and re-assigns the same lesson for the next cycle (base $60\text{ min}$). |
| **Failing Mastery Gate Multiple Times** | Each failed submission $<50\%$ increments `extended_days` by $+1$ (or once per calendar day cycle) and keeps the user on the same `lesson_id` until a submission scores $\ge 50\%$. |
| **Browser Crash / Network Drop During Focus Lock** | Server-side heartbeat saves progress every 30s. If user reconnects within a 5-minute grace window, session resumes from last verified minute; otherwise, verified minutes are banked toward `completed_study_minutes`. |
| **Tab Switch / Fullscreen Exit** | Timer pauses immediately; warning overlay appears ("Locked by Zidd4You — Return to Fullscreen"). Violation is logged in `daily_logs.focus_violations_count`. |
| **Timezone Boundary (Midnight Rollover)** | Evaluated strictly against the user's saved IANA timezone (`users.timezone`) locked at onboarding (changes rate-limited to prevent gaming). |

---

## 5. UI Screens List (Phase 1 Web Platform)

1. **Landing & Auth Page (`/`, `/login`, `/signup`)**: High-contrast, kinetic GSAP/Three.js hero explaining the discipline-first philosophy.
2. **Skill Onboarding Wizard (`/onboarding`)**: Skill selector, proficiency level (180d / 90d / 30d), timezone confirmation, commitment pledge.
3. **Daily Command Dashboard (`/dashboard`)**: Today's required study time (base + stacked penalty), Mastery Gate status, streak, roadmap progress bar, and "Enter Focus Lock" CTA.
4. **Next-Day Homework Gate Modal/View (`/dashboard/gate`)**: 10-minute timer, submission editor (code/link/text/file), AI score & feedback breakdown, pass/fail +1 day notification.
5. **Focus Lock Kiosk Workspace (`/focus/[dailyLogId]`)**: Fullscreen "Locked by Zidd4You" environment with curated video/docs player, active timer, violation monitor, and post-session homework prompt.
6. **Roadmap & Curriculum Explorer (`/roadmap`)**: Visual timeline showing completed days, locked future days, and any `+1 Day` Mastery Gate extensions.
7. **Public Verified Portfolio (`/u/[username]` & `[username].zidd4you.com`)**: Public profile, verified hours, AI score metrics, project showcase, and certificate badge.
8. **Certificate Verification Page (`/verify/[certificateCode]`)**: Public lookup validating authenticity of a Zidd4You Mastery Certificate.
9. **Post-Mastery Business Suite (`/business`)**:
   - `/business/blueprints` — Skill-specific pitch & pricing playbooks.
   - `/business/assistant` — AI Lead Discovery & Static Social Post Generator (static only, no reels).
   - `/business/crm` — Kanban/table client pipeline tracker.
