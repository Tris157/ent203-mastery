import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import {
  checkFinalMockUnlock,
  computeHonestExamReadiness,
  computeSkillMastery,
  getMasteryBand,
} from "@/lib/adaptive";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Chưa khởi tạo dữ liệu người học." }, { status: 404 });
  }

  const [
    units,
    masteryRows,
    skillMastery,
    mockUnlock,
    totalVocab,
    masteredVocab,
    dueVocab,
    totalGrammarTopics,
    unresolvedMistakes,
    resolvedMistakes,
    totalAnswers,
    distinctAnsweredRows,
    examHistory,
    studySessions,
    activeExam,
  ] = await Promise.all([
    prisma.unit.findMany({ orderBy: { id: "asc" } }),
    prisma.masteryProgress.findMany({ where: { userId: user.id, skill: "OVERALL" }, orderBy: { unitId: "asc" } }),
    computeSkillMastery(user.id),
    checkFinalMockUnlock(user.id),
    prisma.vocabulary.count({ where: { published: true } }),
    prisma.reviewSchedule.count({ where: { userId: user.id, itemType: "VOCABULARY", status: "MASTERED" } }),
    prisma.reviewSchedule.count({ where: { userId: user.id, itemType: "VOCABULARY", nextReviewAt: { lte: new Date() } } }),
    prisma.grammarTopic.count({ where: { published: true } }),
    prisma.mistake.count({ where: { userId: user.id, resolved: false } }),
    prisma.mistake.count({ where: { userId: user.id, resolved: true } }),
    prisma.userAnswer.count({ where: { userId: user.id } }),
    prisma.userAnswer.findMany({ where: { userId: user.id }, select: { questionId: true }, distinct: ["questionId"] }),
    prisma.examAttempt.findMany({
      where: { userId: user.id, status: { in: ["SUBMITTED", "AUTO_SUBMITTED"] } },
      include: { examTemplate: { select: { code: true, title: true, examType: true, unitId: true } } },
      orderBy: { submittedAt: "desc" },
      take: 15,
    }),
    prisma.studySession.findMany({
      where: { userId: user.id },
      orderBy: { startedAt: "desc" },
      take: 30,
    }),
    prisma.examAttempt.findFirst({
      where: { userId: user.id, status: "IN_PROGRESS", expiresAt: { gt: new Date() } },
      include: { examTemplate: { select: { title: true } } },
    }),
  ]);

  const masteryMap = new Map(masteryRows.map((m) => [m.unitId, m]));
  const unitProgress = units.map((u) => {
    const m = masteryMap.get(u.id);
    const score = m?.masteryScore ?? 0;
    return {
      unitId: u.id,
      slug: u.slug,
      title: u.title,
      vietnameseTitle: u.vietnameseTitle,
      status: m?.status ?? (u.id === 1 ? "IN_PROGRESS" : "LOCKED"),
      theoryCompleted: m?.theoryCompleted ?? false,
      practiceCompleted: m?.practiceCompleted ?? 0,
      practiceRequired: m?.practiceRequired ?? 10,
      miniTestScore: m?.miniTestScore ?? null,
      masteryTestScore: m?.masteryTestScore ?? null,
      retestPassed: m?.retestPassed ?? false,
      coreMistakesCleared: m?.coreMistakesCleared ?? true,
      masteryScore: score,
      band: getMasteryBand(score),
    };
  });

  const unitsMastered = unitProgress.filter((u) => u.status === "MASTERED").length;
  const overallProgramProgress = Math.round((unitsMastered / 10) * 100);
  const avgMasteryScore =
    unitProgress.length > 0
      ? Math.round((unitProgress.reduce((s, u) => s + u.masteryScore, 0) / unitProgress.length) * 10) / 10
      : 0;

  // Count Grammar topics belonging to mastered units or >=90% accuracy with >=5 answers
  const grammarMasteredTopics = await prisma.grammarTopic.findMany({
    where: { published: true },
    select: { id: true, unitId: true },
  });
  let masteredGrammarCount = 0;
  for (const gt of grammarMasteredTopics) {
    const uRow = masteryMap.get(gt.unitId);
    if (uRow?.status === "MASTERED") masteredGrammarCount += 1;
  }

  const totalStudyMinutes = Math.round(
    studySessions.reduce((acc, s) => acc + s.durationSec, 0) / 60
  );

  const examReadiness = computeHonestExamReadiness({
    skillMastery,
    unitsMastered,
    totalCompletedExams: examHistory.length,
    unresolvedMistakes,
    distinctQuestionsAnswered: distinctAnsweredRows.length,
  });

  // Real progress trend series strictly from real ExamAttempts (empty array if no exams taken — ZERO fake chart data!)
  const progressChart = [...examHistory]
    .reverse()
    .map((a, idx) => ({
      index: idx + 1,
      date: a.submittedAt ? new Date(a.submittedAt).toLocaleDateString("vi-VN") : "",
      title: a.examTemplate.title,
      examType: a.examTemplate.examType,
      score: a.totalScore ?? 0,
    }));

  return NextResponse.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      targetExamDate: user.targetExamDate,
      dailyGoalMins: user.dailyGoalMins,
      diagnosticDone: user.diagnosticDone,
    },
    activeExam: activeExam
      ? { id: activeExam.id, title: activeExam.examTemplate.title, expiresAt: activeExam.expiresAt }
      : null,
    summary: {
      overallProgramProgress,
      unitsMastered,
      avgMasteryScore,
      avgMasteryBand: getMasteryBand(avgMasteryScore),
      masteredVocab,
      totalVocab,
      dueVocab,
      masteredGrammarCount,
      totalGrammarTopics,
      unresolvedMistakes,
      resolvedMistakes,
      totalAnswers,
      distinctQuestionsAnswered: distinctAnsweredRows.length,
      totalStudyMinutes,
      completedExamsCount: examHistory.length,
    },
    skillMastery,
    examReadiness,
    mockUnlock,
    unitProgress,
    progressChart,
    recentExams: examHistory.map((e) => ({
      id: e.id,
      code: e.examTemplate.code,
      title: e.examTemplate.title,
      examType: e.examTemplate.examType,
      totalScore: e.totalScore,
      correctCount: e.correctCount,
      wrongCount: e.wrongCount,
      unansweredCount: e.unansweredCount,
      timeSpentSec: e.timeSpentSec,
      submittedAt: e.submittedAt,
    })),
  });
}
