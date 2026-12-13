import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Yêu cầu quyền ADMIN để sao lưu." }, { status: 401 });

  const [
    units,
    sourceDocuments,
    grammarTopics,
    vocabulary,
    readingPassages,
    listeningLessons,
    speakingTopics,
    questions,
    examTemplates,
    masteryProgress,
    mistakes,
    reviewSchedules,
    examAttempts,
    studySessions,
  ] = await Promise.all([
    prisma.unit.findMany({ orderBy: { id: "asc" } }),
    prisma.sourceDocument.findMany({ orderBy: { code: "asc" } }),
    prisma.grammarTopic.findMany({ orderBy: { code: "asc" } }),
    prisma.vocabulary.findMany({ orderBy: { code: "asc" } }),
    prisma.readingPassage.findMany({ orderBy: { code: "asc" } }),
    prisma.listeningLesson.findMany({ orderBy: { code: "asc" } }),
    prisma.speakingTopic.findMany({ orderBy: { code: "asc" } }),
    prisma.question.findMany({ orderBy: { code: "asc" } }),
    prisma.examTemplate.findMany({ orderBy: { code: "asc" } }),
    prisma.masteryProgress.findMany(),
    prisma.mistake.findMany(),
    prisma.reviewSchedule.findMany(),
    prisma.examAttempt.findMany(),
    prisma.studySession.findMany(),
  ]);

  const snapshot = {
    schemaVersion: "1.0.0",
    exportedAt: new Date().toISOString(),
    exportedBy: admin.email,
    counts: {
      units: units.length,
      grammarTopics: grammarTopics.length,
      vocabulary: vocabulary.length,
      readingPassages: readingPassages.length,
      listeningLessons: listeningLessons.length,
      speakingTopics: speakingTopics.length,
      questions: questions.length,
      examTemplates: examTemplates.length,
      masteryProgress: masteryProgress.length,
      mistakes: mistakes.length,
    },
    data: {
      units,
      sourceDocuments,
      examTemplates,
      vocabulary,
      questions,
    },
  };

  return new NextResponse(JSON.stringify(snapshot, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="ent203-backup-${new Date().toISOString().slice(0, 10)}.json"`,
    },
  });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Yêu cầu quyền ADMIN để khôi phục." }, { status: 401 });

  const body = (await req.json()) as {
    schemaVersion?: string;
    data?: {
      units?: Array<{ id: number; title: string; vietnameseTitle: string; overview: string; masteryThreshold: number }>;
      examTemplates?: Array<{ code: string; durationMinutes: number; passingScore: number; requiresMasteryGate: boolean }>;
      vocabulary?: Array<{ code: string; unitId: number; word: string; partOfSpeech: string; ipa: string; viPhonetic: string; viMeaning: string; exampleEn: string; exampleVi: string }>;
    };
  };

  if (!body || body.schemaVersion !== "1.0.0" || !body.data) {
    return NextResponse.json({ error: "Tệp backup không đúng chuẩn schemaVersion 1.0.0." }, { status: 400 });
  }

  let restoredUnits = 0;
  let restoredTemplates = 0;
  let restoredVocab = 0;

  if (Array.isArray(body.data.units)) {
    for (const u of body.data.units) {
      await prisma.unit.updateMany({
        where: { id: u.id },
        data: {
          title: u.title,
          vietnameseTitle: u.vietnameseTitle,
          overview: u.overview,
          masteryThreshold: u.masteryThreshold,
        },
      });
      restoredUnits++;
    }
  }

  if (Array.isArray(body.data.examTemplates)) {
    for (const t of body.data.examTemplates) {
      await prisma.examTemplate.updateMany({
        where: { code: t.code },
        data: {
          durationMinutes: t.durationMinutes,
          passingScore: t.passingScore,
          requiresMasteryGate: t.requiresMasteryGate,
        },
      });
      restoredTemplates++;
    }
  }

  if (Array.isArray(body.data.vocabulary)) {
    for (const v of body.data.vocabulary) {
      await prisma.vocabulary.updateMany({
        where: { code: v.code },
        data: {
          word: v.word,
          ipa: v.ipa,
          viPhonetic: v.viPhonetic,
          viMeaning: v.viMeaning,
          exampleEn: v.exampleEn,
          exampleVi: v.exampleVi,
        },
      });
      restoredVocab++;
    }
  }

  await prisma.contentRevision.create({
    data: {
      entityType: "UNIT",
      entityId: "BACKUP-RESTORE",
      action: "RESTORE",
      summary: `Khôi phục dữ liệu từ backup: ${restoredUnits} Units, ${restoredTemplates} ExamTemplates, ${restoredVocab} Vocabulary.`,
      userId: admin.id,
    },
  });

  return NextResponse.json({
    restored: true,
    restoredUnits,
    restoredTemplates,
    restoredVocab,
  });
}
