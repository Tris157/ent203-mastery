import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { computeNextSrsState, recalculateUnitMastery } from "@/lib/adaptive";

export async function GET(req: Request) {
  const user = await getCurrentUser();
  const { searchParams } = new URL(req.url);
  const unitParam = searchParams.get("unitId");
  const mode = searchParams.get("mode") || "all";
  const unitId = unitParam && unitParam !== "all" ? Number(unitParam) : undefined;

  const [words, schedules, quizQuestions] = await Promise.all([
    prisma.vocabulary.findMany({
      where: {
        published: true,
        ...(unitId ? { unitId } : {}),
      },
      orderBy: [{ unitId: "asc" }, { code: "asc" }],
    }),
    user
      ? prisma.reviewSchedule.findMany({
          where: { userId: user.id, itemType: "VOCABULARY" },
        })
      : [],
    prisma.question.findMany({
      where: {
        published: true,
        verificationStatus: "VERIFIED",
        skill: "VOCABULARY",
        NOT: { pool: { startsWith: "MOCK_" } },
        ...(unitId ? { unitId } : {}),
      },
      orderBy: [{ unitId: "asc" }, { code: "asc" }],
      take: 60,
    }),
  ]);

  const schedMap = new Map(schedules.map((s) => [s.itemId, s]));
  const now = Date.now();

  const enriched = words.map((w) => {
    const s = schedMap.get(w.id);
    const isDue = s ? new Date(s.nextReviewAt).getTime() <= now : false;
    return {
      id: w.id,
      code: w.code,
      unitId: w.unitId,
      word: w.word,
      partOfSpeech: w.partOfSpeech,
      ipa: w.ipa,
      viPhonetic: w.viPhonetic,
      viMeaning: w.viMeaning,
      exampleEn: w.exampleEn,
      exampleVi: w.exampleVi,
      collocations: JSON.parse(w.collocationsJson || "[]"),
      wordFamily: JSON.parse(w.wordFamilyJson || "[]"),
      synonyms: JSON.parse(w.synonymsJson || "[]"),
      antonyms: JSON.parse(w.antonymsJson || "[]"),
      confusableNote: w.confusableNote,
      difficulty: w.difficulty,
      sourceDoc: w.sourceDoc,
      sourcePage: w.sourcePage,
      sourceType: w.sourceType,
      srs: s
        ? {
            stageIndex: s.stageIndex,
            consecutiveCorrect: s.consecutiveCorrect,
            totalReviews: s.totalReviews,
            totalLapses: s.totalLapses,
            status: s.status,
            nextReviewAt: s.nextReviewAt,
            isDue,
          }
        : {
            stageIndex: 0,
            consecutiveCorrect: 0,
            totalReviews: 0,
            totalLapses: 0,
            status: "NEW",
            nextReviewAt: null,
            isDue: false,
          },
    };
  });

  const filtered =
    mode === "due"
      ? enriched.filter((w) => w.srs.isDue || w.srs.totalLapses > 0)
      : mode === "forgotten"
      ? enriched.filter((w) => w.srs.totalLapses > 0 && w.srs.status !== "MASTERED")
      : mode === "confusable"
      ? enriched.filter((w) => Boolean(w.confusableNote))
      : enriched;

  return NextResponse.json({
    vocabulary: filtered,
    stats: {
      total: enriched.length,
      mastered: enriched.filter((w) => w.srs.status === "MASTERED").length,
      learning: enriched.filter((w) => w.srs.status === "LEARNING" || w.srs.status === "REVIEWING").length,
      dueCount: enriched.filter((w) => w.srs.isDue).length,
      forgottenCount: enriched.filter((w) => w.srs.totalLapses > 0 && w.srs.status !== "MASTERED").length,
    },
    quizQuestions: quizQuestions.map((q) => ({
      id: q.id,
      code: q.code,
      unitId: q.unitId,
      questionType: q.questionType,
      prompt: q.prompt,
      options: q.optionsJson ? JSON.parse(q.optionsJson) : null,
      vocabWordRef: q.vocabWordRef,
      difficulty: q.difficulty,
    })),
  });
}

const SrsReviewSchema = z.object({
  vocabId: z.string().min(1),
  isCorrect: z.boolean(),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const body = await req.json();
  const parsed = SrsReviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu ôn tập SRS không hợp lệ." }, { status: 400 });
  }

  const vocab = await prisma.vocabulary.findUnique({ where: { id: parsed.data.vocabId } });
  if (!vocab) return NextResponse.json({ error: "Không tìm thấy từ vựng." }, { status: 404 });

  const existing = await prisma.reviewSchedule.findUnique({
    where: { userId_itemType_itemId: { userId: user.id, itemType: "VOCABULARY", itemId: vocab.id } },
  });

  const next = computeNextSrsState(
    existing?.stageIndex ?? 0,
    existing?.consecutiveCorrect ?? 0,
    parsed.data.isCorrect
  );

  const saved = await prisma.reviewSchedule.upsert({
    where: { userId_itemType_itemId: { userId: user.id, itemType: "VOCABULARY", itemId: vocab.id } },
    update: {
      stageIndex: next.stageIndex,
      consecutiveCorrect: next.consecutiveCorrect,
      totalReviews: { increment: 1 },
      totalLapses: parsed.data.isCorrect ? undefined : { increment: 1 },
      status: next.status,
      nextReviewAt: next.nextReviewAt,
      lastReviewedAt: new Date(),
    },
    create: {
      userId: user.id,
      itemType: "VOCABULARY",
      itemId: vocab.id,
      unitId: vocab.unitId,
      stageIndex: next.stageIndex,
      consecutiveCorrect: next.consecutiveCorrect,
      totalReviews: 1,
      totalLapses: parsed.data.isCorrect ? 0 : 1,
      status: next.status,
      nextReviewAt: next.nextReviewAt,
      lastReviewedAt: new Date(),
    },
  });

  await recalculateUnitMastery(user.id, vocab.unitId);

  return NextResponse.json({
    schedule: saved,
    intervalLabel: next.intervalLabel,
    masteryNoticeVi:
      next.status === "MASTERED"
        ? "Từ đã đạt chuẩn ghi nhớ bền vững qua nhiều chu kỳ ôn tập!"
        : `Lịch ôn tiếp theo sau ${next.intervalLabel} (cần đúng liên tiếp ≥3 chu kỳ SRS mới đánh dấu Đã thuộc).`,
  });
}
