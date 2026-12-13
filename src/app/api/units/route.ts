import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getMasteryBand } from "@/lib/adaptive";

export async function GET() {
  const user = await getCurrentUser();
  const units = await prisma.unit.findMany({
    orderBy: { id: "asc" },
    include: {
      _count: {
        select: {
          grammarTopics: true,
          vocabularyItems: true,
          readingPassages: true,
          listeningLessons: true,
          speakingTopics: true,
          questions: true,
        },
      },
    },
  });

  const masteryRows = user
    ? await prisma.masteryProgress.findMany({
        where: { userId: user.id, skill: "OVERALL" },
      })
    : [];
  const masteryMap = new Map(masteryRows.map((m) => [m.unitId, m]));

  const mistakeCounts = user
    ? await prisma.mistake.groupBy({
        by: ["unitId"],
        where: { userId: user.id, resolved: false },
        _count: { id: true },
      })
    : [];
  const mistakeMap = new Map(mistakeCounts.map((m) => [m.unitId, m._count.id]));

  return NextResponse.json({
    units: units.map((u) => {
      const m = masteryMap.get(u.id);
      const score = m?.masteryScore ?? 0;
      return {
        id: u.id,
        slug: u.slug,
        title: u.title,
        vietnameseTitle: u.vietnameseTitle,
        overview: u.overview,
        objectives: JSON.parse(u.objectivesJson || "[]"),
        grammarSummary: JSON.parse(u.grammarSummaryJson || "[]"),
        vocabThemes: JSON.parse(u.vocabThemesJson || "[]"),
        masteryThreshold: u.masteryThreshold,
        counts: u._count,
        unresolvedMistakes: mistakeMap.get(u.id) ?? 0,
        mastery: {
          status: m?.status ?? (u.id === 1 ? "IN_PROGRESS" : "LOCKED"),
          theoryCompleted: m?.theoryCompleted ?? false,
          practiceCompleted: m?.practiceCompleted ?? 0,
          practiceRequired: m?.practiceRequired ?? 10,
          miniTestScore: m?.miniTestScore ?? null,
          masteryTestScore: m?.masteryTestScore ?? null,
          retestPassed: m?.retestPassed ?? false,
          masteryScore: score,
          band: getMasteryBand(score),
        },
      };
    }),
  });
}
