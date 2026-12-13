# TASKS.md — ENT203 MASTERY EXECUTION TRACKER

**Project:** ENT203 MASTERY – LEARN, PRACTICE & PASS  
**Workspace:** `g:\PROJECT FPT\FA 2026 ENT203 TOP NOTCH2`  
**Last Updated:** 2026-12-13  
**Overall Status:** **ALL 10 PHASES COMPLETED & VERIFIED (100%)**

---

## Phase Progress Checklist

- [x] **PHASE 1: Audit toàn bộ tài liệu**
  - Located & read all 9 source PDFs in `g:\PROJECT FPT\ENT203 - TOP NOTCH 2 -FE 26` (382 pages total: 212/212 Studocu pages + 170 pages `Top Notch Level 2 - Third Edition.pdf`).
  - Identified triplicate Grammar PDFs, missing Unit 10 Speaking, 0 local audio MP3s, absent out-of-scope ENT303 file, and 65+ critical grammar/vocab/reading/speaking errors.
- [x] **PHASE 2: Chuẩn hóa nội dung và sửa lỗi**
  - Produced all 5 audit reports: `DOCUMENT_AUDIT.md`, `CORRECTION_LOG.md`, `KNOWLEDGE_MAP.md`, `CONTENT_COVERAGE.md`, `MISSING_CONTENT.md`.
  - Reconciled all curriculum rules against Pearson Top Notch 2 (3rd Edition) SSOT.
- [x] **PHASE 3: Xây dựng Knowledge Base và Database**
  - Initialized Next.js 15 + React 19 + TypeScript 5.8 + Tailwind CSS 3 + Recharts + Prisma 6 + SQLite.
  - Implemented 20-model Prisma schema (`prisma/schema.prisma`) and idempotent seeder (`prisma/seed.ts`).
  - Authored & seeded verified ENT203 Knowledge Base: **10 Units**, **21 Grammar Topics**, **250 Vocabulary items**, **320 Grammar Qs** (all 8 types), **330 Vocabulary Qs**, **30 Reading Passages (181 Qs)**, **30 Listening Lessons (150 Qs)**, **170 Speaking/Poster items** (100 Q&A + 30 Long-Turn + 20 Role-Plays + 20 Exam Posters), **5 Unseen Final Mock Tests (150 Qs)**, **26 Exam Templates** = **1,131 verified questions**.
  - Verified via `npm run verify:content` (0 errors, 0 duplicates, 0 forbidden Studocu strings, 0 Mock/Practice prompt overlap).
- [x] **PHASE 4: Thiết kế kiến trúc và UI/UX**
  - Clean academic Light/Dark theme, responsive collapsible 16-route Sidebar (`AppShell`), strict exam-mode header lock, accessible focus states, Loading/Empty/Error UI primitives.
- [x] **PHASE 5: Xây dựng các module học tập**
  - Implemented Units 1–10 Hub (`/units`, `/units/[id]`), Grammar Academy (`/grammar`), Vocabulary SRS Studio (`/vocabulary`), Reading Lab 3 modes (`/reading`), Listening Lab TTS Study/Exam modes (`/listening`), Speaking Simulator & 20 Visual Exam Posters (`/speaking`).
- [x] **PHASE 6: Xây dựng Adaptive Learning Engine**
  - Implemented Diagnostic Test, honest 0–100 Mastery Score (6 bands), strict ≥90% Mastery gate unlocking Units sequentially, Free Preview mode (no Mastery credit), SRS intervals (`10m → 1d → 3d → 7d → 14d`, never mastered in 1 pass).
- [x] **PHASE 7: Xây dựng AI Teacher và Mistake Book**
  - Implemented server-side bilingual AI Teacher (`/ai-teacher`) with offline verified pedagogical mode + optional OpenAI/Gemini backend API + strict `423` exam-session lock.
  - Implemented Mistake Book (`/mistakes`) across 9 error categories + **Fix My Weaknesses** multi-question resolution (requires ≥2 different equivalent questions passed).
- [x] **PHASE 8: Xây dựng Mock Test Engine**
  - Implemented Final Mock Mastery Gate (`403` when locked), 5 distinct unseen Final Mock Exams, strict Exam Runner (`/mock-tests/[attemptId]`): countdown timer, auto-save, reload resume, flagging, listening replay cap, tab-leave notice, auto-submit, zero answer leak via API, rich post-exam report & comparison.
- [x] **PHASE 9: Xây dựng Dashboard, Exam Analytics, Cram Mode, Settings & Admin Management**
  - Real-data Recharts Dashboard & Exam Analytics, honest Exam Readiness, 8-horizon Cram Mode (`30m..14d`) + printable Formula Sheet, Settings, and HMAC-authenticated Admin CMS (`/admin`) with Draft→Approve/Publish moderation, JSON/CSV Import/Export, and full SQLite Backup/Restore.
- [x] **PHASE 10: Kiểm định nội dung, kiểm thử, sửa lỗi và bàn giao**
  - Passed `npm run typecheck` (0 errors), `npm test` (13/13 Vitest tests), `npm run verify:content` (0 errors), `npm run build` (40/40 routes clean), and live HTTP E2E Smoke & Security suite (`scripts/e2e-smoke.ts` — 100% pass).
  - Delivered all 16 required project & handover documents.
