import { QuestionSeed } from "./types";
import { ExamTemplateSeed } from "./mock-exams";
import { TEXTBOOK_BANK_PART1 } from "./textbook-bank-exams-1";
import { TEXTBOOK_BANK_PART2 } from "./textbook-bank-exams-2";

/**
 * 195 freshly authored, 100% verified exam questions grounded directly in
 * Top Notch Level 2 - Third Edition (Units 1–10 Reviews p.12–120 & Grammar Boosters p.126–141).
 * Strictly disjoint from the 5 unseen Final Mock pools (MOCK_1..MOCK_5).
 */
export const TEXTBOOK_BANK_QUESTIONS: QuestionSeed[] = [
  ...TEXTBOOK_BANK_PART1,
  ...TEXTBOOK_BANK_PART2,
];

/**
 * 10 immediately playable Textbook-Grounded Exam Sets (requiresMasteryGate: false)
 * so learners can train on realistic timed exams right away while keeping the
 * 5 Capstone Final Mock Exams strictly gated at >=90% Mastery.
 */
export const TEXTBOOK_EXAM_TEMPLATES: ExamTemplateSeed[] = [
  {
    code: "TB-MIDTERM-U1-U5",
    title: "Đề Giữa Kỳ Top Notch 2 (Units 1–5 · Review p.12–60)",
    examType: "TEXTBOOK_BANK",
    unitId: null,
    description:
      "Bám sát toàn bộ Review Units 1–5 trong giáo trình Top Notch 2 (trang 12, 24, 36, 48, 60): 12 Grammar, 8 Vocabulary, 5 Reading & 5 Listening TTS. Mở sẵn để kiểm tra nửa đầu giáo trình.",
    durationMinutes: 40,
    totalQuestions: 30,
    passingScore: 80,
    listeningMaxReplays: 2,
    speakingPrepSec: 45,
    speakingAnswerSec: 60,
    weights: { READING: 20, LISTENING: 15, VOCABULARY: 25, GRAMMAR: 40, SPEAKING: 0 },
    poolTag: "TB_MIDTERM_U1_U5",
    difficulty: 2,
    requiresMasteryGate: false,
  },
  {
    code: "TB-PROGRESS-U6-U10",
    title: "Đề Nửa Sau Top Notch 2 (Units 6–10 · Review p.72–120)",
    examType: "TEXTBOOK_BANK",
    unitId: null,
    description:
      "Bám sát toàn bộ Review Units 6–10 trong sách (trang 72, 84, 96, 108, 120): Used to, Negative Yes/No, Gerund/Infinitive, Passive, Purpose, As...As, Unreal Conditional & Reading/Listening TTS.",
    durationMinutes: 40,
    totalQuestions: 30,
    passingScore: 80,
    listeningMaxReplays: 2,
    speakingPrepSec: 45,
    speakingAnswerSec: 60,
    weights: { READING: 20, LISTENING: 15, VOCABULARY: 25, GRAMMAR: 40, SPEAKING: 0 },
    poolTag: "TB_PROGRESS_U6_U10",
    difficulty: 3,
    requiresMasteryGate: false,
  },
  {
    code: "TB-FULL-01",
    title: "Đề Thực Chiến Sách Top Notch 2 #1 (Full Units 1–10)",
    examType: "TEXTBOOK_BANK",
    unitId: null,
    description:
      "Đề tổng hợp toàn sách Bộ #1 (30 câu hoàn toàn mới phủ đều Units 1–10: 10 Grammar, 8 Vocabulary, 7 Reading & 5 Listening TTS). Phù hợp chạy Vòng 1 để đo phong độ thực chiến toàn giáo trình.",
    durationMinutes: 45,
    totalQuestions: 30,
    passingScore: 80,
    listeningMaxReplays: 2,
    speakingPrepSec: 60,
    speakingAnswerSec: 90,
    weights: { READING: 25, LISTENING: 20, VOCABULARY: 25, GRAMMAR: 30, SPEAKING: 0 },
    poolTag: "TB_FULL_1",
    difficulty: 3,
    requiresMasteryGate: false,
  },
  {
    code: "TB-FULL-02",
    title: "Đề Thực Chiến Sách Top Notch 2 #2 (Full Units 1–10)",
    examType: "TEXTBOOK_BANK",
    unitId: null,
    description:
      "Đề tổng hợp toàn sách Bộ #2 (30 câu mới 100% phủ đều Units 1–10): tập trung các tình huống giao tiếp, thứ tự sinh & tính cách, sửa xe hơi, đọc hiểu mạng xã hội và nghe hóa đơn trung thực.",
    durationMinutes: 45,
    totalQuestions: 30,
    passingScore: 80,
    listeningMaxReplays: 2,
    speakingPrepSec: 60,
    speakingAnswerSec: 90,
    weights: { READING: 25, LISTENING: 20, VOCABULARY: 25, GRAMMAR: 30, SPEAKING: 0 },
    poolTag: "TB_FULL_2",
    difficulty: 3,
    requiresMasteryGate: false,
  },
  {
    code: "TB-FULL-03",
    title: "Đề Thực Chiến Sách Top Notch 2 #3 — Chuẩn Điểm Cao FE",
    examType: "TEXTBOOK_BANK",
    unitId: null,
    description:
      "Đề tổng hợp nâng cao Bộ #3 (30 câu độ khó sát ngưỡng xuất sắc): tích hợp các điểm ngữ pháp phân loại từ Grammar Booster, đọc hiểu sơn mài & an toàn số, nghe hiểu quy định ký túc xá.",
    durationMinutes: 45,
    totalQuestions: 30,
    passingScore: 85,
    listeningMaxReplays: 2,
    speakingPrepSec: 60,
    speakingAnswerSec: 90,
    weights: { READING: 25, LISTENING: 20, VOCABULARY: 25, GRAMMAR: 30, SPEAKING: 0 },
    poolTag: "TB_FULL_3",
    difficulty: 4,
    requiresMasteryGate: false,
  },
  {
    code: "TB-DRILL-BOOSTER",
    title: "Đề Chuyên Sâu Grammar Booster (Sách trang 126–141)",
    examType: "TEXTBOOK_BANK",
    unitId: null,
    description:
      "25 câu tinh túy trích xuất trực tiếp từ phần Grammar Booster cuối sách (p.126–141): Present Perfect Continuous, fewer/less, be/get used to vs would, nội động từ không bị động, so sánh trạng từ, don't have to vs must not.",
    durationMinutes: 25,
    totalQuestions: 25,
    passingScore: 85,
    listeningMaxReplays: 2,
    speakingPrepSec: 30,
    speakingAnswerSec: 60,
    weights: { READING: 0, LISTENING: 0, VOCABULARY: 0, GRAMMAR: 100, SPEAKING: 0 },
    poolTag: "TB_BOOSTER_GRAMMAR",
    difficulty: 4,
    requiresMasteryGate: false,
  },
  {
    code: "TB-DRILL-TRAPS",
    title: "Đề Săn Bẫy Sửa Lỗi & Viết Lại Câu (Review & Booster)",
    examType: "TEXTBOOK_BANK",
    unitId: null,
    description:
      "20 câu tự luận ngắn Error Correction & Sentence Transformation lấy sát từ các bài 'Correct the error' trong Top Notch 2 (tránh bẫy would rather to, as heavier as, didn't used to, turn off them, bị động & sở hữu).",
    durationMinutes: 25,
    totalQuestions: 20,
    passingScore: 85,
    listeningMaxReplays: 2,
    speakingPrepSec: 30,
    speakingAnswerSec: 60,
    weights: { READING: 0, LISTENING: 0, VOCABULARY: 0, GRAMMAR: 100, SPEAKING: 0 },
    poolTag: "TB_TRAPS",
    difficulty: 4,
    requiresMasteryGate: false,
  },
  {
    code: "TB-DRILL-VOCAB",
    title: "Đề Chuyên Sâu Từ Vựng & Collocations (Units 1–10)",
    examType: "TEXTBOOK_BANK",
    unitId: null,
    description:
      "25 câu tổng ôn Từ vựng cốt lõi phủ đều cả 10 Unit Top Notch 2 (tránh các cặp dễ nhầm như custom/costume, manicure/pedicure, borrow/lend, attachment, undercharge/overcharge).",
    durationMinutes: 20,
    totalQuestions: 25,
    passingScore: 85,
    listeningMaxReplays: 2,
    speakingPrepSec: 30,
    speakingAnswerSec: 60,
    weights: { READING: 0, LISTENING: 0, VOCABULARY: 100, GRAMMAR: 0, SPEAKING: 0 },
    poolTag: "TB_SKILL_VOCAB",
    difficulty: 3,
    requiresMasteryGate: false,
  },
  {
    code: "TB-DRILL-READING",
    title: "Đề Chuyên Sâu Đọc Hiểu Đa Đoạn (4 Bài Đọc · 20 Câu)",
    examType: "TEXTBOOK_BANK",
    unitId: null,
    description:
      "Đề thi bấm giờ chuyên sâu Reading gồm 4 bài đọc hoàn chỉnh trải dài giáo trình Top Notch 2 (20 câu MCQ, TFNG, Detail, Vocabulary in Context & Gap Fill — khóa dịch và gợi ý như phòng thi thật).",
    durationMinutes: 30,
    totalQuestions: 20,
    passingScore: 85,
    listeningMaxReplays: 2,
    speakingPrepSec: 30,
    speakingAnswerSec: 60,
    weights: { READING: 100, LISTENING: 0, VOCABULARY: 0, GRAMMAR: 0, SPEAKING: 0 },
    poolTag: "TB_SKILL_READING",
    difficulty: 3,
    requiresMasteryGate: false,
  },
  {
    code: "TB-DRILL-LISTENING",
    title: "Đề Chuyên Sâu Nghe Hiểu Phòng Thi (3 Audio · 15 Câu)",
    examType: "TEXTBOOK_BANK",
    unitId: null,
    description:
      "Đề nghe nghiêm túc gồm 3 đoạn hội thoại/thông báo TTS theo chủ đề Top Notch 2 (15 câu — khóa transcript, giới hạn 2 lượt nghe/đoạn để luyện bắt số liệu, giờ giấc và từ khóa).",
    durationMinutes: 25,
    totalQuestions: 15,
    passingScore: 85,
    listeningMaxReplays: 2,
    speakingPrepSec: 30,
    speakingAnswerSec: 60,
    weights: { READING: 0, LISTENING: 100, VOCABULARY: 0, GRAMMAR: 0, SPEAKING: 0 },
    poolTag: "TB_SKILL_LISTENING",
    difficulty: 3,
    requiresMasteryGate: false,
  },
];
