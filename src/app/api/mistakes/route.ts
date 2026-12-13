import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category") || "ALL";
  const status = searchParams.get("status") || "UNRESOLVED"; // ALL | UNRESOLVED | RESOLVED
  const unitParam = searchParams.get("unitId");
  const mode = searchParams.get("mode"); // "fix-session" generates DIFFERENT equivalent questions!

  const unitId = unitParam && unitParam !== "all" ? Number(unitParam) : undefined;

  const mistakes = await prisma.mistake.findMany({
    where: {
      userId: user.id,
      ...(category !== "ALL" ? { errorCategory: category } : {}),
      ...(status === "UNRESOLVED" ? { resolved: false } : status === "RESOLVED" ? { resolved: true } : {}),
      ...(unitId ? { unitId } : {}),
    },
    include: {
      question: {
        select: { id: true, code: true, prompt: true, questionType: true, grammarTopicId: true },
      },
    },
    orderBy: [{ resolved: "asc" }, { mistakeCount: "desc" }, { lastOccurredAt: "desc" }],
  });

  const allUserMistakes = await prisma.mistake.findMany({
    where: { userId: user.id },
    select: { errorCategory: true, resolved: true, unitId: true },
  });

  const categoryCounts: Record<string, number> = {};
  for (const m of allUserMistakes.filter((x) => !x.resolved)) {
    categoryCounts[m.errorCategory] = (categoryCounts[m.errorCategory] || 0) + 1;
  }

  // Build "Fix My Weaknesses" session using DIFFERENT equivalent questions (never the exact same question ID!)
  let fixSessionQuestions: Array<{
    targetMistakeId: string;
    targetTopic: string;
    retestProgress: number;
    question: {
      id: string;
      code: string;
      unitId: number;
      skill: string;
      questionType: string;
      prompt: string;
      options: string[] | null;
      difficulty: number;
    };
  }> = [];

  if (mode === "fix-session") {
    const unresolved = mistakes.filter((m) => !m.resolved).slice(0, 8);
    const usedIds = new Set<string>();

    for (const m of unresolved) {
      const alreadyPassed: string[] = JSON.parse(m.retestQuestionIdsJson || "[]");
      const excludeIds = [m.questionId, ...alreadyPassed, ...Array.from(usedIds)];

      // Find equivalent question in same Unit + Skill (prefer same grammarTopicId or errorCategory), NEVER from MOCK pools
      const candidate =
        (await prisma.question.findFirst({
          where: {
            published: true,
            verificationStatus: "VERIFIED",
            unitId: m.unitId,
            skill: m.skill,
            id: { notIn: excludeIds },
            NOT: { pool: { startsWith: "MOCK_" } },
            ...(m.question.grammarTopicId ? { grammarTopicId: m.question.grammarTopicId } : {}),
          },
          orderBy: [{ pool: "desc" }, { difficulty: "asc" }],
        })) ||
        (await prisma.question.findFirst({
          where: {
            published: true,
            verificationStatus: "VERIFIED",
            unitId: m.unitId,
            id: { notIn: excludeIds },
            NOT: { pool: { startsWith: "MOCK_" } },
          },
        }));

      if (candidate) {
        usedIds.add(candidate.id);
        fixSessionQuestions.push({
          targetMistakeId: m.id,
          targetTopic: m.topic,
          retestProgress: m.retestCorrectCount,
          question: {
            id: candidate.id,
            code: candidate.code,
            unitId: candidate.unitId,
            skill: candidate.skill,
            questionType: candidate.questionType,
            prompt: candidate.prompt,
            options: candidate.optionsJson ? JSON.parse(candidate.optionsJson) : null,
            difficulty: candidate.difficulty,
          },
        });
      }
    }
  }

  return NextResponse.json({
    mistakes: mistakes.map((m) => ({
      id: m.id,
      questionId: m.questionId,
      questionCode: m.question.code,
      questionPrompt: m.question.prompt,
      unitId: m.unitId,
      skill: m.skill,
      topic: m.topic,
      formulaRef: m.formulaRef,
      errorCategory: m.errorCategory,
      userWrongAnswer: m.userWrongAnswer,
      correctAnswer: m.correctAnswer,
      reasonVi: m.reasonVi,
      mistakeCount: m.mistakeCount,
      retestCorrectCount: m.retestCorrectCount,
      resolved: m.resolved,
      firstOccurredAt: m.firstOccurredAt,
      lastOccurredAt: m.lastOccurredAt,
      lastReviewedAt: m.lastReviewedAt,
      resolvedAt: m.resolvedAt,
    })),
    stats: {
      total: allUserMistakes.length,
      unresolved: allUserMistakes.filter((x) => !x.resolved).length,
      resolved: allUserMistakes.filter((x) => x.resolved).length,
      byCategory: categoryCounts,
    },
    fixSessionQuestions,
  });
}
