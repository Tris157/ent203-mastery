# ARCHITECTURE.md — Kiến trúc Kỹ thuật Hệ thống ENT203 Mastery

## 1. Lựa chọn Công nghệ (Tech Stack) & Lý do Kiến trúc
| Tầng | Công nghệ | Lý do lựa chọn |
|---|---|---|
| Framework Full-stack | **Next.js 15 (App Router) + React 19 + TypeScript 5.8** | Kiến trúc thống nhất Frontend + Backend Route Handlers, type safety xuyên suốt, tối ưu triển khai cả local lẫn production. |
| Giao diện & Biểu đồ | **Tailwind CSS 3 + Lucide Icons + Recharts** | Thiết kế sạch, Responsive Desktop/Tablet/Mobile, Light/Dark Mode mượt, biểu đồ trực quan từ dữ liệu thực tế. |
| Cơ sở dữ liệu & ORM | **SQLite + Prisma ORM 6** | Phù hợp tối ưu cho hệ thống học cá nhân & lớp học (zero-config, một file `prisma/dev.db` duy nhất, dễ sao lưu/khôi phục JSON); dễ dàng chuyển đổi sang PostgreSQL chỉ bằng đổi `datasource.provider` trong `prisma/schema.prisma`. |
| Xác thực & Bảo mật | **bcryptjs + HMAC-SHA256 HttpOnly Cookie (`src/lib/auth.ts`) + Zod** | Không hardcode bí mật, kiểm tra đầu vào chặt bằng Zod, tách biệt nghiêm quyền `LEARNER` và `ADMIN`, bảo vệ toàn bộ `/api/admin/**`. |
| Kiểm thử tự động | **Vitest + TSX Integrity Gate + Live HTTP E2E Smoke Suite** | Đảm bảo toàn vẹn nội dung, chấm điểm, bảo mật API thi cử và tất cả 16 trang UI. |

## 2. Sơ đồ Kiến trúc Tổng thể
```mermaid
flowchart TD
    UI["16 Interactive Pages (Next.js App Router + AppShell)"] --> API["20 REST API Route Handlers (/api/**)"]
    API --> AUTH["Auth & RBAC Guard (HMAC-SHA256 HttpOnly Cookie)"]
    API --> GRADE["Smart Grading & Mistake Engine (src/lib/grading.ts)"]
    API --> ADAPT["Adaptive Mastery & SRS Engine (src/lib/adaptive.ts)"]
    API --> EXAM["Strict Exam Engine (src/lib/exam-engine.ts)"]
    API --> AI["Bilingual AI Teacher (Offline Engine + Optional Server LLM)"]
    API --> SPEAK["Speaking Rubric Evaluator (Transcript-Only, Non-Acoustic)"]
    API --> CRAM["Dynamic 8-Horizon Cram Planner (src/lib/cram-planner.ts)"]

    GRADE --> DB[("SQLite Database via Prisma ORM (20 Models)")]
    ADAPT --> DB
    EXAM --> DB
    AI --> DB
    SPEAK --> DB
    CRAM --> DB
```

