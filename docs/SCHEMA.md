# Database Schema: Zidd4You (Cloud Firestore & Security Rules)

Zidd4You uses **Cloud Firestore** with top-level collections (for clean indexing, security rules, and server-side queries) and strict **Firestore Security Rules (`firestore.rules`)** + **Firebase Storage Rules (`storage.rules`)**.

---

## 1. Collection Relationships

```mermaid
erDiagram
    users ||--o{ roadmaps : owns
    roadmaps ||--o{ roadmap_lessons : contains
    roadmaps ||--o{ daily_logs : tracks
    daily_logs ||--o{ penalties : generates
    daily_logs ||--o{ homework_submissions : requires
    users ||--o{ portfolios : owns
    roadmaps ||--o| portfolios : certifies
    users ||--o{ leads : manages
    users ||--o{ payments : logs
```

---

## 2. Firestore Collections

### 2.1 `users/{userId}`
Document ID matches `request.auth.uid`.

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Firebase Auth UID |
| `username` | `string` | Unique lowercase handle (`^[a-z0-9_-]{3,30}$`) |
| `full_name` | `string` | Display name on certificate |
| `email` | `string` | User email |
| `avatar_url` | `string \| null` | Profile avatar URL |
| `timezone` | `string` | IANA timezone for midnight rollover |
| `current_streak` | `number` | Consecutive completed days (server-mutated) |
| `longest_streak` | `number` | Best historical streak (server-mutated) |
| `total_focus_minutes` | `number` | Lifetime verified study minutes (server-mutated) |
| `is_paid` | `boolean` | Active SaaS access flag (server-mutated) |
| `plan` | `string` | `'free' \| 'pro_monthly' \| 'pro_mastery'` (server-mutated) |
| `plan_expires_at` | `timestamp \| null` | Subscription expiration (server-mutated) |
| `payment_id` | `string \| null` | Latest gateway payment ID (server-mutated) |
| `order_id` | `string \| null` | Latest gateway order ID (server-mutated) |
| `payment_gateway` | `'razorpay' \| 'stripe' \| null` | Active payment provider (server-mutated) |
| `paid_at` | `timestamp \| null` | Latest payment timestamp (server-mutated) |
| `created_at` | `timestamp` | Account creation timestamp |
| `updated_at` | `timestamp` | Last update timestamp |

---

### 2.2 `roadmaps/{roadmapId}`
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Roadmap document ID |
| `user_id` | `string` | Owner UID |
| `skill_slug` | `string` | e.g., `'fullstack-web'`, `'ui-ux-design'` |
| `skill_title` | `string` | Human-readable skill name |
| `level` | `'beginner' \| 'intermediate' \| 'master'` | Proficiency tier |
| `base_days` | `180 \| 90 \| 30` | Initial roadmap duration |
| `extended_days` | `number` | Days added by `<50%` Mastery Gate fails (server-mutated) |
| `total_days` | `number` | `base_days + extended_days` (server-mutated) |
| `current_day_index` | `number` | Active curriculum day (server-mutated) |
| `status` | `'active' \| 'completed' \| 'paused'` | Roadmap state |
| `started_at` | `timestamp` | Enrollment timestamp |
| `completed_at` | `timestamp \| null` | Completion timestamp |

---

### 2.3 `roadmap_lessons/{lessonId}`
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Lesson document ID |
| `roadmap_id` | `string` | Parent roadmap ID |
| `user_id` | `string` | Owner UID |
| `day_index` | `number` | Curriculum day number (`1..base_days`) |
| `title` | `string` | Lesson title |
| `resources` | `array<map>` | `[{ type: 'youtube'\|'docs'\|'github'\|'paid', title, url, duration_min }]` |
| `homework_prompt` | `string` | 10-minute practical task instructions |
| `grading_rubric` | `map` | Criteria used by AI evaluator |

---

### 2.4 `daily_logs/{dailyLogId}`
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Daily log ID (e.g., `${roadmapId}_${logDate}`) |
| `user_id` | `string` | Owner UID |
| `roadmap_id` | `string` | Active roadmap ID |
| `lesson_id` | `string` | Assigned lesson ID |
| `log_date` | `string` | `YYYY-MM-DD` in user's timezone |
| `base_study_minutes` | `number` | Minimum `60` |
| `penalty_minutes` | `number` | Stacked minutes from prior day (server-mutated) |
| `target_study_minutes` | `number` | `base_study_minutes + penalty_minutes` |
| `completed_study_minutes` | `number` | Server-verified active minutes (server-mutated) |
| `last_heartbeat_at` | `timestamp \| null` | Last verified Focus Lock ping (server-mutated) |
| `focus_violations_count` | `number` | Tab switch / fullscreen exit count (server-mutated) |
| `homework_gate_status` | `'locked' \| 'pending' \| 'passed' \| 'failed'` | Next-day 10-min gate status (server-mutated) |
| `status` | `'pending' \| 'in_progress' \| 'completed' \| 'missed'` | Daily cycle status (server-mutated) |
| `created_at` | `timestamp` | Creation timestamp |

---

