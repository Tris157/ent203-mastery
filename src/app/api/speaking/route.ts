import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { evaluateSpeakingTranscript } from "@/lib/speaking-evaluator";

export async function GET(req: Request) {
  const user = await getCurrentUser();
  const { searchParams } = new URL(req.url);
  const unitParam = searchParams.get("unitId");
  const category = searchParams.get("category");
  const unitId = unitParam && unitParam !== "all" ? Number(unitParam) : undefined;

  const [topics, attempts] = await Promise.all([
    prisma.speakingTopic.findMany({
      where: {
        published: true,
        ...(unitId ? { unitId } : {}),
        ...(category && category !== "ALL" ? { category } : {}),
      },
      orderBy: [{ unitId: "asc" }, { code: "asc" }],
    }),
    user
      ? prisma.speakingAttempt.findMany({
          where: { userId: user.id },
          include: { speakingTopic: { select: { code: true, unitId: true, category: true, questionEn: true } } },
          orderBy: { createdAt: "desc" },
          take: 25,
        })
      : [],
  ]);

  return NextResponse.json({
    topics: topics.map((t) => ({
      id: t.id,
      code: t.code,
      unitId: t.unitId,
      category: t.category,
      questionEn: t.questionEn,
      questionVi: t.questionVi,
      phoneticAid: t.phoneticAid,
      basicAnswerEn: t.basicAnswerEn,
      basicAnswerVi: t.basicAnswerVi,
      basicPhonetic: t.basicPhonetic,
      advancedAnswerEn: t.advancedAnswerEn,
      advancedAnswerVi: t.advancedAnswerVi,
      grammarNotesVi: t.grammarNotesVi,
      keywords: JSON.parse(t.keywordsJson || "[]"),
      followUps: JSON.parse(t.followUpJson || "[]"),
      posterData: t.posterDataJson ? JSON.parse(t.posterDataJson) : null,
      rolePlayScript: t.rolePlayScriptJson ? JSON.parse(t.rolePlayScriptJson) : null,
      difficulty: t.difficulty,
      sourceDoc: t.sourceDoc,
      sourcePage: t.sourcePage,
      sourceType: t.sourceType,
    })),
    attempts,
  });
}

const SubmitSpeakingSchema = z.object({
  speakingTopicId: z.string().min(1),
  transcript: z.string().min(1),
  durationSec: z.number().int().min(0).optional(),
  requestInstructorReview: z.boolean().optional(),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const body = await req.json();
  const parsed = SubmitSpeakingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Vui lòng nói hoặc nhập transcript câu trả lời trước khi chấm." }, { status: 400 });
  }

  const topic = await prisma.speakingTopic.findUnique({ where: { id: parsed.data.speakingTopicId } });
  if (!topic) return NextResponse.json({ error: "Không tìm thấy chủ đề Speaking." }, { status: 404 });

  const keywords: string[] = JSON.parse(topic.keywordsJson || "[]");
  const evalResult = evaluateSpeakingTranscript({
    transcript: parsed.data.transcript,
    questionEn: topic.questionEn,
    keywords,
    basicAnswerEn: topic.basicAnswerEn,
    advancedAnswerEn: topic.advancedAnswerEn,
    category: topic.category,
    requestInstructorReview: parsed.data.requestInstructorReview,
  });

  const saved = await prisma.speakingAttempt.create({
    data: {
      userId: user.id,
      speakingTopicId: topic.id,
      transcript: parsed.data.transcript,
      durationSec: parsed.data.durationSec || 30,
      grammarFeedback: evalResult.grammarFeedback,
      vocabFeedback: evalResult.vocabFeedback,
      relevanceFeedback: evalResult.relevanceFeedback,
      improvedAnswer: evalResult.improvedAnswer,
      rubricScore: evalResult.rubricScore,
      evaluationStatus: evalResult.evaluationStatus,
      acousticDisclaimer: evalResult.acousticDisclaimer,
    },
  });

  await prisma.studySession.create({
    data: {
      userId: user.id,
      module: "SPEAKING",
      unitId: topic.unitId,
      durationSec: parsed.data.durationSec || 60,
      itemsDone: 1,
      endedAt: new Date(),
    },
  });

  return NextResponse.json({
    attempt: saved,
    evaluation: evalResult,
  });
}
