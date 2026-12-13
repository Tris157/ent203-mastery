# AGENTS.md — Repository Engineering & Content Governance Rules

## 1. Mục tiêu kho mã nguồn
Kho mã nguồn này xây dựng và duy trì nền tảng **ENT203 MASTERY – LEARN, PRACTICE & PASS** cho môn học **ENT203 (Top Notch 2, Units 1–10)** tại Đại học FPT.

## 2. Bất biến học thuật (Academic Invariants)
1. **Phạm vi chuẩn:** Chỉ lấy nội dung cốt lõi thuộc *Top Notch Level 2 – Third Edition (Units 1–10)* cho 5 kỹ năng: Reading, Listening, Vocabulary, Grammar, Speaking.
2. **Không đưa Writing vào điểm thi chính thức** trừ khi có thông báo chính thức từ nhà trường; **không trộn ENT303 (Top Notch 3)** vào nội dung ENT203.
3. **Không đưa nội dung sai vào ngân hàng câu hỏi:** Mọi sửa đổi trong `src/data/knowledge-base/` bắt buộc vượt qua `npm run verify:content` (0 lỗi, 0 trùng lặp, 0 chuỗi lỗi Studocu đã ghi nhận trong `CORRECTION_LOG.md`).
4. **Minh bạch nguồn gốc:** Mọi mục nội dung phải khai báo `sourceType` (`SOURCE_DOCUMENT`, `CORRECTED_FROM_SOURCE`, `AI_AUTHORED`, `EXTERNAL_REFERENCE`).
5. **Trung thực đánh giá:**
   - Không giả lập điểm phát âm âm học nếu chỉ phân tích transcript.
   - Không giả danh audio TTS là audio chính thức của FPT/Pearson.
   - Không hiển thị điểm/biểu đồ giả cho người học mới.

## 3. Quy tắc kỹ thuật & Bảo mật
- Tuyệt đối không trả `correctAnswer`, `acceptedAnswersJson`, `explanationVi`, `evidenceQuote` trong API `/api/exams/[attemptId]` khi `status === "IN_PROGRESS"`.
- Mọi endpoint `/api/admin/**` bắt buộc gọi `requireAdmin()`.
- Không dùng `NEXT_PUBLIC_` cho bất kỳ secret hay AI API key nào.
- Mọi câu hỏi mới tạo qua Admin CMS phải qua trạng thái `PENDING_REVIEW` trước khi `published: true`.

## 4. Lệnh kiểm định bắt buộc trước khi bàn giao
```bash
npm run verify:content
npm run typecheck
npm test
npm run build
```
