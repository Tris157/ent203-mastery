import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getMasteryBand, recalculateUnitMastery } from "@/lib/adaptive";

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const unitId = Number(id);
  if (!Number.isInteger(unitId) || unitId < 1 || unitId > 10) {
    return NextResponse.json({ error: "Unit ID không hợp lệ (1–10)." }, { status: 400 });
  }

  const user = await getCurrentUser();
  const unit = await prisma.unit.findUnique({
    where: { id: unitId },
    include: {
      lessons: { orderBy: { orderIndex: "asc" } },
      grammarTopics: { where: { published: true }, orderBy: { code: "asc" } },
      vocabularyItems: { where: { published: true }, orderBy: { code: "asc" } },
      readingPassages: {
        where: { published: true },
        orderBy: { code: "asc" },
        select: { id: true, code: true, title: true, topic: true, difficulty: true, estimatedMinutes: true, sourceType: true },
      },
      listeningLessons: {
        where: { published: true },
        orderBy: { code: "asc" },
        select: { id: true, code: true, title: true, format: true, difficulty: true, scenarioVi: true },
      },
      speakingTopics: {
        where: { published: true },
        orderBy: { code: "asc" },
        select: { id: true, code: true, category: true, questionEn: true, questionVi: true, difficulty: true },
      },
    },
  });

  if (!unit) {
    return NextResponse.json({ error: "Không tìm thấy Unit." }, { status: 404 });
  }

  const [examTemplates, practiceQuestions, mastery, mistakes] = await Promise.all([
    prisma.examTemplate.findMany({
      where: { unitId, published: true },
      orderBy: { examType: "asc" },
    }),
    prisma.question.findMany({
      where: {
        unitId,
        published: true,
        verificationStatus: "VERIFIED",
        pool: { in: ["PRACTICE", "RETEST"] },
        skill: { in: ["GRAMMAR", "VOCABULARY"] },
      },
      take: 15,
      orderBy: { code: "asc" },
    }),
    user
      ? prisma.masteryProgress.findUnique({
          where: { userId_unitId_skill: { userId: user.id, unitId, skill: "OVERALL" } },
        })
      : null,
    user
      ? prisma.mistake.findMany({
          where: { userId: user.id, unitId },
          orderBy: [{ resolved: "asc" }, { mistakeCount: "desc" }],
        })
      : [],
  ]);

  const score = mastery?.masteryScore ?? 0;

  return NextResponse.json({
    unit: {
      id: unit.id,
      slug: unit.slug,
      title: unit.title,
      vietnameseTitle: unit.vietnameseTitle,
      overview: unit.overview,
      objectives: JSON.parse(unit.objectivesJson || "[]"),
      grammarSummary: JSON.parse(unit.grammarSummaryJson || "[]"),
      vocabThemes: JSON.parse(unit.vocabThemesJson || "[]"),
      masteryThreshold: unit.masteryThreshold,
    },
    mastery: {
      status: mastery?.status ?? (unitId === 1 ? "IN_PROGRESS" : "LOCKED"),
      theoryCompleted: mastery?.theoryCompleted ?? false,
      practiceCompleted: mastery?.practiceCompleted ?? 0,
      practiceRequired: mastery?.practiceRequired ?? 10,
      miniTestScore: mastery?.miniTestScore ?? null,
      masteryTestScore: mastery?.masteryTestScore ?? null,
      retestPassed: mastery?.retestPassed ?? false,
      coreMistakesCleared: mastery?.coreMistakesCleared ?? true,
      masteryScore: score,
      band: getMasteryBand(score),
    },
    lessons: unit.lessons,
    grammarTopics: unit.grammarTopics.map((g) => ({
      ...g,
      usages: JSON.parse(g.usageJson || "[]"),
      signals: JSON.parse(g.signalsJson || "[]"),
      examRecognition: JSON.parse(g.examRecognitionJson || "[]"),
      specialCases: JSON.parse(g.specialCasesJson || "[]"),
      memoryTips: JSON.parse(g.memoryTipsJson || "[]"),
      vietnameseTraps: JSON.parse(g.vietnameseTrapsJson || "[]"),
      examples: JSON.parse(g.examplesJson || "[]"),
    })),
    vocabulary: unit.vocabularyItems.map((v) => ({
      ...v,
      collocations: JSON.parse(v.collocationsJson || "[]"),
      wordFamily: JSON.parse(v.wordFamilyJson || "[]"),
      synonyms: JSON.parse(v.synonymsJson || "[]"),
      antonyms: JSON.parse(v.antonymsJson || "[]"),
    })),
    readingPassages: unit.readingPassages,
    listeningLessons: unit.listeningLessons,
    speakingTopics: unit.speakingTopics,
    examTemplates,
    practiceQuestions: practiceQuestions.map((q) => ({
      id: q.id,
      code: q.code,
      unitId: q.unitId,
      skill: q.skill,
      questionType: q.questionType,
      prompt: q.prompt,
      options: q.optionsJson ? JSON.parse(q.optionsJson) : null,
      difficulty: q.difficulty,
    })),
    mistakes,
  });
}

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const { id } = await context.params;
  const unitId = Number(id);
  if (!Number.isInteger(unitId) || unitId < 1 || unitId > 10) {
    return NextResponse.json({ error: "Unit ID không hợp lệ." }, { status: 400 });
  }

  const body = (await req.json()) as { theoryCompleted?: boolean };
  if (typeof body.theoryCompleted === "boolean") {
    await prisma.masteryProgress.upsert({
      where: { userId_unitId_skill: { userId: user.id, unitId, skill: "OVERALL" } },
      update: { theoryCompleted: body.theoryCompleted },
      create: {
        userId: user.id,
        unitId,
        skill: "OVERALL",
        theoryCompleted: body.theoryCompleted,
        status: unitId === 1 ? "IN_PROGRESS" : "LOCKED",
        unlockedAt: unitId === 1 ? new Date() : null,
      },
    });
    const recalculated = await recalculateUnitMastery(user.id, unitId);
    return NextResponse.json({ mastery: recalculated });
  }

  return NextResponse.json({ error: "Thiếu dữ liệu cập nhật." }, { status: 400 });
}
