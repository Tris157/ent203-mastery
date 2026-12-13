import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const CreateQuestionSchema = z.object({
  entityType: z.literal("QUESTION"),
  unitId: z.number().int().min(1).max(10),
  skill: z.enum(["GRAMMAR", "VOCABULARY", "READING", "LISTENING"]),
  pool: z.string().default("PRACTICE"),
  questionType: z.string().default("MCQ"),
  prompt: z.string().min(5),
  options: z.array(z.string()).optional(),
  correctAnswer: z.string().min(1),
  explanationVi: z.string().min(5),
  formulaRef: z.string().optional(),
  errorCategory: z.string().default("STRUCTURE"),
  difficulty: z.number().int().min(1).max(5).default(2),
  sourceDoc: z.string().default("Admin CMS Entry"),
  sourcePage: z.string().default("Admin"),
  sourceType: z.enum(["SOURCE_DOCUMENT", "CORRECTED_FROM_SOURCE", "AI_AUTHORED", "EXTERNAL_REFERENCE"]).default("AI_AUTHORED"),
});

const CreateVocabSchema = z.object({
  entityType: z.literal("VOCABULARY"),
  unitId: z.number().int().min(1).max(10),
  word: z.string().min(1),
  partOfSpeech: z.string().min(1),
  ipa: z.string().min(1),
  viPhonetic: z.string().min(1),
  viMeaning: z.string().min(1),
  exampleEn: z.string().min(3),
  exampleVi: z.string().min(3),
  difficulty: z.number().int().min(1).max(5).default(2),
});

const UpdateEntitySchema = z.object({
  entityType: z.enum(["QUESTION", "VOCABULARY", "UNIT", "EXAM_TEMPLATE", "LISTENING", "SPEAKING", "GRAMMAR", "READING"]),
  id: z.union([z.string(), z.number()]),
  action: z.enum(["UPDATE", "APPROVE_PUBLISH", "UNPUBLISH"]).default("UPDATE"),
  data: z.record(z.string(), z.unknown()).optional(),
});

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền Quản trị viên." }, { status: 401 });

  const body = await req.json();

  if (body.entityType === "QUESTION") {
    const parsed = CreateQuestionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Thiếu dữ liệu câu hỏi (bắt buộc có đáp án và giải thích).", details: parsed.error.flatten() }, { status: 400 });
    }
    const d = parsed.data;
    const code = `ADM-U${d.unitId}-${Date.now().toString().slice(-6)}`;
    // New questions enter DRAFT / pending moderation before publishing!
    const created = await prisma.question.create({
      data: {
        code,
        unitId: d.unitId,
        skill: d.skill,
        pool: d.pool,
        questionType: d.questionType,
        prompt: d.prompt,
        optionsJson: d.options ? JSON.stringify(d.options) : null,
        correctAnswer: d.correctAnswer,
        acceptedAnswersJson: JSON.stringify([d.correctAnswer]),
        explanationVi: d.explanationVi,
        formulaRef: d.formulaRef ?? null,
        errorCategory: d.errorCategory,
        difficulty: d.difficulty,
        sourceDoc: d.sourceDoc,
        sourcePage: d.sourcePage,
        sourceType: d.sourceType,
        verificationStatus: "PENDING_REVIEW",
        published: false,
      },
    });

    await prisma.contentRevision.create({
      data: {
        entityType: "QUESTION",
        entityId: created.id,
        action: "CREATE",
        summary: `Tạo câu hỏi mới ${code} (Chờ kiểm duyệt trước khi xuất bản).`,
        userId: admin.id,
      },
    });
    return NextResponse.json({ created, noticeVi: "Câu hỏi đã tạo ở trạng thái Chờ kiểm duyệt. Bấm 'Duyệt & Xuất bản' để đưa vào bài thi." }, { status: 201 });
  }

  if (body.entityType === "VOCABULARY") {
    const parsed = CreateVocabSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Dữ liệu từ vựng chưa đầy đủ." }, { status: 400 });
    }
    const d = parsed.data;
    const code = `ADM-V-U${d.unitId}-${Date.now().toString().slice(-5)}`;
    const created = await prisma.vocabulary.create({
      data: {
        code,
        unitId: d.unitId,
        word: d.word,
        partOfSpeech: d.partOfSpeech,
        ipa: d.ipa,
        viPhonetic: d.viPhonetic,
        viMeaning: d.viMeaning,
        exampleEn: d.exampleEn,
        exampleVi: d.exampleVi,
        collocationsJson: "[]",
        wordFamilyJson: "[]",
        synonymsJson: "[]",
        antonymsJson: "[]",
        difficulty: d.difficulty,
        sourceDoc: "Admin CMS",
        sourcePage: "Admin",
        sourceType: "AI_AUTHORED",
        verificationStatus: "VERIFIED",
        published: true,
      },
    });
    await prisma.contentRevision.create({
      data: {
        entityType: "VOCABULARY",
        entityId: created.id,
        action: "CREATE",
        summary: `Thêm từ vựng mới '${d.word}' vào Unit ${d.unitId}.`,
        userId: admin.id,
      },
    });
    return NextResponse.json({ created }, { status: 201 });
  }

  return NextResponse.json({ error: "Loại thực thể không được hỗ trợ." }, { status: 400 });
}

