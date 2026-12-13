import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { checkFinalMockUnlock } from "@/lib/adaptive";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const [templates, unlockStatus, attempts] = await Promise.all([
    prisma.examTemplate.findMany({
      where: { published: true },
      orderBy: [{ examType: "asc" }, { unitId: "asc" }, { code: "asc" }],
    }),
    checkFinalMockUnlock(user.id),
    prisma.examAttempt.findMany({
      where: { userId: user.id },
      include: {
        examTemplate: { select: { code: true, title: true, examType: true, unitId: true, passingScore: true } },
      },
      orderBy: { startedAt: "desc" },
      take: 30,
    }),
  ]);

  const now = Date.now();
  const activeAttempt = attempts.find(
    (a) => a.status === "IN_PROGRESS" && new Date(a.expiresAt).getTime() > now
  );

  return NextResponse.json({
    unlockStatus,
    activeAttempt: activeAttempt
      ? {
          id: activeAttempt.id,
          examTemplateId: activeAttempt.examTemplateId,
          title: activeAttempt.examTemplate.title,
          expiresAt: activeAttempt.expiresAt,
        }
      : null,
    templates: templates.map((t) => ({
      ...t,
      weights: JSON.parse(t.weightsJson || "{}"),
      locked: t.requiresMasteryGate && !unlockStatus.unlocked,
    })),
    attempts: attempts.map((a) => ({
      id: a.id,
      examTemplateId: a.examTemplateId,
      code: a.examTemplate.code,
      title: a.examTemplate.title,
      examType: a.examTemplate.examType,
      passingScore: a.examTemplate.passingScore,
      status: a.status,
      startedAt: a.startedAt,
      submittedAt: a.submittedAt,
      timeSpentSec: a.timeSpentSec,
      totalScore: a.totalScore,
      correctCount: a.correctCount,
      wrongCount: a.wrongCount,
      unansweredCount: a.unansweredCount,
      tabLeaveCount: a.tabLeaveCount,
      skillScores: a.skillScoresJson ? JSON.parse(a.skillScoresJson) : null,
      reportSummary: a.reportSummaryJson ? JSON.parse(a.reportSummaryJson) : null,
    })),
  });
}
