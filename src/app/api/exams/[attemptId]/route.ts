import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import {
  finalizeExamAttempt,
  sanitizeExamQuestionForActiveAttempt,
} from "@/lib/exam-engine";

export async function GET(_req: Request, context: { params: Promise<{ attemptId: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const { attemptId } = await context.params;
  let attempt = await prisma.examAttempt.findFirst({
    where: { id: attemptId, userId: user.id },
    include: { examTemplate: true },
  });

  if (!attempt) {
    return NextResponse.json({ error: "Không tìm thấy bài thi." }, { status: 404 });
  }

  // Auto-submit on server if timer already expired while IN_PROGRESS
  if (attempt.status === "IN_PROGRESS" && new Date() >= new Date(attempt.expiresAt)) {
    attempt = await finalizeExamAttempt({
      attemptId: attempt.id,
      userId: user.id,
      autoSubmitted: true,
    });
  }

  const questionIds: string[] = JSON.parse(attempt.questionIdsJson || "[]");
  const questionsRaw = await prisma.question.findMany({
    where: { id: { in: questionIds } },
    include: {
      readingPassage: { select: { id: true, title: true, paragraphsJson: true } },
      listeningLesson: { select: { id: true, title: true, audioUrl: true, audioNotice: true, transcriptJson: true } },
    },
  });
  const qMap = new Map(questionsRaw.map((q) => [q.id, q]));
  const orderedQuestions = questionIds
    .map((id) => qMap.get(id))
    .filter((q): q is NonNullable<typeof q> => Boolean(q));

  const draftAnswers: Record<string, string> = JSON.parse(attempt.draftAnswersJson || "{}");
  const flaggedIds: string[] = JSON.parse(attempt.flaggedIdsJson || "[]");
  const listeningPlays: Record<string, number> = JSON.parse(attempt.listeningPlaysJson || "{}");

  // STRICT SECURITY: NEVER leak correctAnswer, acceptedAnswers, explanationVi, or evidenceQuote while IN_PROGRESS!
  if (attempt.status === "IN_PROGRESS") {
    const remainingSec = Math.max(0, Math.floor((new Date(attempt.expiresAt).getTime() - Date.now()) / 1000));
    return NextResponse.json({
      attempt: {
        id: attempt.id,
        status: attempt.status,
        startedAt: attempt.startedAt,
        expiresAt: attempt.expiresAt,
        remainingSec,
        tabLeaveCount: attempt.tabLeaveCount,
        draftAnswers,
        flaggedIds,
        listeningPlays,
      },
      template: {
        id: attempt.examTemplate.id,
        code: attempt.examTemplate.code,
        title: attempt.examTemplate.title,
        examType: attempt.examTemplate.examType,
        durationMinutes: attempt.examTemplate.durationMinutes,
        passingScore: attempt.examTemplate.passingScore,
        listeningMaxReplays: attempt.examTemplate.listeningMaxReplays,
        isSimulatedNotice: attempt.examTemplate.isSimulatedNotice,
      },
      questions: orderedQuestions.map(sanitizeExamQuestionForActiveAttempt),
    });
  }

  // COMPLETED ATTEMPT: safe to return full grading review, explanations, and evidence quotes!
  const userAnswers = await prisma.userAnswer.findMany({
    where: { examAttemptId: attempt.id },
  });
  const ansMap = new Map(userAnswers.map((a) => [a.questionId, a]));

  return NextResponse.json({
    attempt: {
      id: attempt.id,
      status: attempt.status,
      startedAt: attempt.startedAt,
      submittedAt: attempt.submittedAt,
      timeSpentSec: attempt.timeSpentSec,
      totalScore: attempt.totalScore,
      correctCount: attempt.correctCount,
      wrongCount: attempt.wrongCount,
      unansweredCount: attempt.unansweredCount,
      tabLeaveCount: attempt.tabLeaveCount,
      skillScores: attempt.skillScoresJson ? JSON.parse(attempt.skillScoresJson) : {},
      reportSummary: attempt.reportSummaryJson ? JSON.parse(attempt.reportSummaryJson) : {},
    },
    template: {
      id: attempt.examTemplate.id,
      code: attempt.examTemplate.code,
      title: attempt.examTemplate.title,
      examType: attempt.examTemplate.examType,
      durationMinutes: attempt.examTemplate.durationMinutes,
      passingScore: attempt.examTemplate.passingScore,
      isSimulatedNotice: attempt.examTemplate.isSimulatedNotice,
    },
    reviewItems: orderedQuestions.map((q) => {
      const ua = ansMap.get(q.id);
      return {
        id: q.id,
        code: q.code,
        unitId: q.unitId,
        skill: q.skill,
        questionType: q.questionType,
        prompt: q.prompt,
        options: q.optionsJson ? JSON.parse(q.optionsJson) : null,
        userAnswer: ua?.submittedText ?? draftAnswers[q.id] ?? "",
        isCorrect: ua?.isCorrect ?? false,
        correctAnswer: q.correctAnswer,
        explanationVi: q.explanationVi,
        formulaRef: q.formulaRef,
        evidenceQuote: q.evidenceQuote,
        sourceDoc: q.sourceDoc,
        sourcePage: q.sourcePage,
      };
    }),
  });
}

const AutoSaveSchema = z.object({
  draftAnswers: z.record(z.string(), z.string()).optional(),
  flaggedIds: z.array(z.string()).optional(),
  listeningPlays: z.record(z.string(), z.number().int().min(0)).optional(),
  incrementTabLeave: z.boolean().optional(),
});

export async function PATCH(req: Request, context: { params: Promise<{ attemptId: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const { attemptId } = await context.params;
  const attempt = await prisma.examAttempt.findFirst({
    where: { id: attemptId, userId: user.id },
  });
  if (!attempt) return NextResponse.json({ error: "Không tìm thấy bài thi." }, { status: 404 });
  if (attempt.status !== "IN_PROGRESS") {
    return NextResponse.json({ error: "Bài thi đã nộp, không thể cập nhật nháp." }, { status: 409 });
  }

  const body = await req.json();
  const parsed = AutoSaveSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu lưu nháp không hợp lệ." }, { status: 400 });
  }

  const existingDrafts = JSON.parse(attempt.draftAnswersJson || "{}") as Record<string, string>;
  const mergedDrafts = parsed.data.draftAnswers
    ? { ...existingDrafts, ...parsed.data.draftAnswers }
    : existingDrafts;

  const existingPlays = JSON.parse(attempt.listeningPlaysJson || "{}") as Record<string, number>;
  const mergedPlays = parsed.data.listeningPlays
    ? { ...existingPlays, ...parsed.data.listeningPlays }
    : existingPlays;

  const updated = await prisma.examAttempt.update({
    where: { id: attempt.id },
    data: {
      draftAnswersJson: JSON.stringify(mergedDrafts),
      ...(parsed.data.flaggedIds ? { flaggedIdsJson: JSON.stringify(parsed.data.flaggedIds) } : {}),
      listeningPlaysJson: JSON.stringify(mergedPlays),
      ...(parsed.data.incrementTabLeave ? { tabLeaveCount: { increment: 1 } } : {}),
    },
  });

  return NextResponse.json({
    savedAt: updated.updatedAt,
    tabLeaveCount: updated.tabLeaveCount,
  });
}

const SubmitExamSchema = z.object({
  answers: z.record(z.string(), z.string()).optional(),
  autoSubmitted: z.boolean().optional(),
});

export async function POST(req: Request, context: { params: Promise<{ attemptId: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const { attemptId } = await context.params;
  const body = await req.json().catch(() => ({}));
  const parsed = SubmitExamSchema.safeParse(body);

  try {
    const finalized = await finalizeExamAttempt({
      attemptId,
      userId: user.id,
      submittedAnswers: parsed.success ? parsed.data.answers : undefined,
      autoSubmitted: parsed.success ? parsed.data.autoSubmitted : false,
    });
    return NextResponse.json({
      attemptId: finalized.id,
      status: finalized.status,
      totalScore: finalized.totalScore,
      correctCount: finalized.correctCount,
      wrongCount: finalized.wrongCount,
      unansweredCount: finalized.unansweredCount,
    });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Lỗi nộp bài thi." }, { status: 400 });
  }
}
