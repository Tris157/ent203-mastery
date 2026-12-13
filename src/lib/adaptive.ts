import { prisma } from "./prisma";

export const MASTERY_BANDS = [
  { min: 95, max: 100, label: "Thành thạo cao", color: "emerald" },
  { min: 90, max: 94.99, label: "Thành thạo", color: "green" },
  { min: 85, max: 89.99, label: "Đạt cơ bản", color: "teal" },
  { min: 70, max: 84.99, label: "Cần luyện thêm", color: "amber" },
  { min: 50, max: 69.99, label: "Chưa thành thạo", color: "orange" },
  { min: 0, max: 49.99, label: "Mất gốc", color: "rose" },
] as const;

export function getMasteryBand(score: number) {
  const clamped = Math.max(0, Math.min(100, score));
  for (const band of MASTERY_BANDS) {
    if (clamped >= band.min) return band;
  }
  return MASTERY_BANDS[MASTERY_BANDS.length - 1];
}

// Required SRS intervals: 10 minutes, 1 day, 3 days, 7 days, 14 days
export const SRS_INTERVAL_MINUTES = [
  10, // stage 1 -> 10 minutes
  60 * 24, // stage 2 -> 1 day
  60 * 24 * 3, // stage 3 -> 3 days
  60 * 24 * 7, // stage 4 -> 7 days
  60 * 24 * 14, // stage 5 -> 14 days
] as const;

/**
 * Computes the next SRS schedule state.
 * NEVER marks a word as MASTERED after only 1 correct answer — requires stage >= 3 AND consecutiveCorrect >= 3!
 */
export function computeNextSrsState(
  currentStage: number,
  consecutiveCorrect: number,
  isCorrect: boolean,
  now = new Date()
) {
  if (!isCorrect) {
    const nextReviewAt = new Date(now.getTime() + SRS_INTERVAL_MINUTES[0] * 60 * 1000);
    return {
      stageIndex: 1,
      consecutiveCorrect: 0,
      status: "LEARNING" as const,
      nextReviewAt,
      intervalLabel: "10 phút",
    };
  }

  const nextConsecutive = consecutiveCorrect + 1;
  const nextStage = Math.min(SRS_INTERVAL_MINUTES.length, currentStage + 1);
  const mins = SRS_INTERVAL_MINUTES[nextStage - 1];
  const nextReviewAt = new Date(now.getTime() + mins * 60 * 1000);

  const labels = ["10 phút", "1 ngày", "3 ngày", "7 ngày", "14 ngày"];
  let status: "LEARNING" | "REVIEWING" | "MASTERED" = "LEARNING";
  if (nextConsecutive >= 3 && nextStage >= 3) {
    status = "MASTERED";
  } else if (nextConsecutive >= 2) {
    status = "REVIEWING";
  }

  return {
    stageIndex: nextStage,
    consecutiveCorrect: nextConsecutive,
    status,
    nextReviewAt,
    intervalLabel: labels[nextStage - 1] || "14 ngày",
  };
}

/**
 * Recomputes a learner's MasteryProgress for a specific Unit using ONLY real assessment evidence:
 * - theoryCompleted (explicitly marked after reading unit grammar/lesson)
 * - practiceCompleted >= 10 distinct answered questions in that unit
 * - masteryTestScore >= 90% (with sufficient question sample)
 * - 0 unresolved mistakes in that unit
 * - retestPassed === true (when mistakes occurred or mastery retest completed with different questions)
 * Never grants MASTERED for merely viewing theory!
 */
