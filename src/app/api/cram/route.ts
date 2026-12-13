import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { buildCramPlan, CRAM_HORIZONS, CramHorizon } from "@/lib/cram-planner";

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const raw = (searchParams.get("horizon") || "1h") as CramHorizon;
  const valid = CRAM_HORIZONS.some((h) => h.id === raw) ? raw : "1h";

  const plan = await buildCramPlan(user.id, valid);
  return NextResponse.json({
    horizons: CRAM_HORIZONS,
    ...plan,
  });
}