### 2.5 `penalties/{penaltyId}`
Immutable audit ledger written exclusively by `firebase-admin`.

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Penalty ID |
| `user_id` | `string` | Learner UID |
| `roadmap_id` | `string` | Roadmap ID |
| `source_daily_log_id` | `string` | Day where deficit occurred |
| `target_daily_log_id` | `string \| null` | Day receiving stacked minutes |
| `deficit_minutes` | `number` | Uncompleted minutes carried forward (`> 0`) |
| `status` | `'active' \| 'cleared' \| 'rolled_over'` | Current state |
| `created_at` | `timestamp` | Creation timestamp |
| `cleared_at` | `timestamp \| null` | Clearance timestamp |

---

### 2.6 `homework_submissions/{submissionId}`
Written and scored exclusively by `firebase-admin` via `/api/homework/evaluate`.

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Submission ID |
| `daily_log_id` | `string` | Associated daily log ID |
| `user_id` | `string` | Learner UID |
| `lesson_id` | `string` | Lesson evaluated |
| `submission_type` | `'code' \| 'link' \| 'text' \| 'file'` | Format of proof-of-work |
| `content` | `string \| null` | Code, URL, or written response |
| `file_url` | `string \| null` | Firebase Storage path/URL |
| `ai_provider` | `string` | e.g., `'gemini'`, `'qwen'`, `'sarvam-vision'`, `'ollama'` |
| `ai_score` | `number` | `0..100` |
| `ai_feedback` | `map` | `{ summary, strengths, improvements }` |
| `passed` | `boolean` | `ai_score >= 50` |
| `triggered_extension` | `boolean` | `true` if `< 50%` added `+1 day` |
| `attempt_number` | `number` | Attempt counter |
| `submitted_at` | `timestamp` | Submission timestamp |

---

### 2.7 `portfolios/{portfolioId}`
Issued exclusively by `firebase-admin` upon roadmap completion.

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Portfolio ID |
| `user_id` | `string` | Graduate UID |
| `roadmap_id` | `string` | Completed roadmap ID |
| `username` | `string` | Public handle |
| `certificate_code` | `string` | Verifiable ID (e.g., `Z4Y-2026-8F3A9C`) |
| `total_verified_hours` | `number` | Sum of verified Focus Lock hours |
| `longest_streak` | `number` | Peak streak achieved |
| `avg_ai_score` | `number` | Mean AI score across passed gates |
| `featured_projects` | `array<map>` | Top graded submissions |
| `is_public` | `boolean` | Visibility toggle (owner-editable) |
| `issued_at` | `timestamp` | Certificate issue timestamp |

---

### 2.8 `leads/{leadId}`
Unlocked only when `portfolios` contains a document for the user (`hasVerifiedPortfolio()`).

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Lead ID |
| `user_id` | `string` | Graduate UID |
| `roadmap_id` | `string` | Qualifying completed roadmap ID |
| `business_name` | `string` | Target client / company |
| `contact_info` | `map` | `{ email, website, social_handle, location }` |
| `source` | `'ai_discovery' \| 'manual' \| 'inbound'` | Lead source |
| `pipeline_stage` | `'discovered' \| 'drafted' \| 'contacted' \| 'replied' \| 'negotiating' \| 'won' \| 'lost'` | CRM stage |
| `ai_outreach_draft` | `string \| null` | AI-generated pitch |
| `ai_static_creative_url` | `string \| null` | Static social post image (no reels) |
| `notes` | `string \| null` | User notes |
| `next_follow_up_at` | `timestamp \| null` | Follow-up reminder |
| `created_at` | `timestamp` | Created timestamp |
| `updated_at` | `timestamp` | Updated timestamp |

---

### 2.9 `payments/{eventId}`
Immutable SaaS payment & webhook audit ledger written exclusively by `firebase-admin`.

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Matches `event_id` for idempotency |
| `user_id` | `string` | Paying user UID |
| `event_id` | `string` | Gateway webhook event ID |
| `payment_gateway` | `'razorpay' \| 'stripe'` | Payment provider |
| `payment_id` | `string` | Gateway payment ID |
| `order_id` | `string \| null` | Gateway order ID |
| `plan` | `string` | Purchased SaaS plan |
| `amount_minor` | `number` | Amount in smallest currency unit |
| `currency` | `string` | ISO 4217 currency code |
| `status` | `'created' \| 'authorized' \| 'captured' \| 'failed' \| 'refunded'` | Lifecycle status |
| `raw_payload` | `map` | Sanitized webhook metadata |
| `created_at` | `timestamp` | Creation timestamp |

---

## 3. Security Rules Summary (`firestore.rules` & `storage.rules`)

- **Default Deny:** All unmatched paths are denied.
- **Server-Authoritative Lock:** `penalties`, `homework_submissions`, `payments`, and critical fields on `users` (`current_streak`, `longest_streak`, `total_focus_minutes`, `is_paid`, `plan`, etc.), `roadmaps` (`extended_days`, `total_days`, `current_day_index`, `status`), `daily_logs` (`completed_study_minutes`, `penalty_minutes`, `homework_gate_status`, `status`), and `portfolios` (`certificate_code`, `total_verified_hours`, `avg_ai_score`) cannot be written by client SDKs—only by `firebase-admin`.
- **Public Portfolio Read:** `portfolios` allows public `get`/`list` only when `resource.data.is_public == true`.
- **Post-Mastery Gate:** `leads` read/write requires `request.auth.uid == user_id` **and** `exists(/databases/$(database)/documents/portfolios/$(request.auth.uid))` (or verified portfolio doc).
