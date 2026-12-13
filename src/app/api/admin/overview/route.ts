import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: "Yêu cầu đăng nhập tài khoản Quản trị viên (ADMIN) để truy cập." },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(req.url);
  const entity = searchParams.get("entity") || "overview";

  const [
    counts,
    sourceDocs,
    revisions,
    pendingQuestions,
    units,
    examTemplates,
  ] = await Promise.all([
    Promise.all([
      prisma.unit.count(),
      prisma.grammarTopic.count(),
      prisma.vocabulary.count(),
      prisma.readingPassage.count(),
      prisma.listeningLesson.count(),
      prisma.speakingTopic.count(),
      prisma.question.count(),
      prisma.question.count({ where: { published: false } }),
      prisma.examTemplate.count(),
      prisma.user.count(),
    ]),
    prisma.sourceDocument.findMany({ orderBy: { code: "asc" } }),
    prisma.contentRevision.findMany({
      include: { user: { select: { name: true, email: true } } },
      orderBy: { createdAt: "desc" },
      take: 30,
    }),
    prisma.question.findMany({
      where: { OR: [{ published: false }, { verificationStatus: { not: "VERIFIED" } }] },
      orderBy: { createdAt: "desc" },
      take: 50,
    }),
    prisma.unit.findMany({ orderBy: { id: "asc" } }),
    prisma.examTemplate.findMany({ orderBy: [{ examType: "asc" }, { code: "asc" }] }),
  ]);

  let items: unknown[] = [];
  if (entity === "questions") {
    items = await prisma.question.findMany({
      orderBy: [{ createdAt: "desc" }, { code: "asc" }],
      take: 100,
    });
  } else if (entity === "vocabulary") {
    items = await prisma.vocabulary.findMany({
      orderBy: [{ unitId: "asc" }, { code: "asc" }],
      take: 120,
    });
  } else if (entity === "grammar") {
    items = await prisma.grammarTopic.findMany({
      orderBy: [{ unitId: "asc" }, { code: "asc" }],
    });
  } else if (entity === "reading") {
    items = await prisma.readingPassage.findMany({
      orderBy: { code: "asc" },
      select: { id: true, code: true, unitId: true, title: true, topic: true, difficulty: true, sourceType: true, verificationStatus: true, published: true },
    });
  } else if (entity === "listening") {
    items = await prisma.listeningLesson.findMany({
      orderBy: { code: "asc" },
      select: { id: true, code: true, unitId: true, title: true, format: true, difficulty: true, audioUrl: true, sourceType: true, verificationStatus: true, published: true },
    });
  } else if (entity === "speaking") {
    items = await prisma.speakingTopic.findMany({
      orderBy: [{ unitId: "asc" }, { code: "asc" }],
      take: 100,
      select: { id: true, code: true, unitId: true, category: true, questionEn: true, difficulty: true, sourceType: true, verificationStatus: true, published: true },
    });
  }

  return NextResponse.json({
    admin: { id: admin.id, name: admin.name, email: admin.email },
    stats: {
      units: counts[0],
      grammarTopics: counts[1],
      vocabulary: counts[2],
      readingPassages: counts[3],
      listeningLessons: counts[4],
      speakingTopics: counts[5],
      questions: counts[6],
      pendingQuestions: counts[7],
      examTemplates: counts[8],
      users: counts[9],
    },
    sourceDocuments: sourceDocs,
    revisions,
    pendingQuestions,
    units,
    examTemplates: examTemplates.map((t) => ({ ...t, weights: JSON.parse(t.weightsJson || "{}") })),
    items,
  });
}
