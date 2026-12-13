# ENT203 MASTERY – LEARN, PRACTICE & PASS

> Hệ thống học tập thích ứng (**Adaptive Learning**) và luyện thi kết thúc Level **ENT203 – Top Notch 2 (Units 1–10)** tại Đại học FPT.  
> **Triết lý:** Không học vẹt • Không bỏ qua lỗ hổng kiến thức • Không đánh giá năng lực bằng số trang đã đọc • Học hiểu → Thực hành → Sửa lỗi → Kiểm tra lại → Thành thạo ≥90% → Thi thử tổng hợp.

---

## 1. Tính năng cốt lõi (16 Trang & 5 Kỹ năng ENT203)
1. **Dashboard (`/`)** — Theo dõi tiến độ thực tế, Exam Readiness (không giả lập số liệu), biểu đồ Recharts 5 kỹ năng & lịch sử điểm, cổng mở khóa Final Mock Test.
2. **Learning Roadmap (`/roadmap`)** — Lộ trình Adaptive Learning Unit 1–10 (bắt buộc đạt ≥90% Mastery Test + xóa sạch lỗi trọng tâm để mở khóa Unit tiếp theo; hỗ trợ chế độ *Xem trước tự do* không tính Mastery).
3. **Units 1–10 (`/units`, `/units/[id]`)** — Đầy đủ 10 Unit Top Notch 2 (Tổng quan, Mục tiêu, Vocabulary, Grammar, Reading, Listening, Speaking, Thực hành, Mini Test, Mastery Test, Tổng kết lỗi sai).
4. **Grammar Academy (`/grammar`)** — 21 chuyên đề ngữ pháp từ mất gốc (phân tích từng thành phần câu, bẫy người Việt, mẹo nhớ) + 320 câu hỏi đủ 8 định dạng + chấm thông minh 8 bước.
5. **Vocabulary SRS (`/vocabulary`)** — 250 từ lõi chuẩn IPA + phiên âm hỗ trợ + collocations + 330 câu hỏi; 7 chế độ học (Flashcards, Anh–Việt, Việt–Anh, Nghe & Chọn, Nghe & Chép chính tả, Ghép nghĩa, Ngân hàng câu) + Spaced Repetition **10 phút → 1 ngày → 3 ngày → 7 ngày → 14 ngày** (không đánh dấu đã thuộc chỉ sau 1 lần đúng).
6. **Reading Lab (`/reading`)** — 30 bài đọc (20 bài ENT203 Assignment đã kiểm định sửa lỗi đáp án + 10 bài mới Unit 1–10, 181 câu hỏi) với 3 chế độ: *Guided* (dịch từng đoạn, từ khóa, glossary), *Practice* (gợi ý), *Exam* (đồng hồ, khóa dịch/gợi ý).
7. **Listening Lab (`/listening`)** — 30 bài nghe / 150 câu hỏi phủ đều Unit 1–10 với giọng đọc Web Speech API TTS (Play/Pause/Replay, 0.75x–1.2x, nghe từng câu, giọng nam/nữ), chế độ Học vs Thi thử (giới hạn 2 lượt, khóa transcript) và khai báo minh bạch không phải audio chính thức FPT/Pearson.
8. **Speaking Simulator (`/speaking`)** — 100 Q&A + 30 chủ đề nói dài + 20 Role-Play + 20 **Interactive Exam Posters** (đã bổ sung đầy đủ Unit 10!). Hỗ trợ thu âm micro, nghe lại, Speech-to-Text, ẩn bài mẫu, đồng hồ giám khảo, phân tích transcript trung thực (không giả lập điểm phát âm âm học) và tùy chọn gửi chờ giảng viên chấm.
9. **AI Teacher (`/ai-teacher`)** — Giáo viên tiếng Anh cá nhân dạy bằng tiếng Việt, hoạt động đầy đủ ở chế độ nội bộ không cần API key và hỗ trợ kết nối OpenAI/Gemini phía server; tự động khóa trong phiên thi.
10. **Mistake Book (`/mistakes`)** — Tự động ghi nhận lỗi sai theo 9 nhóm, chức năng **Fix My Weaknesses** tạo bài kiểm tra lại bằng câu hỏi tương đương *khác nhau* (cần đúng ≥2 câu khác nhau mới đóng lỗi).
11. **Practice Arena (`/practice`)** — Bộ tạo bài luyện tổng hợp theo Unit, Kỹ năng, Độ khó + Diagnostic Test đầu vào.
12. **Mock Test Center (`/mock-tests`, `/mock-tests/[attemptId]`)** — 1 Diagnostic Test, 10 Mini Tests, 10 Mastery Tests và **5 bộ Final Mock Test mô phỏng hoàn toàn mới** (150 câu riêng biệt không trùng bài tập). Chế độ thi nghiêm túc: đồng hồ đếm ngược, tự động lưu nháp, khôi phục khi reload, đánh dấu xem lại, giới hạn lượt nghe, cảnh báo rời tab, tự động nộp khi hết giờ, khóa AI & lý thuyết, tuyệt đối không lộ đáp án qua API.
13. **Exam Analytics (`/analytics`)** — Biểu đồ Radar 5 kỹ năng, cột Mastery 10 Unit và đề xuất 3 Unit ưu tiên cải thiện.
14. **Cram Mode (`/cram`)** — 8 mốc thời gian ôn cấp tốc (`30 phút`, `1 giờ`, `3 giờ`, `6 giờ`, `1 ngày`, `3 ngày`, `7 ngày`, `14 ngày`) + Bảng công thức Grammar Unit 1–10 in được.
15. **Settings (`/settings`)** — Cài đặt tên, ngày thi, mục tiêu học/ngày, Light/Dark Mode, kiểm tra giọng TTS, chuyển tài khoản Học viên/Admin.
16. **Admin CMS (`/admin`)** — Đăng nhập quản trị viên bắt buộc, thêm/sửa/xóa nội dung, quy trình kiểm duyệt trước khi xuất bản (`PENDING_REVIEW → VERIFIED/published`), điều chỉnh ngưỡng Mastery & đề thi, xem báo cáo kiểm định tài liệu, Import/Export JSON-CSV và Backup/Restore toàn bộ CSDL.

