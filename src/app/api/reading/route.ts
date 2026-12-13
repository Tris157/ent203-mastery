import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { submitAndCoachAnswer } from "@/lib/grading";
import { recalculateUnitMastery } from "@/lib/adaptive";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const unitParam = searchParams.get("unitId");
  const mode = searchParams.get("mode") || "GUIDED"; // GUIDED | PRACTICE | EXAM
  const unitId = unitParam && unitParam !== "all" ? Number(unitParam) : undefined;

  const passages = await prisma.readingPassage.findMany({
    where: {
      published: true,
      ...(unitId ? { unitId } : {}),
    },
    include: {
      questions: {
        where: { published: true, verificationStatus: "VERIFIED" },
        orderBy: { code: "asc" },
      },
    },
    orderBy: [{ code: "asc" }],
  });

  return NextResponse.json({
    mode,
    passages: passages.map((p) => {
      const paragraphs = JSON.parse(p.paragraphsJson || "[]") as Array<{
        id: string;
        en: string;
        vi: string;
        keywords: string[];
      }>;
      const glossary = JSON.parse(p.glossaryJson || "[]");

      return {
        id: p.id,
        code: p.code,
        unitId: p.unitId,
        title: p.title,
        topic: p.topic,
        difficulty: p.difficulty,
        estimatedMinutes: p.estimatedMinutes,
        sourceDoc: p.sourceDoc,
        sourcePage: p.sourcePage,
        sourceType: p.sourceType,
        isPersonalStudyOnly: p.isPersonalStudyOnly,
        // Strictly hide translations, glossary, keywords & strategy in EXAM mode!
        readingStrategyVi: mode === "EXAM" ? null : p.readingStrategyVi,
        glossary: mode === "EXAM" ? [] : glossary,
        paragraphs: paragraphs.map((para) => ({
          id: para.id,
          en: para.en,
          vi: mode === "GUIDED" ? para.vi : null,
          keywords: mode === "GUIDED" ? para.keywords : [],
        })),
        questions: p.questions.map((q) => ({
          id: q.id,
          code: q.code,
          questionType: q.questionType,
          prompt: q.prompt,
          options: q.optionsJson ? JSON.parse(q.optionsJson) : null,
          difficulty: q.difficulty,
          // Practice/Exam mode NEVER leaks answers before submit!
          hintVi: mode === "PRACTICE" ? `Gợi ý định vị: Quét từ khóa chính trong bài đọc (${p.title}).` : null,
        })),
      };
    }),
  });
}

const SubmitReadingSchema = z.object({
  passageId: z.string().min(1),
  answers: z.record(z.string(), z.string()),
  timeSpentSec: z.number().int().min(0).optional(),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const body = await req.json();
  const parsed = SubmitReadingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu nộp bài đọc không hợp lệ." }, { status: 400 });
  }

  const passage = await prisma.readingPassage.findUnique({
    where: { id: parsed.data.passageId },
    include: { questions: { where: { published: true }, orderBy: { code: "asc" } } },
  });
  if (!passage) return NextResponse.json({ error: "Không tìm thấy bài đọc." }, { status: 404 });

  const results = [];
  let correctCount = 0;
  for (const q of passage.questions) {
    const submittedText = parsed.data.answers[q.id] || "";
    const feedback = await submitAndCoachAnswer({
      userId: user.id,
      questionId: q.id,
      submittedText,
      mode: "PRACTICE",
    });
    if (feedback.isCorrect) correctCount += 1;
    results.push(feedback);
  }

  const scorePercent =
    passage.questions.length > 0 ? Math.round((correctCount / passage.questions.length) * 1000) / 10 : 0;

  await prisma.studySession.create({
    data: {
      userId: user.id,
      module: "READING",
      unitId: passage.unitId,
      durationSec: parsed.data.timeSpentSec || 180,
      itemsDone: passage.questions.length,
      endedAt: new Date(),
    },
  });

  await recalculateUnitMastery(user.id, passage.unitId);

  return NextResponse.json({
    passageId: passage.id,
    correctCount,
    totalQuestions: passage.questions.length,
    scorePercent,
    results,
    fullParagraphs: JSON.parse(passage.paragraphsJson || "[]"),
  });
}