export async function recalculateUnitMastery(userId: string, unitId: number) {
  const existing = await prisma.masteryProgress.upsert({
    where: { userId_unitId_skill: { userId, unitId, skill: "OVERALL" } },
    update: {},
    create: {
      userId,
      unitId,
      skill: "OVERALL",
      status: unitId === 1 ? "IN_PROGRESS" : "LOCKED",
      unlockedAt: unitId === 1 ? new Date() : null,
    },
  });

  // Count distinct answered questions for this unit
  const unitAnswers = await prisma.userAnswer.findMany({
    where: {
      userId,
      question: { unitId },
    },
    select: { questionId: true, isCorrect: true, mode: true },
  });

  const distinctAnswered = new Set(unitAnswers.map((a) => a.questionId)).size;
  const practiceAccuracy =
    unitAnswers.length > 0
      ? (unitAnswers.filter((a) => a.isCorrect).length / unitAnswers.length) * 100
      : 0;

  // Latest Mini Test & Mastery Test scores for this unit
  const unitAttempts = await prisma.examAttempt.findMany({
    where: {
      userId,
      status: { in: ["SUBMITTED", "AUTO_SUBMITTED"] },
      examTemplate: { unitId },
    },
    include: { examTemplate: true },
    orderBy: { submittedAt: "desc" },
  });

  const bestMini = unitAttempts
    .filter((a) => a.examTemplate.examType === "MINI_TEST" && a.totalScore !== null)
    .reduce<number | null>((best, a) => (best === null || (a.totalScore ?? 0) > best ? (a.totalScore ?? 0) : best), null);

  const masteryAttempts = unitAttempts.filter(
    (a) => a.examTemplate.examType === "MASTERY_TEST" && a.totalScore !== null
  );
  const bestMastery = masteryAttempts.reduce<number | null>(
    (best, a) => (best === null || (a.totalScore ?? 0) > best ? (a.totalScore ?? 0) : best),
    null
  );

  // Check unresolved mistakes in this unit
  const unresolvedCount = await prisma.mistake.count({
    where: { userId, unitId, resolved: false },
  });
  const totalUnitMistakes = await prisma.mistake.count({
    where: { userId, unitId },
  });

  // Retest check: passed if learner had >=2 different passed retest answers OR scored >=90% on a retest/second mastery test
  const retestAnswers = unitAnswers.filter((a) => a.mode === "RETEST" || a.mode === "FIX_WEAKNESS");
  const distinctRetestPassed = new Set(retestAnswers.filter((a) => a.isCorrect).map((a) => a.questionId)).size;
  const retestPassed =
    existing.retestPassed ||
    (totalUnitMistakes === 0 && (bestMastery ?? 0) >= 90 && distinctAnswered >= 10) ||
    (unresolvedCount === 0 && distinctRetestPassed >= 2) ||
    masteryAttempts.filter((a) => (a.totalScore ?? 0) >= 90).length >= 2;

  const coreMistakesCleared = unresolvedCount === 0;

  // Honest Mastery Score weighted strictly from assessments (0 if no real answers yet!)
  let masteryScore = 0;
  if (unitAnswers.length > 0 || bestMini !== null || bestMastery !== null) {
    const theoryPart = existing.theoryCompleted ? 10 : 0;
    const practicePart = Math.min(20, (distinctAnswered / existing.practiceRequired) * 20) * (practiceAccuracy / 100);
    const miniPart = bestMini !== null ? bestMini * 0.2 : practiceAccuracy * 0.1;
    const masteryPart = bestMastery !== null ? bestMastery * 0.5 : 0;
    const penalty = Math.min(25, unresolvedCount * 5);
    masteryScore = Math.max(0, Math.min(100, Math.round((theoryPart + practicePart + miniPart + masteryPart - penalty) * 10) / 10));
  }

  const meetsMasteryGate =
    existing.theoryCompleted &&
    distinctAnswered >= existing.practiceRequired &&
    (bestMastery ?? 0) >= 90 &&
    coreMistakesCleared &&
    retestPassed;

  let nextStatus = existing.status;
  if (meetsMasteryGate) {
    nextStatus = "MASTERED";
  } else if (existing.status !== "LOCKED") {
    if ((bestMastery !== null && bestMastery < 90) || unresolvedCount > 0) {
      nextStatus = "NEEDS_RETEST";
    } else {
      nextStatus = "IN_PROGRESS";
    }
  }

  const updated = await prisma.masteryProgress.update({
    where: { id: existing.id },
    data: {
      practiceCompleted: distinctAnswered,
      miniTestScore: bestMini,
      masteryTestScore: bestMastery,
      coreMistakesCleared,
      retestPassed,
      masteryScore,
      status: nextStatus,
      masteredAt: meetsMasteryGate ? existing.masteredAt ?? new Date() : null,
    },
  });

  // Unlock next unit ONLY when current unit is MASTERED!
  if (meetsMasteryGate && unitId < 10) {
    const nextUnit = await prisma.masteryProgress.findUnique({
      where: { userId_unitId_skill: { userId, unitId: unitId + 1, skill: "OVERALL" } },
    });
    if (nextUnit && nextUnit.status === "LOCKED") {
      await prisma.masteryProgress.update({
        where: { id: nextUnit.id },
        data: { status: "IN_PROGRESS", unlockedAt: new Date() },
      });
    }
  }

  return updated;
}

