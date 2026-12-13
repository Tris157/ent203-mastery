import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { startOrResumeExamAttempt } from "@/lib/exam-engine";

const StartExamSchema = z.object({
  examTemplateId: z.string().min(1),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const body = await req.json();
  const parsed = StartExamSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Thiếu mã đề thi (examTemplateId)." }, { status: 400 });
  }

  try {
    const attempt = await startOrResumeExamAttempt(user.id, parsed.data.examTemplateId);
    return NextResponse.json({
      attemptId: attempt.id,
      status: attempt.status,
      expiresAt: attempt.expiresAt,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Không thể khởi tạo bài thi.";
    const status = message.startsWith("FINAL_MOCK_LOCKED") ? 403 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
