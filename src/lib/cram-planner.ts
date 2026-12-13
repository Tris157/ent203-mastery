import { prisma } from "./prisma";
import { computeSkillMastery } from "./adaptive";

export type CramHorizon = "30m" | "1h" | "3h" | "6h" | "1d" | "3d" | "7d" | "14d";

export const CRAM_HORIZONS: Array<{ id: CramHorizon; labelVi: string; totalMinutes: number; summaryVi: string }> = [
  { id: "30m", labelVi: "Còn 30 phút", totalMinutes: 30, summaryVi: "Cấp cứu bẫy ngữ pháp nguy hiểm nhất + bảng công thức Unit 1–10" },
  { id: "1h", labelVi: "Còn 1 giờ", totalMinutes: 60, summaryVi: "Xóa lỗi sai tồn đọng + quét nhanh 3 Unit yếu nhất + công thức" },
  { id: "3h", labelVi: "Còn 3 giờ", totalMinutes: 180, summaryVi: "Chữa triệt để lỗi sai + Mini Test 4 Unit yếu + 2 bài Đọc/Nghe" },
  { id: "6h", labelVi: "Còn 6 giờ", totalMinutes: 360, summaryVi: "Phủ 5 kỹ năng trọng yếu + 1 đề thi thử + ôn từ vựng quên" },
  { id: "1d", labelVi: "Còn 1 ngày", totalMinutes: 480, summaryVi: "Tổng duyệt Unit yếu + Fix My Weaknesses + Speaking Poster + 1 Mock" },
  { id: "3d", labelVi: "Còn 3 ngày", totalMinutes: 720, summaryVi: "Lộ trình 3 ngày: Ngày 1 U1–U4, Ngày 2 U5–U8, Ngày 3 U9–U10 & Mock" },
  { id: "7d", labelVi: "Còn 7 ngày", totalMinutes: 1260, summaryVi: "Lộ trình 7 ngày chuẩn Mastery 90% cả 10 Unit + 2–3 đề Mock Test" },
  { id: "14d", labelVi: "Còn 14 ngày", totalMinutes: 1800, summaryVi: "Lộ trình toàn diện 2 tuần: SRS đủ mốc 1d–3d–7d + 5 đề Mock Test" },
];

export interface CramBlock {
  order: number;
  titleVi: string;
  minutes: number;
  priority: "CRITICAL" | "HIGH" | "MEDIUM";
  reasonVi: string;
  actionHref: string;
  actionLabelVi: string;
}

