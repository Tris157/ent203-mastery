import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

function toCsv(rows: Array<Record<string, unknown>>): string {
  if (rows.length === 0) return "";
  const headers = Object.keys(rows[0]);
  const esc = (v: unknown) => {
    const s = v === null || v === undefined ? "" : String(v);
    return `"${s.replace(/"/g, '""')}"`;
  };
  return [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => esc(r[h])).join(",")),
  ].join("\n");
}

function parseSimpleCsv(text: string): Array<Record<string, string>> {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const parseLine = (line: string): string[] => {
    const result: string[] = [];
    let current = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === "," && !inQuotes) {
        result.push(current.trim());
        current = "";
      } else {
        current += ch;
      }
    }
    result.push(current.trim());
    return result;
  };
  const headers = parseLine(lines[0]);
  return lines.slice(1).map((line) => {
    const vals = parseLine(line);
    const obj: Record<string, string> = {};
    headers.forEach((h, i) => {
      obj[h] = vals[i] ?? "";
    });
    return obj;
  });
}

export async function GET(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Yêu cầu quyền ADMIN." }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const entity = searchParams.get("entity") || "vocabulary";
  const format = searchParams.get("format") || "json";

  let data: Array<Record<string, unknown>> = [];
  if (entity === "vocabulary") {
    const rows = await prisma.vocabulary.findMany({ orderBy: [{ unitId: "asc" }, { code: "asc" }] });
    data = rows.map((v) => ({
      code: v.code,
      unitId: v.unitId,
      word: v.word,
      partOfSpeech: v.partOfSpeech,
      ipa: v.ipa,
      viPhonetic: v.viPhonetic,
      viMeaning: v.viMeaning,
      exampleEn: v.exampleEn,
      exampleVi: v.exampleVi,
      difficulty: v.difficulty,
      sourceType: v.sourceType,
    }));
  } else if (entity === "questions") {
    const rows = await prisma.question.findMany({ orderBy: [{ unitId: "asc" }, { code: "asc" }] });
    data = rows.map((q) => ({
      code: q.code,
      unitId: q.unitId,
      skill: q.skill,
      pool: q.pool,
      questionType: q.questionType,
      prompt: q.prompt,
      optionsJson: q.optionsJson,
      correctAnswer: q.correctAnswer,
      explanationVi: q.explanationVi,
      formulaRef: q.formulaRef,
      errorCategory: q.errorCategory,
      difficulty: q.difficulty,
      published: q.published,
    }));
  } else {
    return NextResponse.json({ error: "Chỉ hỗ trợ export 'vocabulary' hoặc 'questions'." }, { status: 400 });
  }

  if (format === "csv") {
    return new NextResponse(toCsv(data), {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="ent203-${entity}.csv"`,
      },
    });
  }

  return new NextResponse(JSON.stringify({ entity, exportedAt: new Date().toISOString(), count: data.length, items: data }, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="ent203-${entity}.json"`,
    },
  });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Yêu cầu quyền ADMIN." }, { status: 401 });

  const body = (await req.json()) as {
    entity: "vocabulary" | "questions";
    format: "json" | "csv";
    payload: string;
  };

  if (!body.payload?.trim()) {
    return NextResponse.json({ error: "Nội dung import trống." }, { status: 400 });
  }

  let records: Array<Record<string, unknown>> = [];
  try {
    if (body.format === "csv") {
      records = parseSimpleCsv(body.payload);
    } else {
      const parsed = JSON.parse(body.payload);
      records = Array.isArray(parsed) ? parsed : Array.isArray(parsed.items) ? parsed.items : [];
    }
  } catch {
    return NextResponse.json({ error: "Lỗi phân tích cú pháp JSON/CSV." }, { status: 400 });
  }

  if (records.length === 0) {
    return NextResponse.json({ error: "Không có bản ghi hợp lệ để import." }, { status: 400 });
  }

  let imported = 0;
  let skipped = 0;

  if (body.entity === "vocabulary") {
    for (const r of records) {
      const word = String(r.word || "").trim();
      const unitId = Number(r.unitId || 1);
      const viMeaning = String(r.viMeaning || "").trim();
      if (!word || !viMeaning || unitId < 1 || unitId > 10) {
        skipped++;
        continue;
      }
      const code = String(r.code || `IMP-V-U${unitId}-${Date.now()}-${imported}`);
      await prisma.vocabulary.upsert({
        where: { code },
        update: {
          word,
          partOfSpeech: String(r.partOfSpeech || "n"),
          ipa: String(r.ipa || "/.../"),
          viPhonetic: String(r.viPhonetic || ""),
          viMeaning,
          exampleEn: String(r.exampleEn || ""),
          exampleVi: String(r.exampleVi || ""),
          difficulty: Number(r.difficulty || 2),
        },
        create: {
          code,
          unitId,
          word,
          partOfSpeech: String(r.partOfSpeech || "n"),
          ipa: String(r.ipa || "/.../"),
          viPhonetic: String(r.viPhonetic || ""),
          viMeaning,
          exampleEn: String(r.exampleEn || ""),
          exampleVi: String(r.exampleVi || ""),
          collocationsJson: "[]",
          wordFamilyJson: "[]",
          synonymsJson: "[]",
          antonymsJson: "[]",
          difficulty: Number(r.difficulty || 2),
          sourceDoc: "Admin Import",
          sourcePage: "Import",
          sourceType: "AI_AUTHORED",
        },
      });
      imported++;
    }
  } else if (body.entity === "questions") {
    for (const r of records) {
      const prompt = String(r.prompt || "").trim();
      const correctAnswer = String(r.correctAnswer || "").trim();
      const explanationVi = String(r.explanationVi || "").trim();
      const unitId = Number(r.unitId || 1);
      if (!prompt || !correctAnswer || !explanationVi || unitId < 1 || unitId > 10) {
        skipped++;
        continue;
      }
      const code = String(r.code || `IMP-Q-U${unitId}-${Date.now()}-${imported}`);
      // Imported questions enter PENDING_REVIEW / published=false until Admin approves!
      await prisma.question.upsert({
        where: { code },
        update: {
          prompt,
          correctAnswer,
          explanationVi,
        },
        create: {
          code,
          unitId,
          skill: String(r.skill || "GRAMMAR"),
          pool: String(r.pool || "PRACTICE"),
          questionType: String(r.questionType || "MCQ"),
          prompt,
          optionsJson: typeof r.optionsJson === "string" ? r.optionsJson : Array.isArray(r.options) ? JSON.stringify(r.options) : null,
          correctAnswer,
          acceptedAnswersJson: JSON.stringify([correctAnswer]),
          explanationVi,
          formulaRef: r.formulaRef ? String(r.formulaRef) : null,
          errorCategory: String(r.errorCategory || "STRUCTURE"),
          difficulty: Number(r.difficulty || 2),
          sourceDoc: "Admin Import",
          sourcePage: "Import",
          sourceType: "AI_AUTHORED",
          verificationStatus: "PENDING_REVIEW",
          published: false,
        },
      });
      imported++;
    }
  }

  await prisma.contentRevision.create({
    data: {
      entityType: body.entity === "vocabulary" ? "VOCABULARY" : "QUESTION",
      entityId: `IMPORT-${Date.now()}`,
      action: "IMPORT",
      summary: `Import ${imported} bản ghi ${body.entity} (${body.format.toUpperCase()}), bỏ qua ${skipped}.`,
      userId: admin.id,
    },
  });

  return NextResponse.json({ imported, skipped });
}
