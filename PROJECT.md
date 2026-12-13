# PROJECT.md — ENT203 MASTERY – LEARN, PRACTICE & PASS

## 1. Tổng quan dự án
- **Tên hệ thống:** **ENT203 MASTERY – LEARN, PRACTICE & PASS**
- **Đối tượng mục tiêu:** Sinh viên Đại học FPT ôn luyện và thi kết thúc Level **ENT203 (Top Notch 2, Third Edition — Units 1–10)**.
- **Triết lý đào tạo:** Không học vẹt, không bỏ qua lỗ hổng kiến thức, không đánh giá năng lực bằng số trang đã đọc. Mọi trạng thái *Mastery* đều yêu cầu bằng chứng đánh giá thật (học lý thuyết + thực hành + kiểm tra ≥ 90% + sửa hết lỗi trọng tâm + kiểm tra lại bằng câu hỏi mới).

## 2. Phạm vi học thuật chính thức
- **Giáo trình chuẩn (SSOT):** *Top Notch Level 2 – Third Edition* (Pearson, 2015), Units 1–10 (`p.6–156`, bao gồm Grammar Booster & Reference Charts).
- **5 Kỹ năng cốt lõi trong cấu trúc thi:**
  1. **Reading** (30 bài đọc = 20 bài ENT203 Assignment đã kiểm định sửa đáp án + 10 bài mới Unit 1–10; 181 câu hỏi; 3 chế độ Guided / Practice / Exam).
  2. **Listening** (30 bài nghe tăng tiến cấp độ trải đều 10 Unit; 150 câu hỏi; tổng hợp giọng đọc Web Speech API TTS có khai báo minh bạch nguồn âm thanh).
  3. **Vocabulary** (250 từ cốt lõi chuẩn IPA + phiên âm hỗ trợ tiếng Việt + collocations + word family + đồng/trái nghĩa + 330 câu hỏi; Spaced Repetition 10m → 1d → 3d → 7d → 14d).
  4. **Grammar** (21 chuyên đề từ mất gốc kèm phân tích thành phần câu + bẫy người Việt; 320 câu hỏi đủ 8 dạng bài; chấm thông minh 8 bước).
  5. **Speaking** (100 câu Q&A + 30 chủ đề nói dài + 20 kịch bản Role-Play + 20 Exam Poster tương tác; đầy đủ Unit 1–10 kể cả Unit 10 bị thiếu trong tài liệu gốc; thu âm + transcript rubric trung thực không giả lập điểm phát âm âm học).
- **Nội dung ngoài phạm vi thi chính thức:**
  - *Writing Topics* được giữ ở vai trò bổ trợ phát triển ý tưởng Speaking, **không** đưa vào cấu trúc chấm điểm thi kết thúc Level ENT203.
  - *ENT303 (Top Notch 3)* không thuộc phạm vi ENT203 và không xuất hiện trong kho tài liệu cung cấp.

## 3. Thống kê kho tri thức đã kiểm định (Seeded SQLite)
| Hạng mục | Số lượng | Trạng thái kiểm định |
|---|---|---|
| Tài liệu nguồn đã rà soát | 10 bản ghi (9 PDFs + 1 mục vắng mặt) | 100% đối chiếu từng trang |
| Units Top Notch 2 | 10 Units (Unit 1–10) | Chuẩn Scope & Sequence |
| Chuyên đề Grammar | 21 chuyên đề (Core + Boosters) | ≥ 5 ví dụ phân tích/chuyên đề |
| Từ vựng lõi (Vocabulary) | 250 từ chuẩn IPA & ví dụ sạch | 0% lỗi chính tả / nghĩa sai |
| Ngân hàng Grammar Questions | 320 câu (đủ 8 định dạng) | 100% kiểm định đáp án |
| Ngân hàng Vocabulary Questions | 330 câu không trùng lặp | 100% kiểm định đáp án |
| Reading Passages & Questions | 30 bài đọc / 181 câu hỏi | 100% có dẫn chứng đoạn/câu |
| Listening Lessons & Questions | 30 bài nghe / 150 câu hỏi | Khai báo rõ TTS tự biên soạn |
| Speaking Bank & Exam Posters | 170 mục (100+30+20+20) | Bổ sung trọn vẹn Unit 10 |
| Final Mock Exams (Unseen Pool) | 5 đề mô phỏng / 150 câu mới 100% | 0% trùng câu luyện tập |
| **TỔNG CÂU HỎI KIỂM ĐỊNH** | **1.131 câu hỏi** | **0 lỗi toàn vẹn dữ liệu** |

## 4. Cam kết trung thực & minh bạch học thuật
1. Mọi nội dung đều gắn nhãn nguồn gốc (`SOURCE_DOCUMENT`, `CORRECTED_FROM_SOURCE`, `AI_AUTHORED`, `EXTERNAL_REFERENCE`).
2. Không tuyên bố audio TTS là audio chính thức của Đại học FPT hay Pearson.
3. Không giả lập điểm phát âm âm học khi chỉ có văn bản transcript; hỗ trợ gửi trạng thái `PENDING_INSTRUCTOR` để giảng viên chấm thủ công.
4. Không tuyên bố 5 đề Final Mock Test mô phỏng là đề Final Exam thật của FPT.
5. Không hiển thị dữ liệu điểm/biểu đồ giả trong chế độ người học thật; chỉ số *Exam Readiness* tính thuần túy từ kết quả bài làm và độ bao phủ thực tế.