export async function buildCramPlan(userId: string, horizon: CramHorizon) {
  const [masteryRows, unresolvedMistakes, dueReviews, skillMastery, latestExam, units] = await Promise.all([
    prisma.masteryProgress.findMany({ where: { userId, skill: "OVERALL" }, orderBy: { unitId: "asc" } }),
    prisma.mistake.findMany({
      where: { userId, resolved: false },
      orderBy: [{ mistakeCount: "desc" }, { lastOccurredAt: "desc" }],
      take: 10,
    }),
    prisma.reviewSchedule.count({
      where: { userId, itemType: "VOCABULARY", nextReviewAt: { lte: new Date() } },
    }),
    computeSkillMastery(userId),
    prisma.examAttempt.findFirst({
      where: { userId, status: { in: ["SUBMITTED", "AUTO_SUBMITTED"] } },
      include: { examTemplate: true },
      orderBy: { submittedAt: "desc" },
    }),
    prisma.unit.findMany({ orderBy: { id: "asc" } }),
  ]);

  const unitMap = new Map(units.map((u) => [u.id, u]));
  const weakUnits = masteryRows
    .map((m) => ({
      unitId: m.unitId,
      title: unitMap.get(m.unitId)?.title || `Unit ${m.unitId}`,
      masteryScore: m.masteryScore,
      status: m.status,
    }))
    .sort((a, b) => a.masteryScore - b.masteryScore);

  const skillRanking = [
    { skill: "GRAMMAR", score: skillMastery.GRAMMAR, href: "/grammar", label: "Grammar Academy" },
    { skill: "VOCABULARY", score: skillMastery.VOCABULARY, href: "/vocabulary", label: "Vocabulary SRS" },
    { skill: "READING", score: skillMastery.READING, href: "/reading", label: "Reading Lab" },
    { skill: "LISTENING", score: skillMastery.LISTENING, href: "/listening", label: "Listening Lab" },
    { skill: "SPEAKING", score: skillMastery.SPEAKING, href: "/speaking", label: "Speaking Simulator" },
  ].sort((a, b) => a.score - b.score);

  const weakestSkill = skillRanking[0];
  const topWeakUnit = weakUnits[0] || { unitId: 1, title: "Getting Acquainted", masteryScore: 0 };
  const secondWeakUnit = weakUnits[1] || { unitId: 6, title: "Eating Well", masteryScore: 0 };

  const blocks: CramBlock[] = [];
  const meta = CRAM_HORIZONS.find((h) => h.id === horizon) || CRAM_HORIZONS[1];

  // Block 1: Always prioritize Mistake Book or Quick Formula Sheet
  if (unresolvedMistakes.length > 0) {
    blocks.push({
      order: 1,
      titleVi: `Xóa ngay ${unresolvedMistakes.length} lỗi tồn đọng trong Sổ tay lỗi sai`,
      minutes: horizon === "30m" ? 12 : horizon === "1h" ? 20 : 30,
      priority: "CRITICAL",
      reasonVi: `Bạn đang có lỗi lặp lại ở ${Array.from(new Set(unresolvedMistakes.map((m) => `Unit ${m.unitId}`))).slice(0, 3).join(", ")}. Sửa lỗi sai thật mang lại điểm nhanh nhất.`,
      actionHref: "/mistakes",
      actionLabelVi: "Mở Fix My Weaknesses",
    });
  } else {
    blocks.push({
      order: 1,
      titleVi: "Quét bảng Công thức Grammar Unit 1–10 & 10 Bẫy dễ mất điểm",
      minutes: horizon === "30m" ? 12 : 20,
      priority: "CRITICAL",
      reasonVi: "Rà nhanh các cấu trúc chắc chắn xuất hiện: Present Perfect, would rather, If loại 1/2, Negative Yes/No, Phrasal Verbs, Passive Voice, had better.",
      actionHref: "#formula-sheet",
      actionLabelVi: "Xem Bảng Công Thức",
    });
  }

  // Block 2: Weakest Unit drill
  blocks.push({
    order: 2,
    titleVi: `Đánh thẳng Unit yếu nhất: Unit ${topWeakUnit.unitId} (${topWeakUnit.title})`,
    minutes: horizon === "30m" ? 10 : horizon === "1h" ? 20 : 40,
    priority: "CRITICAL",
    reasonVi: `Điểm Mastery hiện tại của Unit ${topWeakUnit.unitId} là ${topWeakUnit.masteryScore}% — ưu tiên xử lý trước thay vì đọc lại Unit đã vững.`,
    actionHref: `/units/${topWeakUnit.unitId}`,
    actionLabelVi: `Học & Luyện Unit ${topWeakUnit.unitId}`,
  });

  // Block 3: Weakest Skill or Due Vocab
  blocks.push({
    order: 3,
    titleVi:
      dueReviews > 0
        ? `Ôn ${dueReviews} từ vựng đến hạn SRS & Kỹ năng yếu nhất (${weakestSkill.skill})`
        : `Tăng tốc kỹ năng yếu nhất: ${weakestSkill.label} (${weakestSkill.score}%)`,
    minutes: horizon === "30m" ? 8 : horizon === "1h" ? 20 : 35,
    priority: "HIGH",
    reasonVi: `Kỹ năng ${weakestSkill.skill} đang thấp nhất (${weakestSkill.score}%), cần làm bài tập thực chiến để kéo điểm tổng.`,
    actionHref: dueReviews > 0 ? "/vocabulary" : weakestSkill.href,
    actionLabelVi: dueReviews > 0 ? "Ôn Vocabulary SRS" : `Vào ${weakestSkill.label}`,
  });

  // Extended horizons (3h to 14d) get progressive deep-practice blocks
  if (["3h", "6h", "1d", "3d", "7d", "14d"].includes(horizon)) {
    blocks.push({
      order: 4,
      titleVi: `Củng cố Unit yếu thứ 2: Unit ${secondWeakUnit.unitId} (${secondWeakUnit.title})`,
      minutes: horizon === "3h" ? 35 : 45,
      priority: "HIGH",
      reasonVi: `Mastery hiện tại ${secondWeakUnit.masteryScore}%. Hoàn thành bài tập & Mini Test để kéo điểm lên ≥90%.`,
      actionHref: `/units/${secondWeakUnit.unitId}`,
      actionLabelVi: `Mở Unit ${secondWeakUnit.unitId}`,
    });

    blocks.push({
      order: 5,
      titleVi: "Thực chiến Reading Exam Mode + Listening TTS (2 bài có đồng hồ)",
      minutes: horizon === "3h" ? 40 : 60,
      priority: "HIGH",
      reasonVi: "Rèn tốc độ đọc hiểu TFNG/Detail và khả năng bắt số liệu, giờ giấc, tên riêng trong Listening giới hạn 2 lượt nghe.",
      actionHref: "/reading",
      actionLabelVi: "Vào Reading Lab",
    });
  }

  if (["6h", "1d", "3d", "7d", "14d"].includes(horizon)) {
    blocks.push({
      order: 6,
      titleVi: "Luyện phản xạ Speaking Q&A + Poster Simulator (3 chủ đề)",
      minutes: 45,
      priority: "MEDIUM",
      reasonVi: "Luyện trả lời không nhìn mẫu và đặt câu hỏi từ Poster (Lịch phim, Khách sạn, Thực đơn, Bảng tin) để ăn điểm Speaking.",
      actionHref: "/speaking",
      actionLabelVi: "Vào Speaking Simulator",
    });

    blocks.push({
      order: 7,
      titleVi:
        horizon === "14d" || horizon === "7d"
          ? "Chinh phục Mastery Test 10 Unit → Mở khóa 5 đề Final Mock Test"
          : "Làm Diagnostic / Mini Mock Test chấm điểm thật & đối chiếu tiến bộ",
      minutes: 60,
      priority: "HIGH",
      reasonVi: latestExam
        ? `Lần thi gần nhất (${latestExam.examTemplate.title}) đạt ${latestExam.totalScore ?? 0}%. Cần thi lại với bộ câu hỏi mới để đo tiến bộ thật.`
        : "Bạn chưa hoàn thành bài thi tổng hợp nào — hãy làm ngay để đo năng lực thực chiến!",
      actionHref: "/mock-tests",
      actionLabelVi: "Mở Mock Test Center",
    });
  }

  // Load Unit 1–10 Quick Formula Reference Sheet directly from DB
  const grammarFormulas = await prisma.grammarTopic.findMany({
    where: { published: true },
    orderBy: [{ unitId: "asc" }, { code: "asc" }],
    select: {
      code: true,
      unitId: true,
      title: true,
      vietnameseTitle: true,
      isBooster: true,
      formula: true,
      affirmativeForm: true,
      negativeForm: true,
      questionForm: true,
      signalsJson: true,
      vietnameseTrapsJson: true,
    },
  });

  return {
    horizon: meta,
    learnerSnapshot: {
      weakUnits: weakUnits.slice(0, 4),
      weakestSkill,
      unresolvedMistakeCount: unresolvedMistakes.length,
      dueVocabCount: dueReviews,
      latestExamScore: latestExam?.totalScore ?? null,
      latestExamTitle: latestExam?.examTemplate.title ?? null,
    },
    blocks,
    formulaSheet: grammarFormulas.map((g) => ({
      ...g,
      signals: JSON.parse(g.signalsJson || "[]") as string[],
      traps: JSON.parse(g.vietnameseTrapsJson || "[]") as string[],
    })),
  };
}
