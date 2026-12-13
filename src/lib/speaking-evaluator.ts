export interface SpeakingEvaluationResult {
  grammarFeedback: string;
  vocabFeedback: string;
  relevanceFeedback: string;
  improvedAnswer: string;
  rubricScore: number | null; // null if pending instructor review
  evaluationStatus: "TRANSCRIPT_REVIEWED" | "PENDING_INSTRUCTOR";
  matchedKeywords: string[];
  missingKeywords: string[];
  wordCount: number;
  acousticDisclaimer: string;
}

const ACOUSTIC_DISCLAIMER =
  "Hệ thống chỉ phân tích văn bản (transcript) về ngữ pháp, từ vựng mục tiêu, độ dài và độ sát câu hỏi theo rubric công bố; TUYỆT ĐỐI KHÔNG giả lập điểm phát âm âm học (intonation/phonemes) nếu không có phân tích âm thanh hoặc giảng viên chấm trực tiếp.";

const GRAMMAR_TRAP_CHECKS: Array<{ regex: RegExp; tipVi: string }> = [
  { regex: /\bwould rather to\b/i, tipVi: "Lỗi Unit 2: sau 'would rather' dùng V0 nguyên thể (KHÔNG dùng 'to V'!)." },
  { regex: /\bhave never (play|eat|see|go|drink|visit|do)\b/i, tipVi: "Lỗi Unit 1: sau 'have/has never' PHẢI chia động từ V3/ed (played, eaten, seen, drunk...)." },
  { regex: /\b(did|didn't)\s+used to\b/i, tipVi: "Lỗi Unit 6: sau trợ động từ 'did/didn't' PHẢI bỏ -d thành 'use to'!" },
  { regex: /\bspend\s+\w+\s+to\s+\w+/i, tipVi: "Lỗi Unit 7: dùng 'spend time + V-ing' (ví dụ: spend time helping, KHÔNG dùng 'to help')." },
  { regex: /\blook forward to\s+(go|see|visit|meet|learn|study|work|play|do)\b/i, tipVi: "Lỗi Unit 7: 'look forward to' theo sau bởi V-ing (visiting, seeing, learning...)." },
  { regex: /\bif\s+[^,.]+\s+will\b/i, tipVi: "Lỗi Unit 3: KHÔNG đặt 'will' bên trong mệnh đề If của câu điều kiện loại 1!" },
  { regex: /\b(fill up|turn on|turn off|pick up|drop off)\s+(it|them)\b/i, tipVi: "Lỗi Unit 4: đại từ 'it/them' phải đặt Ở GIỮA cụm động từ tách được (fill it up, turn them off)." },
  { regex: /\b(was|were|is|are)\s+(arrived|happened|stayed|occurred)\b/i, tipVi: "Lỗi Unit 8: arrive/happen/stay là nội động từ — KHÔNG chia ở thể Bị động!" },
  { regex: /\bin order to not\b/i, tipVi: "Lỗi Unit 9: mục đích phủ định viết là 'in order NOT to + V0' (đặt 'not' trước 'to')." },
  { regex: /\bhad not better\b/i, tipVi: "Lỗi Unit 10: phủ định của 'had better' là 'had better NOT + V0'." },
];

export function evaluateSpeakingTranscript(params: {
  transcript: string;
  questionEn: string;
  keywords: string[];
  basicAnswerEn: string;
  advancedAnswerEn: string;
  category: string;
  requestInstructorReview?: boolean;
}): SpeakingEvaluationResult {
  const clean = params.transcript.trim();
  const words = clean ? clean.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const lower = clean.toLowerCase();

  if (params.requestInstructorReview) {
    return {
      grammarFeedback: "Đã gửi bản ghi/transcript vào hàng chờ đánh giá thủ công của giảng viên.",
      vocabFeedback: "Chờ giảng viên nhận xét chi tiết vốn từ và phát âm thực tế.",
      relevanceFeedback: "Chờ giảng viên chấm theo rubric chính thức (không tạo điểm tự động giả lập).",
      improvedAnswer: params.advancedAnswerEn,
      rubricScore: null,
      evaluationStatus: "PENDING_INSTRUCTOR",
      matchedKeywords: [],
      missingKeywords: params.keywords,
      wordCount,
      acousticDisclaimer: ACOUSTIC_DISCLAIMER,
    };
  }

  if (wordCount < 4) {
    return {
      grammarFeedback: "Câu trả lời quá ngắn (dưới 4 từ) nên chưa đủ căn cứ ngữ pháp để đạt điểm Speaking.",
      vocabFeedback: `Chưa sử dụng các từ khóa trọng tâm: ${params.keywords.join(", ")}.`,
      relevanceFeedback: "Hãy trả lời ít nhất 2–3 câu đầy đủ ý (hoặc 5–7 câu với chủ đề nói dài / poster).",
      improvedAnswer: params.basicAnswerEn,
      rubricScore: Math.min(25, wordCount * 6),
      evaluationStatus: "TRANSCRIPT_REVIEWED",
      matchedKeywords: [],
      missingKeywords: params.keywords,
      wordCount,
      acousticDisclaimer: ACOUSTIC_DISCLAIMER,
    };
  }

  // 1. Grammar check (ENT203 trap detection + basic sentence hygiene)
  const trapIssues: string[] = [];
  for (const check of GRAMMAR_TRAP_CHECKS) {
    if (check.regex.test(clean)) {
      trapIssues.push(check.tipVi);
    }
  }
  const hasLowercaseI = /\bi\b/.test(clean.replace(/I/g, ""));
  if (hasLowercaseI && !clean.includes("I")) {
    trapIssues.push("Chú ý viết hoa đại từ 'I' trong tiếng Anh.");
  }

  const grammarScore = Math.max(40, 100 - trapIssues.length * 22);
  const grammarFeedback =
    trapIssues.length === 0
      ? "Không phát hiện bẫy ngữ pháp ENT203 phổ biến trong transcript. Cấu trúc câu rõ ràng và mạch lạc."
      : `Phát hiện ${trapIssues.length} điểm ngữ pháp cần sửa ngay: ${trapIssues.join(" ")}`;

  // 2. Target Vocabulary Coverage
  const matchedKeywords = params.keywords.filter((kw) => {
    const tokens = kw.toLowerCase().split(/\s+/).filter((t) => t.length > 2);
    if (tokens.length === 0) return lower.includes(kw.toLowerCase());
    return lower.includes(kw.toLowerCase()) || tokens.some((t) => lower.includes(t));
  });
  const missingKeywords = params.keywords.filter((kw) => !matchedKeywords.includes(kw));
  const kwRatio = params.keywords.length > 0 ? matchedKeywords.length / params.keywords.length : 0.6;
  const vocabScore = Math.round(Math.min(100, 45 + kwRatio * 55));

  const vocabFeedback =
    matchedKeywords.length > 0
      ? `Đã vận dụng tốt ${matchedKeywords.length}/${params.keywords.length} từ khóa mục tiêu (${matchedKeywords.join(", ")}).${
          missingKeywords.length > 0 ? ` Có thể bổ sung thêm: ${missingKeywords.slice(0, 3).join(", ")}.` : ""
        }`
      : `Bạn chưa lồng ghép từ khóa trọng tâm của Unit (${params.keywords.slice(0, 4).join(", ")}). Hãy tận dụng để nâng điểm từ vựng!`;

  // 3. Relevance & Depth Score (proportional to category expectation)
  const targetMinWords = params.category === "LONG_TURN" ? 45 : params.category === "POSTER" ? 30 : 18;
  const lengthRatio = Math.min(1, wordCount / targetMinWords);
  const questionTerms = params.questionEn
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !["what", "when", "where", "which", "would", "should", "about", "your", "have", "ever", "with", "that", "this"].includes(w));
  const overlapCount = questionTerms.filter((t) => lower.includes(t)).length;
  const relevanceBase = overlapCount > 0 || matchedKeywords.length > 0 ? 55 : 35;
  const relevanceScore = Math.round(Math.min(100, relevanceBase + lengthRatio * 45));

  const relevanceFeedback =
    wordCount >= targetMinWords
      ? `Độ dài tốt (${wordCount} từ — đạt mục tiêu ≥${targetMinWords} từ cho dạng ${params.category}) và bám sát trọng tâm câu hỏi.`
      : `Câu trả lời hiện có ${wordCount} từ (mục tiêu khuyến nghị ≥${targetMinWords} từ cho dạng ${params.category}). Hãy mở rộng thêm 1 lý do hoặc ví dụ cá nhân!`;

  // Weighted Transcript-Only Rubric Score (Grammar 40%, Vocab 30%, Relevance/Completeness 30%)
  const rubricScore = Math.round(grammarScore * 0.4 + vocabScore * 0.3 + relevanceScore * 0.3);

  return {
    grammarFeedback,
    vocabFeedback,
    relevanceFeedback,
    improvedAnswer: rubricScore >= 85 ? params.advancedAnswerEn : params.basicAnswerEn,
    rubricScore,
    evaluationStatus: "TRANSCRIPT_REVIEWED",
    matchedKeywords,
    missingKeywords,
    wordCount,
    acousticDisclaimer: ACOUSTIC_DISCLAIMER,
  };
}
