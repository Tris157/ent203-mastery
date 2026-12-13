import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  return NextResponse.json({
    settings: {
      name: user.name,
      email: user.email,
      role: user.role,
      targetExamDate: user.targetExamDate ? user.targetExamDate.toISOString().slice(0, 10) : "",
      dailyGoalMins: user.dailyGoalMins,
      themePreference: user.themePreference,
      diagnosticDone: user.diagnosticDone,
    },
  });
}

const UpdateSettingsSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  targetExamDate: z.string().nullable().optional(),
  dailyGoalMins: z.number().int().min(10).max(360).optional(),
  themePreference: z.enum(["light", "dark", "system"]).optional(),
});

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const body = await req.json();
  const parsed = UpdateSettingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu cài đặt không hợp lệ." }, { status: 400 });
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      ...(parsed.data.name ? { name: parsed.data.name } : {}),
      ...(parsed.data.dailyGoalMins !== undefined ? { dailyGoalMins: parsed.data.dailyGoalMins } : {}),
      ...(parsed.data.themePreference ? { themePreference: parsed.data.themePreference } : {}),
      ...(parsed.data.targetExamDate !== undefined
        ? { targetExamDate: parsed.data.targetExamDate ? new Date(parsed.data.targetExamDate) : null }
        : {}),
    },
  });

  return NextResponse.json({
    settings: {
      name: updated.name,
      email: updated.email,
      role: updated.role,
      targetExamDate: updated.targetExamDate ? updated.targetExamDate.toISOString().slice(0, 10) : "",
      dailyGoalMins: updated.dailyGoalMins,
      themePreference: updated.themePreference,
    },
  });
}
