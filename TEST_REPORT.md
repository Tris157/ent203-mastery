# TEST_REPORT.md — Báo cáo Kiểm thử & Nghiệm thu ENT203 Mastery

**Ngày kiểm thử:** 2026-12-13  
**Môi trường thực thi:** Windows, Node.js `v26.13.0`, npm `11.20.0`, Next.js `15.5.29`, Prisma `6.19.3` (SQLite), Vitest `3.2.7`  
**Kết luận chung:** **ĐẠT 100% — TOÀN BỘ CÁC CỔNG KIỂM ĐỊNH ĐỀU PASS (EXIT CODE 0)**

---

## 1. Tóm tắt Kết quả Kiểm thử Tự động

| Hạng mục kiểm thử | Lệnh thực thi | Kết quả | Chi tiết thực đo |
|---|---|---|---|
| **Content Integrity Gate** | `npm run verify:content` | **PASS (0 lỗi)** | 10 Units, 21 Grammar Topics, 250 Vocab, 320 Grammar Qs (đủ 8 dạng), 330 Vocab Qs, 30 Reading (181 Qs), 30 Listening (150 Qs), 170 Speaking/Posters, 5 Unseen Final Mocks (150 Qs) = **1.131 câu hỏi**; 0 trùng lặp; 0 đáp án/giải thích trống; 0 chuỗi lỗi Studocu; 0 trùng lặp Mock vs Practice. |
| **Database Seeding** | `npm run db:seed` | **PASS (exit 0)** | Đồng bộ idempotent 20 bảng SQLite (`prisma/dev.db`), tạo tài khoản Learner & Admin mặc định. |
| **TypeScript Static Check** | `npm run typecheck` | **PASS (0 lỗi)** | `tsc --noEmit` vượt qua toàn bộ mã nguồn Strict TypeScript. |
| **Unit & Security Tests** | `npm test` | **PASS (13/13)** | 2 test files (`grading-and-adaptive.test.ts`: 9 tests; `security-and-kb.test.ts`: 4 tests) pass 100%. |
| **Production Build & Lint** | `npm run build` | **PASS (40/40 routes)** | Next.js production build biên dịch trong 18.0s, kiểm tra ESLint & TypeScript sạch 0 lỗi, tạo đầy đủ 17 route UI + 20 route API. |
| **Live HTTP E2E & Security** | `scripts/e2e-smoke.ts` (trên `next start -p 3000`) | **PASS (100%)** | Kiểm chứng trực tiếp server thật trên cổng 3000 (chi tiết mục 3). |

---

## 2. Chi tiết Các Ca Kiểm thử Unit & Security (`npm test`)

### `tests/grading-and-adaptive.test.ts` (9/9 PASS)
1. Chấm chính xác câu trắc nghiệm MCQ và từ chối câu sai/bỏ trống.
2. Chuẩn hóa dấu câu, khoảng trắng, viết hoa và mở rộng dạng viết tắt (`I'm` ↔ `I am`, `haven't` ↔ `have not`, `didn't use to` ↔ `did not use to`) cho bài điền từ / viết lại câu.
3. Từ chối thẳng các mẫu ngữ pháp sai nổi tiếng từ tài liệu Studocu (`I have never play`, `fill up it`, `spend time to help`).
4. SRS không đánh dấu từ `MASTERED` chỉ sau 1 hoặc 2 lần đúng (lần 1 → `LEARNING` 10 phút; lần 2 → `REVIEWING` 1 ngày; lần 3 → `MASTERED` 3 ngày → 7 ngày → 14 ngày).
5. Khi người học quên từ (lapse), SRS reset chuỗi đúng về `0` và hẹn ôn lại sau `10 phút`.
6. Phân loại chính xác 6 mức Mastery Band (`0–49 Mất gốc`, `50–69 Chưa thành thạo`, `70–84 Cần luyện thêm`, `85–89 Đạt cơ bản`, `90–94 Thành thạo`, `95–100 Thành thạo cao`).
7. Tính toán Exam Readiness trả về `0` khi người học chưa có bài làm thật (không giả lập dữ liệu) kèm khuyến cáo minh bạch không phải cam kết điểm thi thật.
8. Speaking Evaluator bắt chính xác các bẫy ngữ pháp ENT203 (`would rather to`, `spend time to help`, `have never play`) và luôn kèm disclaimer không giả lập điểm phát âm âm học.
9. Speaking Evaluator trả về `rubricScore: null` và `evaluationStatus: "PENDING_INSTRUCTOR"` khi người học yêu cầu giảng viên chấm thủ công.