export async function PATCH(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền Quản trị viên." }, { status: 401 });

  const body = await req.json();
  const parsed = UpdateEntitySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu cập nhật không hợp lệ." }, { status: 400 });
  }

  const { entityType, id, action, data = {} } = parsed.data;

  if (entityType === "QUESTION") {
    const q = await prisma.question.findUnique({ where: { id: String(id) } });
    if (!q) return NextResponse.json({ error: "Không tìm thấy câu hỏi." }, { status: 404 });

    const nextAnswer = typeof data.correctAnswer === "string" ? data.correctAnswer.trim() : q.correctAnswer;
    const nextExp = typeof data.explanationVi === "string" ? data.explanationVi.trim() : q.explanationVi;

    if (action === "APPROVE_PUBLISH" && (!nextAnswer || !nextExp)) {
      return NextResponse.json(
        { error: "Cấm xuất bản: câu hỏi bắt buộc phải có đáp án chuẩn và giải thích tiếng Việt đầy đủ!" },
        { status: 400 }
      );
    }

    const updated = await prisma.question.update({
      where: { id: q.id },
      data: {
        ...(typeof data.prompt === "string" ? { prompt: data.prompt } : {}),
        ...(typeof data.correctAnswer === "string" ? { correctAnswer: nextAnswer, acceptedAnswersJson: JSON.stringify([nextAnswer]) } : {}),
        ...(typeof data.explanationVi === "string" ? { explanationVi: nextExp } : {}),
        ...(typeof data.difficulty === "number" ? { difficulty: data.difficulty } : {}),
        ...(action === "APPROVE_PUBLISH" ? { published: true, verificationStatus: "VERIFIED" } : {}),
        ...(action === "UNPUBLISH" ? { published: false, verificationStatus: "PENDING_REVIEW" } : {}),
      },
    });

    await prisma.contentRevision.create({
      data: {
        entityType: "QUESTION",
        entityId: q.id,
        action: action === "APPROVE_PUBLISH" ? "APPROVE" : "UPDATE",
        summary: `${action} câu hỏi ${q.code}`,
        userId: admin.id,
      },
    });
    return NextResponse.json({ updated });
  }

  if (entityType === "UNIT") {
    const unitId = Number(id);
    const updated = await prisma.unit.update({
      where: { id: unitId },
      data: {
        ...(typeof data.title === "string" ? { title: data.title } : {}),
        ...(typeof data.vietnameseTitle === "string" ? { vietnameseTitle: data.vietnameseTitle } : {}),
        ...(typeof data.overview === "string" ? { overview: data.overview } : {}),
        ...(typeof data.masteryThreshold === "number" ? { masteryThreshold: Math.max(50, Math.min(100, data.masteryThreshold)) } : {}),
      },
    });
    await prisma.contentRevision.create({
      data: {
        entityType: "UNIT",
        entityId: String(unitId),
        action: "UPDATE",
        summary: `Cập nhật cấu hình Unit ${unitId} (ngưỡng Mastery ${updated.masteryThreshold}%)`,
        userId: admin.id,
      },
    });
    return NextResponse.json({ updated });
  }

  if (entityType === "EXAM_TEMPLATE") {
    const tpl = await prisma.examTemplate.update({
      where: { id: String(id) },
      data: {
        ...(typeof data.durationMinutes === "number" ? { durationMinutes: data.durationMinutes } : {}),
        ...(typeof data.passingScore === "number" ? { passingScore: data.passingScore } : {}),
        ...(typeof data.listeningMaxReplays === "number" ? { listeningMaxReplays: data.listeningMaxReplays } : {}),
        ...(typeof data.requiresMasteryGate === "boolean" ? { requiresMasteryGate: data.requiresMasteryGate } : {}),
        ...(typeof data.difficulty === "number" ? { difficulty: data.difficulty } : {}),
        ...(data.weights && typeof data.weights === "object" ? { weightsJson: JSON.stringify(data.weights) } : {}),
      },
    });
    await prisma.contentRevision.create({
      data: {
        entityType: "EXAM_TEMPLATE",
        entityId: tpl.id,
        action: "UPDATE",
        summary: `Điều chỉnh đề thi ${tpl.code}: ${tpl.durationMinutes}p, chuẩn đạt ${tpl.passingScore}%, cổng Mastery=${tpl.requiresMasteryGate}`,
        userId: admin.id,
      },
    });
    return NextResponse.json({ updated: tpl });
  }

  if (entityType === "LISTENING") {
    const updated = await prisma.listeningLesson.update({
      where: { id: String(id) },
      data: {
        ...(typeof data.audioUrl === "string" ? { audioUrl: data.audioUrl.trim() || null } : {}),
        ...(typeof data.difficulty === "number" ? { difficulty: data.difficulty } : {}),
        ...(action === "APPROVE_PUBLISH" ? { published: true } : action === "UNPUBLISH" ? { published: false } : {}),
      },
    });
    await prisma.contentRevision.create({
      data: {
        entityType: "LISTENING",
        entityId: updated.id,
        action: "UPDATE",
        summary: `Cập nhật bài nghe ${updated.code}`,
        userId: admin.id,
      },
    });
    return NextResponse.json({ updated });
  }

  return NextResponse.json({ error: "Thực thể cập nhật không hỗ trợ." }, { status: 400 });
}

export async function DELETE(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Không có quyền Quản trị viên." }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const entityType = searchParams.get("entityType");
  const id = searchParams.get("id");

  if (!entityType || !id) {
    return NextResponse.json({ error: "Thiếu entityType hoặc id." }, { status: 400 });
  }

  if (entityType === "QUESTION") {
    await prisma.question.delete({ where: { id } });
  } else if (entityType === "VOCABULARY") {
    await prisma.vocabulary.delete({ where: { id } });
  } else {
    return NextResponse.json({ error: "Chỉ cho phép xóa QUESTION hoặc VOCABULARY trực tiếp." }, { status: 400 });
  }

  await prisma.contentRevision.create({
    data: {
      entityType,
      entityId: id,
      action: "DELETE",
      summary: `Xóa bản ghi ${entityType} (${id})`,
      userId: admin.id,
    },
  });

  return NextResponse.json({ deleted: true });
}