---

## 2. Yêu cầu môi trường & Cài đặt

### Yêu cầu hệ thống
- **Node.js** `>= 20.x` (đã kiểm chứng ổn định trên Node `v26.13.0`)
- **npm** `>= 10.x`
- Trình duyệt hiện đại (Chrome / Edge khuyến nghị để dùng tối ưu Web Speech API TTS & STT)

### Bước 1: Cài đặt thư viện
```bash
npm install
```
*(Nếu dùng npm 11+ chặn postinstall script, phê duyệt Prisma & esbuild một lần:)*
```bash
npm install-scripts approve @prisma/client prisma @prisma/engines esbuild
```

### Bước 2: Cấu hình biến môi trường (`.env`)
Sao chép `.env.example` thành `.env` và tùy chỉnh nếu cần:
```bash
cp .env.example .env
```
Các biến quan trọng trong `.env`:
- `DATABASE_URL="file:./dev.db"` — Đường dẫn SQLite (hoặc chuỗi kết nối PostgreSQL nếu chuyển provider).
- `SESSION_SECRET="..."` — Chuỗi bí mật ký cookie `HMAC-SHA256` (bắt buộc đổi chuỗi ngẫu nhiên dài ≥32 ký tự khi deploy production).
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — Tài khoản Admin khởi tạo khi chạy seed.
- `OPENAI_API_KEY` hoặc `GEMINI_API_KEY` *(tùy chọn)* — Chỉ chạy phía server cho AI Teacher nâng cao.

### Bước 3: Khởi tạo Database & Nạp Kho tri thức đã kiểm định
```bash
npx prisma generate
npx prisma db push
npm run verify:content
npm run db:seed
```
Tài khoản mặc định sau khi seed (môi trường học cá nhân/local):
- **Học viên (Learner):** `student@ent203.fpt.local` / `Student@2026!`
- **Quản trị viên (Admin):** `admin@ent203.fpt.local` / `ENT203Admin@2026!`

### Bước 4: Khởi chạy ứng dụng
- Chế độ phát triển (Development):
```bash
npm run dev
```
- Chế độ sản phẩm (Production):
```bash
npm run build
npm run start
```
Mở trình duyệt tại: **http://localhost:3000**

---

## 3. Cấu hình AI API (Tùy chọn)
Hệ thống AI Teacher **hoạt động đầy đủ ngoại tuyến (Offline Mode)** ngay cả khi không cấu hình bất kỳ API key nào, nhờ bộ tri thức ENT203 đã kiểm định trong SQLite.

