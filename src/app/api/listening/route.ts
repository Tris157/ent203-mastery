import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { submitAndCoachAnswer } from "@/lib/grading";
import { recalculateUnitMastery } from "@/lib/adaptive";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const unitParam = searchParams.get("unitId");
  const mode = searchParams.get("mode") || "STUDY"; // STUDY | EXAM
  const unitId = unitParam && unitParam !== "all" ? Number(unitParam) : undefined;

  const lessons = await prisma.listeningLesson.findMany({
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
    orderBy: [{ unitId: "asc" }, { code: "asc" }],
  });

  return NextResponse.json({
    mode,
    lessons: lessons.map((l) => {
      const turns = JSON.parse(l.transcriptJson || "[]") as Array<{
        index: number;
        speaker: string;
        gender: "male" | "female";
        en: string;
        vi: string;
        keywords: string[];
      }>;
      return {
        id: l.id,
        code: l.code,
        unitId: l.unitId,
        title: l.title,
        format: l.format,
        difficulty: l.difficulty,
        scenarioVi: l.scenarioVi,
        audioUrl: l.audioUrl,
        audioNotice: l.audioNotice,
        sourceType: l.sourceType,
        // Transcript text & Vietnamese translation visible in STUDY mode; in EXAM mode send only TTS playback turns (hidden visually until submit) and strip VI/keywords!
        transcript: turns.map((t) => ({
          index: t.index,
          speaker: t.speaker,
          gender: t.gender,
          en: t.en,
          vi: mode === "STUDY" ? t.vi : null,
          keywords: mode === "STUDY" ? t.keywords : [],
        })),
        maxReplays: mode === "EXAM" ? 2 : null,
        questions: l.questions.map((q) => ({
          id: q.id,
          code: q.code,
          questionType: q.questionType,
          prompt: q.prompt,
          options: q.optionsJson ? JSON.parse(q.optionsJson) : null,
          difficulty: q.difficulty,
        })),
      };
    }),
  });
}

const SubmitListeningSchema = z.object({
  lessonId: z.string().min(1),
  answers: z.record(z.string(), z.string()),
  timeSpentSec: z.number().int().min(0).optional(),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const body = await req.json();
  const parsed = SubmitListeningSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu nộp bài nghe không hợp lệ." }, { status: 400 });
  }

  const lesson = await prisma.listeningLesson.findUnique({
    where: { id: parsed.data.lessonId },
    include: { questions: { where: { published: true }, orderBy: { code: "asc" } } },
  });
  if (!lesson) return NextResponse.json({ error: "Không tìm thấy bài nghe." }, { status: 404 });

  const results = [];
  let correctCount = 0;
  for (const q of lesson.questions) {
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
    lesson.questions.length > 0 ? Math.round((correctCount / lesson.questions.length) * 1000) / 10 : 0;

  await prisma.studySession.create({
    data: {
      userId: user.id,
      module: "LISTENING",
      unitId: lesson.unitId,
      durationSec: parsed.data.timeSpentSec || 180,
      itemsDone: lesson.questions.length,
      endedAt: new Date(),
    },
  });

  await recalculateUnitMastery(user.id, lesson.unitId);

  return NextResponse.json({
    lessonId: lesson.id,
    correctCount,
    totalQuestions: lesson.questions.length,
    scorePercent,
    results,
    fullTranscript: JSON.parse(lesson.transcriptJson || "[]"),
  });
}
