# HANDOVER.md — Biên bản Bàn giao Dự án ENT203 Mastery

**Dự án:** ENT203 MASTERY – LEARN, PRACTICE & PASS  
**Phiên bản:** `1.0.0`  
**Ngày bàn giao:** 2026-12-13  
**Thư mục dự án:** `g:\PROJECT FPT\FA 2026 ENT203 TOP NOTCH2`

---

## 1. Bảng đối chiếu Nghiệm thu Tiêu chí Cuối cùng (Section XXII)

| Tiêu chí nghiệm thu | Trạng thái | Đường dẫn / Bằng chứng kiểm chứng |
|---|---|---|
| Nội dung học thực tế Unit 1–10 Top Notch 2 | **Đạt 100%** | `src/data/knowledge-base/` + `prisma/dev.db` (10 Units, 50 Lessons) |
| Đầy đủ 5 kỹ năng cốt lõi (Reading, Listening, Vocab, Grammar, Speaking) | **Đạt 100%** | `/grammar`, `/vocabulary`, `/reading`, `/listening`, `/speaking`, `/units/[id]` |
| Writing giữ bổ trợ, ENT303 loại khỏi phạm vi ENT203 | **Đạt 100%** | `DOCUMENT_AUDIT.md`, `SourceDocument` records trong DB |
| Hệ thống kiểm định kiến thức & sửa lỗi tài liệu gốc | **Đạt 100%** | `DOCUMENT_AUDIT.md`, `CORRECTION_LOG.md`, `scripts/verify-knowledge-base.ts` (0 lỗi) |
| Bài tập & giải thích đáp án 8 bước thông minh | **Đạt 100%** | `src/lib/grading.ts`, `src/components/ui/SharedUI.tsx` |
| Ngân hàng câu hỏi kiểm định vượt định mức tối thiểu | **Đạt 100%** | **1.131 câu hỏi** (320 Grammar, 330 Vocab, 181 Reading, 150 Listening, 150 Unseen Final Mock) + 170 Speaking/Posters |
| Lưu tiến độ thực tế trong Database (không số liệu giả) | **Đạt 100%** | SQLite `prisma/dev.db` (20 bảng), `GET /api/dashboard` |
| Phát hiện điểm yếu & Sổ tay lỗi sai (9 nhóm + Fix My Weaknesses) | **Đạt 100%** | `/mistakes`, `src/app/api/mistakes/route.ts` (yêu cầu ≥2 câu tương đương khác nhau) |
| Cơ chế học lại & Adaptive Mastery ≥90% | **Đạt 100%** | `src/lib/adaptive.ts`, `/roadmap`, `/units/[id]` |
| Điều kiện mở khóa Final Mock Test (5 bộ đề mới 100%) | **Đạt 100%** | `checkFinalMockUnlock()` + `POST /api/exams/start` (`403` khi khóa) |
| Chế độ thi thử nghiêm túc (Timer, Auto-save, Reload, Auto-submit, Không lộ đáp án) | **Đạt 100%** | `/mock-tests/[attemptId]`, `src/lib/exam-engine.ts` (verified via E2E) |
| Báo cáo chi tiết sau thi & so sánh lần trước | **Đạt 100%** | `finalizeExamAttempt()` + Post-Exam Report UI |
| AI Teacher tiếng Việt (hoạt động không cần API key + khóa khi thi) | **Đạt 100%** | `/ai-teacher`, `src/lib/ai-teacher.ts` (`423` khi thi) |
| Cram Mode (8 khung giờ `30m..14d` + Bảng công thức Unit 1–10) | **Đạt 100%** | `/cram`, `src/lib/cram-planner.ts` |
| Quản trị nội dung Admin CMS (Auth, Moderation, Import/Export, Backup/Restore) | **Đạt 100%** | `/admin`, `/api/admin/**` (`401` khi chưa đăng nhập Admin) |
| Đầy đủ 16 tài liệu bàn giao dự án | **Đạt 100%** | Xem danh sách mục 2 bên dưới |
| Kiểm thử Unit, Security, Content Gate, Build & Live E2E | **Đạt 100%** | Xem `TEST_REPORT.md` (100% PASS) |

