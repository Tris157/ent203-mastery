import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { submitAndCoachAnswer } from "@/lib/grading";
import { recalculateUnitMastery } from "@/lib/adaptive";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const unitParam = searchParams.get("unitId");
  const skill = searchParams.get("skill") || "ALL";
  const qType = searchParams.get("questionType") || "ALL";
  const diffParam = searchParams.get("difficulty");
  const limit = Math.min(50, Math.max(5, Number(searchParams.get("limit") || 15)));

  const unitId = unitParam && unitParam !== "all" ? Number(unitParam) : undefined;
  const difficulty = diffParam && diffParam !== "all" ? Number(diffParam) : undefined;

  const questions = await prisma.question.findMany({
    where: {
      published: true,
      verificationStatus: "VERIFIED",
      NOT: { pool: { startsWith: "MOCK_" } },
      ...(unitId ? { unitId } : {}),
      ...(skill !== "ALL" ? { skill } : { skill: { in: ["GRAMMAR", "VOCABULARY"] } }),
      ...(qType !== "ALL" ? { questionType: qType } : {}),
      ...(difficulty ? { difficulty } : {}),
    },
    orderBy: [{ unitId: "asc" }, { difficulty: "asc" }, { code: "asc" }],
    take: limit,
  });

  return NextResponse.json({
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
      sourceType: q.sourceType,
    })),
  });
}

const AnswerSchema = z.object({
  questionId: z.string().min(1),
  submittedText: z.string(),
  mode: z.enum(["PRACTICE", "RETEST", "FIX_WEAKNESS"]).optional(),
  timeSpentSec: z.number().int().min(0).optional(),
  targetMistakeId: z.string().optional(),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const body = await req.json();
  const parsed = AnswerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu câu trả lời không hợp lệ." }, { status: 400 });
  }

  try {
    const feedback = await submitAndCoachAnswer({
      userId: user.id,
      questionId: parsed.data.questionId,
      submittedText: parsed.data.submittedText,
      mode: parsed.data.mode || "PRACTICE",
      timeSpentSec: parsed.data.timeSpentSec || 15,
      targetMistakeId: parsed.data.targetMistakeId,
    });

    const q = await prisma.question.findUnique({ where: { id: parsed.data.questionId }, select: { unitId: true, skill: true } });
    if (q) {
      await prisma.studySession.create({
        data: {
          userId: user.id,
          module: q.skill,
          unitId: q.unitId,
          durationSec: Math.max(10, parsed.data.timeSpentSec || 15),
          itemsDone: 1,
          endedAt: new Date(),
        },
      });
      await recalculateUnitMastery(user.id, q.unitId);
    }

    return NextResponse.json({ feedback });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Lỗi chấm bài." }, { status: 400 });
  }
}
