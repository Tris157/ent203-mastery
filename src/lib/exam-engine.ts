import { prisma } from "./prisma";
import { gradeAnswer } from "./grading";
import { checkFinalMockUnlock, recalculateUnitMastery } from "./adaptive";

/**
 * Strips all sensitive answer keys and explanations from Question payloads while an ExamAttempt is IN_PROGRESS.
 * For Listening questions inside a Final Mock, keeps the audio turns for TTS synthesis ONLY and NEVER sends
 * correctAnswer, acceptedAnswers, explanationVi, or evidenceQuote!
 */
export function sanitizeExamQuestionForActiveAttempt(q: {
  id: string;
  code: string;
  unitId: number;
  skill: string;
  questionType: string;
  prompt: string;
  contextText: string | null;
  optionsJson: string | null;
  difficulty: number;
  readingPassage?: { id: string; title: string; paragraphsJson: string } | null;
  listeningLesson?: { id: string; title: string; audioUrl: string | null; audioNotice: string; transcriptJson: string } | null;
}) {
  let passageText: string | null = null;
  let audioPayload: {
    lessonKey: string;
    title: string;
    audioUrl: string | null;
    audioNotice: string;
    turns: Array<{ speaker: string; gender: "male" | "female"; en: string }>;
  } | null = null;

  if (q.skill === "READING") {
    if (q.readingPassage) {
      const paras = JSON.parse(q.readingPassage.paragraphsJson || "[]") as Array<{ id: string; en: string }>;
      passageText = `${q.readingPassage.title}\n\n${paras.map((p) => `[${p.id}] ${p.en}`).join("\n\n")}`;
    } else if (q.contextText) {
      passageText = q.contextText;
    }
  } else if (q.skill === "LISTENING") {
    if (q.listeningLesson) {
      const turns = JSON.parse(q.listeningLesson.transcriptJson || "[]") as Array<{
        speaker: string;
        gender: "male" | "female";
        en: string;
      }>;
      audioPayload = {
        lessonKey: q.listeningLesson.id,
        title: q.listeningLesson.title,
        audioUrl: q.listeningLesson.audioUrl,
        audioNotice: q.listeningLesson.audioNotice,
        turns: turns.map((t) => ({ speaker: t.speaker, gender: t.gender, en: t.en })),
      };
    } else if (q.contextText) {
      try {
        const parsed = JSON.parse(q.contextText) as {
          audioKey?: string;
          title: string;
          turns: Array<{ speaker: string; gender: "male" | "female"; en: string }>;
        };
        audioPayload = {
          lessonKey: parsed.audioKey || `mock-audio-${q.code.slice(0, 6)}`,
          title: parsed.title,
          audioUrl: null,
          audioNotice:
            "Âm thanh luyện thi mô phỏng tổng hợp bằng TTS (KHÔNG phải audio chính thức của Đại học FPT hoặc Pearson). Transcript bị khóa trong suốt thời gian thi.",
          turns: parsed.turns,
        };
      } catch {
        audioPayload = null;
      }
    }
  }

  return {
    id: q.id,
    code: q.code,
    unitId: q.unitId,
    skill: q.skill,
    questionType: q.questionType,
    prompt: q.prompt,
    options: q.optionsJson ? (JSON.parse(q.optionsJson) as string[]) : null,
    difficulty: q.difficulty,
    passageText,
    audioPayload,
    // Explicitly NEVER include correctAnswer, acceptedAnswers, explanationVi, evidenceQuote!
  };
}

/**
 * Selects verified, published questions matching the requested ExamTemplate.
 * Enforces that unpublished/incomplete questions NEVER enter any exam, and Final Mock Exams
 * ONLY pull from their dedicated unseen pool (MOCK_1..MOCK_5).
 */
