# CHANGELOG.md — Lịch sử Phát triển ENT203 Mastery

## [1.0.0] — 2026-12-13
### Added — Complete Initial Release (Phases 1–10)
- **Phase 1–2 (Audit & Verification):**
  - Đọc và kiểm định 100% 9 file PDF nguồn (382 trang), phát hiện và xử lý 3 bản trùng lặp Studocu, sửa hơn 100 lỗi ngữ pháp/từ vựng/đáp án đọc hiểu/nói, bổ sung toàn bộ Unit 10 Speaking bị thiếu.
  - Xuất bản 5 báo cáo kiểm định: `DOCUMENT_AUDIT.md`, `CORRECTION_LOG.md`, `KNOWLEDGE_MAP.md`, `CONTENT_COVERAGE.md`, `MISSING_CONTENT.md`.
- **Phase 3 (Knowledge Base & Database):**
  - Thiết kế schema Prisma SQLite 20 bảng (`prisma/schema.prisma`) và bộ seed idempotent (`prisma/seed.ts`).
  - Xây dựng kho tri thức chuẩn hóa: 10 Units, 21 Grammar Topics, 250 Vocabulary items, 320 Grammar Qs (đủ 8 định dạng), 330 Vocabulary Qs, 30 Reading Passages (181 Qs), 30 Listening Lessons (150 Qs), 170 Speaking/Poster items, 5 bộ Final Mock Tests hoàn toàn mới (150 Qs unseen pool) = **1.131 câu hỏi kiểm định**.
  - Xây dựng bộ kiểm định tự động `scripts/verify-knowledge-base.ts`.
- **Phase 4–9 (Full-Stack Engines, 20 APIs & 16 UI Pages):**
  - Core engines: HMAC-SHA256 Auth/RBAC, Smart Grading 8 bước, Adaptive Learning Mastery + SRS (10m/1d/3d/7d/14d), Strict Exam Engine (chống lộ đáp án, auto-save, reload resume, auto-submit, Final Mock gate), Speaking Transcript Evaluator (minh bạch không giả lập điểm phát âm âm học), Offline + Optional Backend LLM AI Teacher, Dynamic 8-Horizon Cram Planner.
  - 16 trang giao diện responsive Light/Dark Mode kèm biểu đồ Recharts thực tế và Admin Management CMS đầy đủ Import/Export JSON-CSV & Backup/Restore.
- **Phase 10 (Testing & Handover):**
  - Bộ Unit & Security Tests (Vitest), Live HTTP E2E Smoke Suite (`scripts/e2e-smoke.ts`), Production Build Verification và trọn bộ 16 tài liệu bàn giao dự án.
