# CLAUDE.md — Assistant & Contributor Quick Context

## Project Summary
**ENT203 MASTERY – LEARN, PRACTICE & PASS** is a Next.js 15 + React 19 + TypeScript + Tailwind CSS + Recharts + Prisma SQLite full-stack Adaptive Learning & Exam Mastery platform for FPT University **ENT203 (Top Notch 2, Units 1–10)**.

## Key Paths
- `prisma/schema.prisma` — 20-model SQLite schema (`User`, `Unit`, `GrammarTopic`, `Vocabulary`, `ReadingPassage`, `ListeningLesson`, `SpeakingTopic`, `Question`, `ExamTemplate`, `ExamAttempt`, `Mistake`, `MasteryProgress`, `ReviewSchedule`, etc.)
- `prisma/seed.ts` — Idempotent database seeder (1,131 verified questions, 250 vocab, 21 grammar topics, 30 reading passages, 30 listening lessons, 170 speaking/poster items, 26 exam templates)
- `src/data/knowledge-base/` — Modular audited ENT203 Knowledge Base
- `src/lib/` — Core engines: `prisma.ts`, `auth.ts`, `grading.ts`, `adaptive.ts`, `exam-engine.ts`, `speaking-evaluator.ts`, `ai-teacher.ts`, `cram-planner.ts`
- `src/app/api/` — 20 REST API route handlers (strict exam answer redaction, Final Mock mastery gate, Admin HMAC auth guard)
- `src/app/` — 16 interactive responsive Light/Dark pages + strict exam runner
- `scripts/verify-knowledge-base.ts` — Automated content integrity gate (`npm run verify:content`)
- `scripts/e2e-smoke.ts` — Live HTTP E2E & security verification suite (`npm run test:e2e`)

## Essential Commands
```bash
npx prisma generate
npx prisma db push
npm run verify:content
npm run db:seed
npm run typecheck
npm test
npm run build
npm run dev
```

## Critical Guardrails
1. Never bypass Final Mock Mastery Gate or leak `correctAnswer`/`explanationVi` during `IN_PROGRESS` exams.
2. Never mark a vocabulary word mastered after 1 correct answer (requires >=3 consecutive multi-interval SRS reviews: 10m → 1d → 3d → 7d → 14d).
3. Never resolve a Mistake Book entry on the exact same question ID (requires >=2 different equivalent retest questions).
4. Keep `OPENAI_API_KEY` / `GEMINI_API_KEY` strictly server-side; offline AI Teacher mode must always stay functional without external keys.