export async function selectQuestionsForTemplate(template: {
  id: string;
  code: string;
  examType: string;
  unitId: number | null;
  totalQuestions: number;
  poolTag: string;
}) {
  const baseWhere = {
    published: true,
    verificationStatus: "VERIFIED",
    NOT: { correctAnswer: "" },
  };

  if (template.examType === "FINAL_MOCK") {
    const qs = await prisma.question.findMany({
      where: { ...baseWhere, pool: template.poolTag },
      orderBy: { code: "asc" },
      take: template.totalQuestions,
    });
    return qs;
  }

  if (template.examType === "TEXTBOOK_BANK") {
    // 1. Multi-Unit Skill Focused Textbook Drills (never pull from unseen MOCK_1..MOCK_5!)
    if (template.poolTag === "TB_SKILL_VOCAB") {
      const perUnitBatches = await Promise.all(
        Array.from({ length: 10 }, (_, idx) =>
          prisma.question.findMany({
            where: {
              ...baseWhere,
              unitId: idx + 1,
              skill: "VOCABULARY",
              NOT: { pool: { startsWith: "MOCK_" } },
            },
            orderBy: { code: "asc" },
            take: idx < 5 ? 3 : 2,
          })
        )
      );
      return perUnitBatches.flat().slice(0, template.totalQuestions);
    }

    if (template.poolTag === "TB_SKILL_READING") {
      // Pick 4 complete multi-unit reading passages (5 questions each = 20 Qs, grouped consecutively by passage)
      const targetUnits = [1, 4, 7, 10];
      const collected = [];
      for (const uId of targetUnits) {
        const passage = await prisma.readingPassage.findFirst({
          where: { unitId: uId, published: true, verificationStatus: "VERIFIED" },
          orderBy: { code: "asc" },
        });
        if (passage) {
          const pQs = await prisma.question.findMany({
            where: {
              ...baseWhere,
              readingPassageId: passage.id,
              NOT: { pool: { startsWith: "MOCK_" } },
            },
            orderBy: { code: "asc" },
            take: 5,
          });
          collected.push(...pQs);
        }
      }
      if (collected.length < template.totalQuestions) {
        const extra = await prisma.question.findMany({
          where: {
            ...baseWhere,
            skill: "READING",
            NOT: { pool: { startsWith: "MOCK_" } },
          },
          orderBy: [{ unitId: "asc" }, { code: "asc" }],
          take: template.totalQuestions,
        });
        const merged = Array.from(new Map([...collected, ...extra].map((q) => [q.id, q])).values());
        return merged.slice(0, template.totalQuestions);
      }
      return collected.slice(0, template.totalQuestions);
    }

    if (template.poolTag === "TB_SKILL_LISTENING") {
      // Pick 3 complete multi-unit listening lessons (5 questions each = 15 Qs, grouped by audio clip)
      const targetUnits = [2, 5, 9];
      const collected = [];
      for (const uId of targetUnits) {
        const lesson = await prisma.listeningLesson.findFirst({
          where: { unitId: uId, published: true, verificationStatus: "VERIFIED" },
          orderBy: { code: "asc" },
        });
        if (lesson) {
          const lQs = await prisma.question.findMany({
            where: {
              ...baseWhere,
              listeningLessonId: lesson.id,
              NOT: { pool: { startsWith: "MOCK_" } },
            },
            orderBy: { code: "asc" },
            take: 5,
          });
          collected.push(...lQs);
        }
      }
      return collected.slice(0, template.totalQuestions);
    }

    // 2. Dedicated Textbook Exam Pools (TB_MIDTERM_U1_U5, TB_PROGRESS_U6_U10, TB_FULL_1..3, TB_BOOSTER_GRAMMAR, TB_TRAPS)
    const dedicated = await prisma.question.findMany({
      where: { ...baseWhere, pool: template.poolTag },
      orderBy: { code: "asc" },
      take: template.totalQuestions,
    });
    return dedicated;
  }

  if (template.examType === "DIAGNOSTIC") {
    const diag = await prisma.question.findMany({
      where: { ...baseWhere, pool: "DIAGNOSTIC" },
      orderBy: [{ unitId: "asc" }, { code: "asc" }],
    });
    const extraVocab = await prisma.question.findMany({
      where: { ...baseWhere, skill: "VOCABULARY", pool: "MINI_TEST" },
      orderBy: { unitId: "asc" },
      take: 6,
    });
    const extraRead = await prisma.question.findMany({
      where: { ...baseWhere, skill: "READING", NOT: { pool: { startsWith: "MOCK_" } } },
      orderBy: { unitId: "asc" },
      take: 4,
    });
    const extraListen = await prisma.question.findMany({
      where: { ...baseWhere, skill: "LISTENING", NOT: { pool: { startsWith: "MOCK_" } } },
      orderBy: { unitId: "asc" },
      take: 4,
    });
    const combined = [...diag, ...extraVocab, ...extraRead, ...extraListen];
    const dedup = Array.from(new Map(combined.map((q) => [q.id, q])).values());
    return dedup.slice(0, template.totalQuestions);
  }

  // Unit MINI_TEST or MASTERY_TEST
  const unitId = template.unitId ?? 1;
  const targetPool = template.examType === "MINI_TEST" ? "MINI_TEST" : "MASTERY_TEST";
  const primary = await prisma.question.findMany({
    where: { ...baseWhere, unitId, pool: targetPool },
    orderBy: { code: "asc" },
  });

  const readingExtra = await prisma.question.findMany({
    where: { ...baseWhere, unitId, skill: "READING", NOT: { pool: { startsWith: "MOCK_" } } },
    take: template.examType === "MASTERY_TEST" ? 3 : 1,
    orderBy: { code: "asc" },
  });
  const listeningExtra = await prisma.question.findMany({
    where: { ...baseWhere, unitId, skill: "LISTENING", NOT: { pool: { startsWith: "MOCK_" } } },
    take: template.examType === "MASTERY_TEST" ? 2 : 1,
    orderBy: { code: "asc" },
  });
  const fallbackPractice = await prisma.question.findMany({
    where: { ...baseWhere, unitId, pool: "PRACTICE" },
    take: 10,
    orderBy: { code: "asc" },
  });

  const combined = [...primary, ...readingExtra, ...listeningExtra, ...fallbackPractice];
  const dedup = Array.from(new Map(combined.map((q) => [q.id, q])).values());
  return dedup.slice(0, template.totalQuestions);
}