export interface SkillMasteryBreakdown {
  GRAMMAR: number;
  VOCABULARY: number;
  READING: number;
  LISTENING: number;
  SPEAKING: number;
  speakingStatus: "NO_ATTEMPTS" | "TRANSCRIPT_EVALUATED" | "PENDING_INSTRUCTOR";
}

export async function computeSkillMastery(userId: string): Promise<SkillMasteryBreakdown> {
  const skills = ["GRAMMAR", "VOCABULARY", "READING", "LISTENING"] as const;
  const scores: Record<string, number> = {
    GRAMMAR: 0,
    VOCABULARY: 0,
    READING: 0,
    LISTENING: 0,
  };

  const answers = await prisma.userAnswer.findMany({
    where: { userId },
    include: { question: { select: { skill: true } } },
  });

  for (const sk of skills) {
    const skAnswers = answers.filter((a) => a.question.skill === sk);
    if (skAnswers.length === 0) {
      scores[sk] = 0;
    } else {
      const correct = skAnswers.filter((a) => a.isCorrect).length;
      const rawAcc = (correct / skAnswers.length) * 100;
      // Require meaningful sample size (ramp smoothly up to 10 answers so 1/1 never shows fake 100% mastery)
      const confidenceFactor = Math.min(1, skAnswers.length / 10);
      scores[sk] = Math.round(rawAcc * confidenceFactor * 10) / 10;
    }
  }

  const speakingAttempts = await prisma.speakingAttempt.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  let speakingScore = 0;
  let speakingStatus: SkillMasteryBreakdown["speakingStatus"] = "NO_ATTEMPTS";
  if (speakingAttempts.length > 0) {
    const pendingOnly = speakingAttempts.every((s) => s.evaluationStatus === "PENDING_INSTRUCTOR");
    if (pendingOnly) {
      speakingStatus = "PENDING_INSTRUCTOR";
      speakingScore = 0;
    } else {
      speakingStatus = "TRANSCRIPT_EVALUATED";
      const graded = speakingAttempts.filter((s) => s.rubricScore !== null);
      if (graded.length > 0) {
        const avg = graded.reduce((sum, s) => sum + (s.rubricScore || 0), 0) / graded.length;
        const conf = Math.min(1, graded.length / 5);
        speakingScore = Math.round(avg * conf * 10) / 10;
      }
    }
  }

  return {
    GRAMMAR: scores.GRAMMAR,
    VOCABULARY: scores.VOCABULARY,
    READING: scores.READING,
    LISTENING: scores.LISTENING,
    SPEAKING: speakingScore,
    speakingStatus,
  };
}

export interface MockUnlockStatus {
  unlocked: boolean;
  unitsMastered: number;
  unitsRequired: number;
  unresolvedMistakes: number;
  skillMastery: SkillMasteryBreakdown;
  requirements: Array<{
    key: string;
    labelVi: string;
    met: boolean;
    current: string;
    target: string;
  }>;
}