### `tests/security-and-kb.test.ts` (4/4 PASS)
1. Ký và xác thực token phiên `HMAC-SHA256`, từ chối token bị giả mạo chữ ký hoặc đã hết hạn.
2. `sanitizeExamQuestionForActiveAttempt()` xóa sạch hoàn toàn `correctAnswer`, `acceptedAnswersJson`, `explanationVi`, `evidenceQuote` khỏi payload trả về trong lúc thi `IN_PROGRESS`.
3. Kiểm chứng toàn bộ định mức tối thiểu của Knowledge Base (≥300 Grammar, ≥300 Vocab, 30 Reading, 30 Listening / ≥150 Qs, 170 Speaking/Posters, ≥5 Final Mocks).
4. Kiểm chứng 150 câu trong 5 bộ Final Mock Tests có **0%** câu trùng prompt với ngân hàng luyện tập.

---

## 3. Chi tiết Kiểm thử E2E & Bảo mật trên Server Production Thật (`scripts/e2e-smoke.ts`)
Thực thi trực tiếp với `npx next start -p 3000`:
- ✔ **17/17 đường dẫn UI** (`/`, `/roadmap`, `/units`, `/units/1`, `/grammar`, `/vocabulary`, `/reading`, `/listening`, `/speaking`, `/ai-teacher`, `/mistakes`, `/practice`, `/mock-tests`, `/analytics`, `/cram`, `/settings`, `/admin`) trả về `HTTP 200`.
- ✔ **Phân quyền Admin:** `GET /api/admin/overview` không đăng nhập bị chặn bằng `HTTP 401`.
- ✔ **Admin CRUD & Export/Backup:** Đăng nhập Admin nhận cookie ký `ent203_session`, gọi `GET /api/admin/overview` (`200`, xác nhận ≥1.100 câu hỏi), tải `GET /api/admin/backup` (`schemaVersion 1.0.0`, 10 Units), xuất `GET /api/admin/import-export?entity=vocabulary&format=csv` hợp lệ.
- ✔ **Cổng mở khóa Final Mock Test:** Gọi `POST /api/exams/start` vào đề Final Mock khi chưa đạt Mastery Gate bị chặn bằng `HTTP 403 FINAL_MOCK_LOCKED`.
- ✔ **Chống lộ đáp án API thi:** Khởi chạy Diagnostic Test (`IN_PROGRESS`), kiểm tra mọi câu hỏi trong `GET /api/exams/[attemptId]` — **0%** trường `correctAnswer` hay `explanationVi` xuất hiện.
- ✔ **Khóa AI Teacher trong phiên thi:** Gọi `POST /api/ai-teacher` khi có bài thi `IN_PROGRESS` bị chặn bằng `HTTP 423 Locked`.
- ✔ **Tự động lưu & Khôi phục sau Reload:** `PATCH /api/exams/[attemptId]` lưu đáp án nháp + câu đánh dấu cờ xem lại, gọi lại `GET` xác nhận khôi phục nguyên vẹn từ SQLite.
- ✔ **Chấm bài & Mistake Book (Fix My Weaknesses):** `POST /api/exams/[attemptId]` chấm điểm server-side, tự động ghi lỗi sai vào Mistake Book, và `GET /api/mistakes?mode=fix-session` sinh ra câu hỏi tương đương **KHÁC ID** so với câu gốc làm sai.
- ✔ **Dọn sạch dữ liệu kiểm thử:** Xóa sạch phiên E2E tổng hợp sau khi test hoàn tất để tài khoản học viên khởi đầu sạch sẽ (`0` điểm giả).

---

## 4. Các lỗi đã phát hiện & xử lý trong quá trình Kiểm thử
1. **Substring false-positive trong Content Gate (`scripts/verify-knowledge-base.ts`):** Chuỗi cấm `"have never play"` khớp nhầm `"have never played"` và `"ever drink"` khớp nhầm `"never drink"`. → **Đã sửa:** Chuyển sang biểu thức chính quy có ranh giới từ (`/\bhave never play\b/i`, `/\bever drink\b/i`), vượt qua 100%.
2. **Thiếu thuộc tính `title` trong interface `AdminOverview.sourceDocuments` (`src/app/admin/page.tsx`):** Phát hiện bởi `tsc --noEmit`. → **Đã sửa:** Bổ sung `title: string`, biên dịch 0 lỗi.
3. **Đồng bộ số liệu tài liệu (`CONTENT_COVERAGE.md`):** Chỉnh khớp 100% giữa báo cáo kiểm định và cơ sở dữ liệu thực tế (21 Grammar Topics, 320 Grammar Qs, 250 Vocab, 330 Vocab Qs, 30 Reading / 181 Qs, 30 Listening / 150 Qs, 170 Speaking/Posters, 5 Final Mocks / 150 Qs = 1.131 câu hỏi).