---

## 2. Danh mục 16 Tài liệu Bàn giao tại Thư mục gốc
1. `README.md` — Hướng dẫn cài đặt, cấu hình, chạy, DB, Import/Export, AI API, Backup, Deploy, Kiểm thử, Troubleshooting.
2. `PROJECT.md` — Tổng quan dự án, phạm vi học thuật & bảng thống kê kho tri thức.
3. `ARCHITECTURE.md` — Sơ đồ kiến trúc, thiết kế 20 bảng CSDL và cơ chế bảo mật.
4. `AGENTS.md` — Quy tắc vận hành và quản trị nội dung kho mã nguồn.
5. `CLAUDE.md` — Tài liệu ngữ cảnh nhanh cho trợ lý & lập trình viên tiếp quản.
6. `TASKS.md` — Bảng theo dõi hoàn tất đầy đủ 10 Phases.
7. `HANDOVER.md` — Biên bản bàn giao nghiệm thu này.
8. `TEST_REPORT.md` — Báo cáo chi tiết toàn bộ kết quả kiểm thử thực đo.
9. `CHANGELOG.md` — Lịch sử phát hành phiên bản `1.0.0`.
10. `DOCUMENT_AUDIT.md` — Báo cáo kiểm định từng file trong 9 PDFs nguồn (382 trang).
11. `KNOWLEDGE_MAP.md` — Bản đồ phân loại kiến thức toàn bộ 10 Units & 5 kỹ năng.
12. `CONTENT_COVERAGE.md` — Ma trận độ phủ nguồn gốc vs sản phẩm bàn giao.
13. `CORRECTION_LOG.md` — Nhật ký chi tiết các lỗi Studocu đã phát hiện và sửa chữa.
14. `MISSING_CONTENT.md` — Danh mục nội dung thiếu ở tài liệu gốc & phương án bổ sung minh bạch.
15. `.env.example` — Mẫu biến môi trường (không hardcode secrets).
16. `.gitignore` — Loại trừ `node_modules`, `.next`, `.env`, `prisma/dev.db`.

---

## 3. Khởi chạy Nhanh sau Bàn giao
```bash
cd "g:\PROJECT FPT\FA 2026 ENT203 TOP NOTCH2"
npm run dev
# Truy cập: http://localhost:3000
# Tài khoản Learner mặc định: student@ent203.fpt.local / Student@2026!
# Tài khoản Admin mặc định:   admin@ent203.fpt.local / ENT203Admin@2026!
```

## 4. Lưu ý Vận hành & Gợi ý Mở rộng Tương lai
- **Bản quyền khi triển khai công khai:** 20 bài đọc từ bộ *ENT203 Reading Assignment* được đánh dấu `isPersonalStudyOnly: true` để phục vụ tự học cá nhân. Nếu đưa lên website thương mại công khai, Admin có thể unpublish 20 bài này trong `/admin` và sử dụng 10 bài đọc nguyên bản + các bài tự biên soạn/cấp phép bổ sung.
- **Audio lớp học chính thức:** Nếu nhà trường hoặc giảng viên cung cấp file MP3 hợp pháp cho từng Unit, Admin có thể gắn đường dẫn `audioUrl` trực tiếp cho từng bài trong `ListeningLesson` để thay thế giọng đọc TTS.
- **Chấm phát âm âm học chuyên sâu:** Hiện hệ thống giữ đúng cam kết trung thực — chỉ chấm rubric văn bản transcript (hoặc gửi trạng thái `PENDING_INSTRUCTOR`). Trong phiên bản v2, có thể tích hợp thêm API đánh giá phát âm âm vị (ví dụ Azure Pronunciation Assessment) phía backend nếu có ngân sách.