/**
 * Starts a new exam attempt (or resumes an active un-expired one for the same template).
 */
export async function startOrResumeExamAttempt(userId: string, examTemplateId: string) {
  const template = await prisma.examTemplate.findUnique({ where: { id: examTemplateId } });
  if (!template || !template.published) {
    throw new Error("Không tìm thấy đề thi hợp lệ.");
  }

  // Enforce Final Mock Mastery Gate strictly!
  if (template.requiresMasteryGate) {
    const unlock = await checkFinalMockUnlock(userId);
    if (!unlock.unlocked) {
      throw new Error(
        `FINAL_MOCK_LOCKED: Bạn cần đạt chuẩn Mastery Unit 1–10 (≥90% mỗi kỹ năng và 0 lỗi tồn) trước khi mở khóa ${template.title}. Hiện tại đã đạt ${unlock.unitsMastered}/10 Unit.`
      );
    }
  }

  const now = new Date();
  const existingActive = await prisma.examAttempt.findFirst({
    where: {
      userId,
      examTemplateId: template.id,
      status: "IN_PROGRESS",
      expiresAt: { gt: now },
    },
  });

  if (existingActive) {
    return existingActive;
  }

  const questions = await selectQuestionsForTemplate(template);
  if (questions.length === 0) {
    throw new Error("Đề thi chưa có đủ câu hỏi đã kiểm định.");
  }

  const expiresAt = new Date(now.getTime() + template.durationMinutes * 60 * 1000);
  return prisma.examAttempt.create({
    data: {
      userId,
      examTemplateId: template.id,
      status: "IN_PROGRESS",
      startedAt: now,
      expiresAt,
      questionIdsJson: JSON.stringify(questions.map((q) => q.id)),
      draftAnswersJson: "{}",
      flaggedIdsJson: "[]",
      listeningPlaysJson: "{}",
    },
  });
}

