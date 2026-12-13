import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { generateAiTeacherReply, hasActiveExamLock } from "@/lib/ai-teacher";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const [messages, examLocked] = await Promise.all([
    prisma.aiChatMessage.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "asc" },
      take: 50,
    }),
    hasActiveExamLock(user.id),
  ]);

  const externalConfigured = Boolean(
    (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.startsWith("sk-")) ||
      (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.length > 12)
  );

  return NextResponse.json({
    examLocked,
    externalConfigured,
    messages,
  });
}

const ChatSchema = z.object({
  message: z.string().min(1).max(2000),
  mode: z.enum(["TUTOR", "EXPLAIN", "PLAN", "RETEACH", "DIAGNOSTIC_COACH"]).optional(),
  unitId: z.number().int().min(1).max(10).nullable().optional(),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const body = await req.json();
  const parsed = ChatSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Tin nhắn không hợp lệ." }, { status: 400 });
  }

  const mode = parsed.data.mode || "TUTOR";
  const reply = await generateAiTeacherReply({
    userId: user.id,
    message: parsed.data.message,
    mode,
    unitId: parsed.data.unitId ?? null,
  });

  if (reply.examLocked) {
    return NextResponse.json({ examLocked: true, reply }, { status: 423 });
  }

  const [userMsg, aiMsg] = await Promise.all([
    prisma.aiChatMessage.create({
      data: {
        userId: user.id,
        role: "USER",
        mode,
        unitId: parsed.data.unitId ?? null,
        content: parsed.data.message,
        provider: "user",
      },
    }),
    prisma.aiChatMessage.create({
      data: {
        userId: user.id,
        role: "ASSISTANT",
        mode,
        unitId: parsed.data.unitId ?? null,
        content: reply.content,
        provider: reply.provider,
      },
    }),
  ]);

  return NextResponse.json({ userMessage: userMsg, assistantMessage: aiMsg });
}

export async function DELETE() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  await prisma.aiChatMessage.deleteMany({ where: { userId: user.id } });
  return NextResponse.json({ cleared: true });
}