export async function checkFinalMockUnlock(userId: string): Promise<MockUnlockStatus> {
  const [masteryRows, unresolvedMistakes, skillMastery] = await Promise.all([
    prisma.masteryProgress.findMany({ where: { userId, skill: "OVERALL" } }),
    prisma.mistake.count({ where: { userId, resolved: false } }),
    computeSkillMastery(userId),
  ]);

  const unitsMastered = masteryRows.filter((r) => r.status === "MASTERED").length;
  const speakingMet =
    skillMastery.speakingStatus === "TRANSCRIPT_EVALUATED" && skillMastery.SPEAKING >= 90;

  const requirements = [
    {
      key: "units",
      labelVi: "Hoàn thành chuẩn Mastery cả 10 Unit (Unit 1–10)",
      met: unitsMastered >= 10,
      current: `${unitsMastered}/10 Unit`,
      target: "10/10 Unit",
    },
    {
      key: "grammar",
      labelVi: "Grammar Mastery đạt tối thiểu 90%",
      met: skillMastery.GRAMMAR >= 90,
      current: `${skillMastery.GRAMMAR}%`,
      target: "≥ 90%",
    },
    {
      key: "vocabulary",
      labelVi: "Vocabulary Mastery đạt tối thiểu 90%",
      met: skillMastery.VOCABULARY >= 90,
      current: `${skillMastery.VOCABULARY}%`,
      target: "≥ 90%",
    },
    {
      key: "reading",
      labelVi: "Reading Mastery đạt tối thiểu 90%",
      met: skillMastery.READING >= 90,
      current: `${skillMastery.READING}%`,
      target: "≥ 90%",
    },
    {
      key: "listening",
      labelVi: "Listening Mastery đạt tối thiểu 90%",
      met: skillMastery.LISTENING >= 90,
      current: `${skillMastery.LISTENING}%`,
      target: "≥ 90%",
    },
    {
      key: "speaking",
      labelVi: "Speaking đạt ≥ 90% theo rubric công bố (hoặc xác nhận đánh giá)",
      met: speakingMet,
      current:
        skillMastery.speakingStatus === "PENDING_INSTRUCTOR"
          ? "Chờ giảng viên chấm"
          : `${skillMastery.SPEAKING}%`,
      target: "≥ 90%",
    },
    {
      key: "mistakes",
      labelVi: "Khắc phục và kiểm tra lại toàn bộ lỗi trọng tâm chưa xử lý",
      met: unresolvedMistakes === 0,
      current: `${unresolvedMistakes} lỗi tồn`,
      target: "0 lỗi tồn",
    },
  ];

  const unlocked = requirements.every((r) => r.met);

  return {
    unlocked,
    unitsMastered,
    unitsRequired: 10,
    unresolvedMistakes,
    skillMastery,
    requirements,
  };
}

/**
 * Honest Exam Readiness Indicator (0–100).
 * Computed strictly from real quiz accuracy, assessment coverage, unit mastery, and retest reliability —
 * NEVER from page views, and explicitly NOT a pass probability or exam score guarantee!
 */
export function computeHonestExamReadiness(params: {
  skillMastery: SkillMasteryBreakdown;
  unitsMastered: number;
  totalCompletedExams: number;
  unresolvedMistakes: number;
  distinctQuestionsAnswered: number;
}) {
  const avgCoreSkills =
    (params.skillMastery.GRAMMAR +
      params.skillMastery.VOCABULARY +
      params.skillMastery.READING +
      params.skillMastery.LISTENING +
      params.skillMastery.SPEAKING) /
    5;

  const coverageScore = Math.min(100, (params.distinctQuestionsAnswered / 150) * 100);
  const unitScore = (params.unitsMastered / 10) * 100;
  const examDepth = Math.min(100, params.totalCompletedExams * 15);
  const mistakePenalty = Math.min(20, params.unresolvedMistakes * 2);

  const readiness = Math.max(
    0,
    Math.min(
      100,
      Math.round(
        (avgCoreSkills * 0.5 + coverageScore * 0.2 + unitScore * 0.2 + examDepth * 0.1 - mistakePenalty) * 10
      ) / 10
    )
  );

  return {
    score: readiness,
    band: getMasteryBand(readiness),
    disclaimerVi:
      "Chỉ số Exam Readiness phản ánh mức độ bao phủ bài làm, độ chính xác bài kiểm tra và số lần ôn sửa lỗi thực tế trong hệ thống — KHÔNG phải xác suất đỗ hay cam kết điểm thi thật tại Đại học FPT.",
  };
}