/**
 * Grades an exam attempt strictly on the server, logs Mistakes & UserAnswers,
 * updates Diagnostic/Unit Mastery states, compares against previous attempt, and locks attempt as SUBMITTED/AUTO_SUBMITTED.
 */
export async function finalizeExamAttempt(params: {
  attemptId: string;
  userId: string;
  submittedAnswers?: Record<string, string>;
  autoSubmitted?: boolean;
}) {
  const attempt = await prisma.examAttempt.findFirst({
    where: { id: params.attemptId, userId: params.userId },
    include: { examTemplate: true },
  });
  if (!attempt) throw new Error("Không tìm thấy phiên thi.");

  if (attempt.status !== "IN_PROGRESS") {
    return attempt;
  }

  const questionIds: string[] = JSON.parse(attempt.questionIdsJson || "[]");
  const savedDrafts: Record<string, string> = JSON.parse(attempt.draftAnswersJson || "{}");
  const finalDrafts: Record<string, string> = {
    ...savedDrafts,
    ...(params.submittedAnswers || {}),
  };

  const questions = await prisma.question.findMany({
    where: { id: { in: questionIds } },
    include: { grammarTopic: true },
  });
  const qMap = new Map(questions.map((q) => [q.id, q]));

  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const skillStats: Record<string, { correct: number; total: number; percent: number }> = {};
  const unitStats: Record<number, { correct: number; total: number; percent: number }> = {};
  const touchedUnits = new Set<number>();

  const answerMode =
    attempt.examTemplate.examType === "DIAGNOSTIC"
      ? "DIAGNOSTIC"
      : attempt.examTemplate.examType === "MINI_TEST"
      ? "MINI_TEST"
      : attempt.examTemplate.examType === "MASTERY_TEST"
      ? "MASTERY_TEST"
      : attempt.examTemplate.examType === "TEXTBOOK_BANK"
      ? "TEXTBOOK_BANK"
      : "FINAL_MOCK";

  for (const qId of questionIds) {
    const q = qMap.get(qId);
    if (!q) continue;

    touchedUnits.add(q.unitId);
    const rawAns = (finalDrafts[qId] || "").trim();
    const isUnanswered = rawAns.length === 0;
    const isCorrect = !isUnanswered && gradeAnswer(rawAns, q.correctAnswer, q.acceptedAnswersJson, q.questionType);

    if (isUnanswered) unansweredCount += 1;
    else if (isCorrect) correctCount += 1;
    else wrongCount += 1;

    if (!skillStats[q.skill]) skillStats[q.skill] = { correct: 0, total: 0, percent: 0 };
    skillStats[q.skill].total += 1;
    if (isCorrect) skillStats[q.skill].correct += 1;

    if (!unitStats[q.unitId]) unitStats[q.unitId] = { correct: 0, total: 0, percent: 0 };
    unitStats[q.unitId].total += 1;
    if (isCorrect) unitStats[q.unitId].correct += 1;

    await prisma.userAnswer.create({
      data: {
        userId: params.userId,
        questionId: q.id,
        examAttemptId: attempt.id,
        mode: answerMode,
        submittedText: rawAns,
        isCorrect,
      },
    });

    if (!isCorrect) {
      await prisma.mistake.upsert({
        where: { userId_questionId: { userId: params.userId, questionId: q.id } },
        update: {
          userWrongAnswer: rawAns || "(Bỏ trống)",
          mistakeCount: { increment: 1 },
          resolved: false,
          retestCorrectCount: 0,
          retestQuestionIdsJson: "[]",
          resolvedAt: null,
          lastOccurredAt: new Date(),
        },
        create: {
          userId: params.userId,
          questionId: q.id,
          unitId: q.unitId,
          skill: q.skill,
          topic: q.grammarTopic?.title || q.vocabWordRef || `Unit ${q.unitId} — ${q.skill}`,
          formulaRef: q.formulaRef,
          errorCategory: q.errorCategory,
          userWrongAnswer: rawAns || "(Bỏ trống)",
          correctAnswer: q.correctAnswer,
          reasonVi: q.explanationVi,
        },
      });
    }
  }

  for (const sk of Object.keys(skillStats)) {
    const s = skillStats[sk];
    s.percent = s.total > 0 ? Math.round((s.correct / s.total) * 1000) / 10 : 0;
  }
  for (const uKey of Object.keys(unitStats)) {
    const u = unitStats[Number(uKey)];
    u.percent = u.total > 0 ? Math.round((u.correct / u.total) * 1000) / 10 : 0;
  }

  const totalQs = questionIds.length || 1;
  const totalScore = Math.round((correctCount / totalQs) * 1000) / 10;

  // Compare with previous completed attempt on same template or same examType
  const previousAttempt = await prisma.examAttempt.findFirst({
    where: {
      userId: params.userId,
      id: { not: attempt.id },
      status: { in: ["SUBMITTED", "AUTO_SUBMITTED"] },
      examTemplate: { examType: attempt.examTemplate.examType },
    },
    orderBy: { submittedAt: "desc" },
  });

  const strengths = Object.entries(skillStats)
    .filter(([, v]) => v.percent >= 80)
    .map(([k, v]) => `${k} (${v.percent}%)`);
  const weaknesses = Object.entries(skillStats)
    .filter(([, v]) => v.percent < 80)
    .map(([k, v]) => `${k} (${v.percent}%)`);
  const weakUnits = Object.entries(unitStats)
    .filter(([, v]) => v.percent < 80)
    .map(([u, v]) => ({ unitId: Number(u), percent: v.percent }))
    .sort((a, b) => a.percent - b.percent);

  const now = new Date();
  const timeSpentSec = Math.max(
    1,
    Math.min(
      attempt.examTemplate.durationMinutes * 60,
      Math.round((now.getTime() - new Date(attempt.startedAt).getTime()) / 1000)
    )
  );

  const reportSummary = {
    passed: totalScore >= attempt.examTemplate.passingScore,
    passingScore: attempt.examTemplate.passingScore,
    strengths,
    weaknesses,
    weakUnits,
    unitStats,
    previousScore: previousAttempt?.totalScore ?? null,
    scoreDelta:
      previousAttempt?.totalScore !== null && previousAttempt?.totalScore !== undefined
        ? Math.round((totalScore - previousAttempt.totalScore) * 10) / 10
        : null,
    improvementPlanVi:
      weakUnits.length > 0
        ? `Ưu tiên ôn lại ${weakUnits.slice(0, 3).map((w) => `Unit ${w.unitId} (${w.percent}%)`).join(", ")} và xử lý toàn bộ câu sai trong Mistake Book trước khi thi lại.`
        : "Kết quả rất vững! Tiếp tục duy trì ôn SRS và chinh phục chặng Mastery tiếp theo.",
  };

  const finalized = await prisma.examAttempt.update({
    where: { id: attempt.id },
    data: {
      status: params.autoSubmitted ? "AUTO_SUBMITTED" : "SUBMITTED",
      submittedAt: now,
      timeSpentSec,
      draftAnswersJson: JSON.stringify(finalDrafts),
      totalScore,
      skillScoresJson: JSON.stringify(skillStats),
      correctCount,
      wrongCount,
      unansweredCount,
      reportSummaryJson: JSON.stringify(reportSummary),
    },
    include: { examTemplate: true },
  });

  // Record StudySession + update User.diagnosticDone + recalculate touched Units Mastery!
  await prisma.studySession.create({
    data: {
      userId: params.userId,
      module: "MOCK_TEST",
      unitId: attempt.examTemplate.unitId,
      durationSec: timeSpentSec,
      itemsDone: totalQs,
      startedAt: attempt.startedAt,
      endedAt: now,
    },
  });

  if (attempt.examTemplate.examType === "DIAGNOSTIC") {
    await prisma.user.update({
      where: { id: params.userId },
      data: { diagnosticDone: true },
    });
  }

  for (const uId of touchedUnits) {
    await recalculateUnitMastery(params.userId, uId);
  }

  return finalized;
}
