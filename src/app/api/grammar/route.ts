import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const unitParam = searchParams.get("unitId");
  const topicId = searchParams.get("topicId");
  const qType = searchParams.get("questionType");

  const unitId = unitParam && unitParam !== "all" ? Number(unitParam) : undefined;

  const [topics, questions] = await Promise.all([
    prisma.grammarTopic.findMany({
      where: {
        published: true,
        ...(unitId ? { unitId } : {}),
      },
      orderBy: [{ unitId: "asc" }, { code: "asc" }],
    }),
    prisma.question.findMany({
      where: {
        published: true,
        verificationStatus: "VERIFIED",
        skill: "GRAMMAR",
        NOT: { pool: { startsWith: "MOCK_" } },
        ...(unitId ? { unitId } : {}),
        ...(topicId ? { grammarTopicId: topicId } : {}),
        ...(qType && qType !== "ALL" ? { questionType: qType } : {}),
      },
      orderBy: [{ unitId: "asc" }, { difficulty: "asc" }, { code: "asc" }],
      take: 60,
    }),
  ]);

  return NextResponse.json({
    topics: topics.map((g) => ({
      id: g.id,
      code: g.code,
      unitId: g.unitId,
      title: g.title,
      vietnameseTitle: g.vietnameseTitle,
      isBooster: g.isBooster,
      difficulty: g.difficulty,
      concept: g.concept,
      formula: g.formula,
      usages: JSON.parse(g.usageJson || "[]"),
      signals: JSON.parse(g.signalsJson || "[]"),
      examRecognition: JSON.parse(g.examRecognitionJson || "[]"),
      affirmativeForm: g.affirmativeForm,
      negativeForm: g.negativeForm,
      questionForm: g.questionForm,
      specialCases: JSON.parse(g.specialCasesJson || "[]"),
      memoryTips: JSON.parse(g.memoryTipsJson || "[]"),
      vietnameseTraps: JSON.parse(g.vietnameseTrapsJson || "[]"),
      examples: JSON.parse(g.examplesJson || "[]"),
      sourceDoc: g.sourceDoc,
      sourcePage: g.sourcePage,
      sourceType: g.sourceType,
    })),
    questions: questions.map((q) => ({
      id: q.id,
      code: q.code,
      unitId: q.unitId,
      skill: q.skill,
      pool: q.pool,
      questionType: q.questionType,
      prompt: q.prompt,
      options: q.optionsJson ? JSON.parse(q.optionsJson) : null,
      difficulty: q.difficulty,
      grammarTopicId: q.grammarTopicId,
      sourceType: q.sourceType,
    })),
  });
}