- [x] **POST-LAUNCH UI REDESIGN (`/skill redesign` — Calm Academic Operate/Read System)**
  - Decluttered navigation shell (`AppShell.tsx`), unified warm porcelain/obsidian palette + single Cobalt accent (`globals.css`, `layout.tsx`), refined shared primitives with skeleton loaders & zero nested cards (`SharedUI.tsx`).
  - Rebuilt Dashboard (`src/app/page.tsx`) around 1 dynamic Next-Action hero card, flat 4-metric strip, collapsible 4-stage High-Score Study Playbook, scannable 10-Unit vertical progress list, and 3-tab analytics panel (`5 Kỹ năng` | `Mở khóa Mock` | `Lịch sử thi`).
  - Decluttered `/roadmap`, `/units`, and `/units/[id]` with guided 4-step Unit study sequence bar and underline tabs.
  - Re-verified `npm run verify:content` (0 errors), `npm run typecheck` (0 errors), `npm test` (13/13), `npm run build` (40/40 routes), and live desktop browser QA on `http://localhost:3000` (0 console/HTTP errors).
- [x] **MOTION POLISH & FE→ENT303 PROMOTION PATH (`/skill frontend` + `impeccable/animate.md`)**
  - Added 60fps GPU-composited motion tokens in `globals.css` (`cubic-bezier(0.16, 1, 0.3, 1)`, route entrance, capped list stagger, smooth `grid-template-rows` accordion, animated progress bars, anti-flicker child-lift cards, shimmer skeletons, tactile button press, soft pulse ring, intentional `prefers-reduced-motion` path) with zero new JS dependencies.
  - Integrated interactive 4-stage **FE ENT203 → Next Level (ENT303)** promotion tracker directly into Dashboard and Roadmap.
  - Re-verified `verify:content`, `typecheck`, `vitest` (13/13), `next build` (40/40 routes in 6.3s), and live browser QA on `http://localhost:3000` (0 console/HTTP errors).
- [x] **DYNAMIC COCKPIT & FRAMER MOTION UPGRADE (`/skill` + `ui-ux-pro-max` + `taste-skill` + `framer-motion`)**
  - Installed `framer-motion` and created reusable interactive primitives (`src/components/ui/MotionPrimitives.tsx`: pointer-tracking `SpotlightCard`, `AnimatedCounter`, glowing SVG `RadialMasteryRing`, `AnimatedProgressBar`).
  - Rebuilt Dashboard into an atmospheric Midnight Cockpit Hero (breathing aurora glow, shimmering CTA, SVG Mastery Ring, 3 live glass KPIs) + 5-Skill Interactive Bento Studio Dock + animated FE→ENT303 circuit pulse roadmap + 2-column Spotlight Unit grid + `layoutId` magnetic sliding tabs (`AppShell`, Dashboard, Unit Detail).
  - Upgraded `/vocabulary` flashcards to spring-physics **3D Flip Cards** (`rotateY(180deg)` with front/back faces).
  - Re-verified `verify:content`, `typecheck`, `vitest` (13/13), `next build` (40/40 routes in 10.5s), and live browser QA across `/`, `/vocabulary`, `/units/1` (0 console/HTTP errors).
- [x] **GITHUB, VERCEL PUBLIC PRODUCTION & INTERACTIVE STEP-BY-STEP STUDY GUIDE (`/guide`)**
  - Configured Serverless SQLite compatibility (`src/lib/prisma.ts`, `prisma/seed-template.db`, `rhel-openssl-3.0.x`), pushed public repo to `https://github.com/Tris157/ent203-mastery`, and deployed live to `https://ent203-mastery.vercel.app`.
  - Built dedicated interactive Step-by-Step Study Guide (`src/app/guide/page.tsx`) wired into Sidebar, Top Bar & Dashboard Hero: live progress-aware 5-step interactive tabs, 1-click Diagnostic & Unit launchers, persistent daily 60-minute study checklist, and 10-Unit FE Grammar Traps map.
  - Verified `verify:content`, `typecheck`, `vitest` (13/13), `next build` (41/41 routes), live HTTP `200` on `https://ent203-mastery.vercel.app/guide`, and interactive browser QA on `http://localhost:3000/guide` (0 console/HTTP errors).
- [x] **TEXTBOOK-GROUNDED EXAM BANK (`Top Notch Level 2 - Third Edition`) & 3-ROUND STUDY METHOD**
  - Extracted & verified all 10 Unit Reviews (`p.12–120`) and Grammar Boosters (`p.126–141`) from `Top Notch Level 2 - Third Edition.pdf`.
  - Authored **195 brand-new, page-cited, verified textbook exam questions** (`src/data/knowledge-base/textbook-bank-exams-1.ts`, `textbook-bank-exams-2.ts`, `textbook-exam-bank.ts`) across 7 dedicated textbook pools + 3 multi-unit skill drill composers = **10 immediately playable Textbook Exam Sets** (`TB-MIDTERM-U1-U5`, `TB-PROGRESS-U6-U10`, `TB-FULL-01..03`, `TB-DRILL-BOOSTER`, `TB-DRILL-TRAPS`, `TB-DRILL-VOCAB`, `TB-DRILL-READING`, `TB-DRILL-LISTENING`), bringing total bank to **1,326 verified questions** & **36 exam templates** with **0 overlap** against the 5 gated Final Mocks (`MOCK_1..MOCK_5`).
  - Upgraded `/mock-tests` (`src/app/mock-tests/page.tsx`) to Dynamic Cockpit UI with Framer Motion `SpotlightCard` & `layoutId` tabs, defaulting to the 10 open Top Notch 2 exams, plus collapsible **3-Round Exam-Bank Study Method** guide and textbook page reference badges (`sourcePage`) in post-exam reviews.
  - Re-seeded both local `prisma/dev.db` and clean Vercel `prisma/seed-template.db` (`1,326` questions), passed all 4 verification gates (`verify:content`, `typecheck`, `vitest`, `next build`), pushed to GitHub & redeployed live to Vercel Production.