Nếu muốn kết nối thêm LLM từ backend:
1. Mở `.env` và điền `OPENAI_API_KEY="sk-..."` (hoặc `GEMINI_API_KEY="..."`).
2. Khởi động lại server Next.js.
3. API key **chỉ được đọc ở server** (`src/lib/ai-teacher.ts`), tuyệt đối không bao giờ lộ ra trình duyệt. Nếu API ngoài lỗi hoặc hết hạn mức, hệ thống tự động fallback mượt về Giáo viên nội bộ.

---

## 4. Import / Export tài liệu & Backup / Restore
1. Đăng nhập tài khoản Admin tại `/admin` (hoặc `/settings`).
2. Vào tab **Import / Export & Backup / Restore**:
   - **Export:** Tải toàn bộ `Vocabulary` hoặc `Questions` ra định dạng `.json` hoặc `.csv`.
   - **Import:** Dán JSON/CSV để nhập hàng loạt. Câu hỏi nhập mới tự động vào hàng chờ `PENDING_REVIEW` (`published=false`) để kiểm duyệt trước khi xuất hiện trong đề thi.
   - **Backup:** Nhấn *Tải bản sao lưu (Backup JSON)* để xuất ảnh chụp toàn bộ CSDL (`schemaVersion 1.0.0`).
   - **Restore:** Dán nội dung tệp backup JSON và nhấn *Khôi phục dữ liệu* để khôi phục an toàn (có ghi nhật ký `ContentRevision`).

---

## 5. Kiểm thử tự động
```bash
# 1. Kiểm định toàn vẹn 1.131 câu hỏi, 0 lỗi Studocu, 0 trùng lặp
npm run verify:content

# 2. Kiểm tra kiểu TypeScript chặt chẽ
npm run typecheck

# 3. Chạy Unit & Security Tests (Vitest)
npm test

# 4. Chạy Live E2E Smoke & Security Test (khi server đang chạy tại cổng 3000)
npm run test:e2e
```
Chi tiết kết quả chạy thực tế xem tại [TEST_REPORT.md](./TEST_REPORT.md).

---

## 6. Triển khai (Deploy)
- **VPS / Node.js Server (SQLite hoặc PostgreSQL):**
  1. Thiết lập biến môi trường production (`SESSION_SECRET` mạnh, đổi `ADMIN_PASSWORD`).
  2. Chạy `npx prisma generate && npx prisma db push && npm run db:seed`.
  3. Chạy `npm run build && npm run start` sau reverse proxy (Nginx/Caddy với HTTPS).
- **Vercel / Serverless Cloud:**
  - Chuyển `provider = "postgresql"` trong `prisma/schema.prisma`, trỏ `DATABASE_URL` về Neon/Supabase/PostgreSQL, chạy `prisma db push && npm run db:seed`, rồi deploy trực tiếp bằng `vercel --prod`.

---

## 7. Khắc phục lỗi thường gặp
- **Trình duyệt không phát giọng đọc Listening / Flashcards:** Dùng Google Chrome hoặc Microsoft Edge bản mới (có sẵn giọng `en-US` Web Speech API). Nếu thiết bị không hỗ trợ TTS, mở chế độ *Study Mode* để xem transcript hoặc tải audio hợp pháp qua Admin CMS.
- **Không thu âm được Microphone ở Speaking Simulator:** Kiểm tra quyền truy cập Micro của trình duyệt (`localhost` và HTTPS được hỗ trợ). Nếu máy không có mic, bạn vẫn có thể nhập trực tiếp câu trả lời vào ô transcript để hệ thống phân tích ngữ pháp & từ khóa.
- **Lỗi `401` khi vào `/admin`:** Tài khoản tự học mặc định là `LEARNER`. Hãy đăng nhập tài khoản `ADMIN` tại form trên trang `/admin`.
- **Không mở được 5 đề Final Mock Test:** Đây là tính năng đúng thiết kế *Mastery Gate* — hoàn thành Unit 1–10 (≥90%) và xử lý hết lỗi tồn trong Mistake Book để mở khóa (hoặc Admin có thể điều chỉnh cổng trong `/admin`).
- **Reset sạch cơ sở dữ liệu về trạng thái ban đầu:** Chạy `npm run db:reset` (Windows PowerShell: `npx prisma db push --force-reset; npm run db:seed`).