## 3. Thiết kế Cơ sở dữ liệu (20 Models trong `prisma/schema.prisma`)
Đáp ứng đầy đủ 18 bảng yêu cầu cùng 2 bảng bổ trợ (`SpeakingAttempt`, `AiChatMessage`):
1. `User` — Học viên & Quản trị viên, ngày thi mục tiêu, mục tiêu học/ngày, trạng thái Diagnostic.
2. `SourceDocument` — 10 bản ghi kiểm định PDF nguồn.
3. `Unit` — Units 1–10 Top Notch 2 (ngưỡng Mastery cấu hình được).
4. `Lesson` — 50 bài học chuẩn (5 kỹ năng × 10 Unit).
5. `GrammarTopic` — 21 chuyên đề ngữ pháp đầy đủ công thức, dấu hiệu, bẫy và ví dụ phân tích.
6. `Vocabulary` — 250 từ lõi chuẩn IPA, phiên âm hỗ trợ, collocations, đồng/trái nghĩa.
7. `ReadingPassage` — 30 bài đọc (20 bài ENT203 kiểm định + 10 bài mới).
8. `ListeningLesson` — 30 bài nghe kịch bản đa lượt + khai báo nguồn âm thanh.
9. `SpeakingTopic` — 170 mục Speaking (Q&A, Long-Turn, Role-Play, Exam Poster JSON).
10. `SpeakingAttempt` — Bản ghi luyện nói transcript, nhận xét rubric, cờ `PENDING_INSTRUCTOR`.
11. `Question` — 1.131 câu hỏi kiểm định, phân chia pool rõ ràng (`PRACTICE`, `DIAGNOSTIC`, `MINI_TEST`, `MASTERY_TEST`, `RETEST`, `MOCK_1..MOCK_5`), cờ duyệt xuất bản `published` & `verificationStatus`.
12. `ExamTemplate` — 26 cấu hình đề thi (1 Diagnostic, 10 Mini, 10 Mastery, 5 Final Mock).
13. `ExamAttempt` — Phiên thi thực tế (thời điểm hết hạn `expiresAt`, lưu nháp `draftAnswersJson`, cờ xem lại `flaggedIdsJson`, đếm lượt nghe `listeningPlaysJson`, đếm rời tab `tabLeaveCount`, điểm & báo cáo sau thi).
14. `UserAnswer` — Lịch sử từng câu trả lời thật.
15. `Mistake` — Sổ tay lỗi sai theo 9 nhóm, theo dõi `retestQuestionIdsJson` bắt buộc đúng ≥ 2 câu tương đương khác nhau mới chuyển `resolved=true`.
16. `MasteryProgress` — Tiến độ Adaptive Learning từng Unit (lý thuyết, số câu thực hành, Mini Test, Mastery Test ≥ 90%, Retest, trạng thái `LOCKED | IN_PROGRESS | NEEDS_RETEST | MASTERED`).
17. `StudySession` — Thời lượng học thực tế theo từng module.
18. `ReviewSchedule` — Lịch ôn Spaced Repetition (`10m → 1d → 3d → 7d → 14d`).
19. `AiChatMessage` — Lịch sử hội thoại AI Teacher.
20. `ContentRevision` — Nhật ký kiểm duyệt, chỉnh sửa, import và restore của Admin.

## 4. Kiến trúc Bảo mật & Tính Toàn vẹn Thi cử
- **Chống lộ đáp án qua API thi:** `sanitizeExamQuestionForActiveAttempt()` xóa sạch `correctAnswer`, `acceptedAnswersJson`, `explanationVi`, `evidenceQuote` khỏi JSON trả về của `GET /api/exams/[attemptId]` trong suốt trạng thái `IN_PROGRESS`.
- **Khóa AI Teacher trong phiên thi:** `hasActiveExamLock()` kiểm tra các phiên `IN_PROGRESS` chưa hết hạn và trả HTTP `423 Locked` nếu người dùng gọi `/api/ai-teacher` khi đang thi.
- **Cổng mở khóa Final Mock Test:** `POST /api/exams/start` kiểm tra `checkFinalMockUnlock()` ở phía server và chặn bằng HTTP `403` nếu chưa đạt Mastery Gate.
- **Phân quyền Admin tuyệt đối:** Mọi route `/api/admin/**` bắt buộc gọi `requireAdmin()` xác thực chữ ký `HMAC-SHA256` trên HttpOnly cookie ứng với người dùng có `role === "ADMIN"` trong DB.
- **Kiểm duyệt xuất bản:** Câu hỏi mới tạo hoặc import từ Admin mặc định ở trạng thái `PENDING_REVIEW` (`published: false`), không bao giờ xuất hiện trong chế độ thi khi chưa được duyệt đủ đáp án và giải thích.
- **Bảo vệ API Key AI:** `OPENAI_API_KEY` / `GEMINI_API_KEY` chỉ được đọc ở server-side (`src/lib/ai-teacher.ts`), không bao giờ dùng tiền tố `NEXT_PUBLIC_` hay gửi xuống trình duyệt.
