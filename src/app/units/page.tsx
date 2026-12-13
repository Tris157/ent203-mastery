"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Brain, FileText, Headphones, Mic } from "lucide-react";
import { ErrorState, LoadingState, MasteryStatusBadge, PageHeader } from "@/components/ui/SharedUI";
import { AnimatedProgressBar, SpotlightCard } from "@/components/ui/MotionPrimitives";

interface UnitListItem {
  id: number;
  title: string;
  vietnameseTitle: string;
  overview: string;
  grammarSummary: string[];
  counts: {
    grammarTopics: number;
    vocabularyItems: number;
    readingPassages: number;
    listeningLessons: number;
    speakingTopics: number;
    questions: number;
  };
  unresolvedMistakes: number;
  mastery: {
    status: string;
    masteryScore: number;
    practiceCompleted: number;
    practiceRequired: number;
  };
}

const UNIT_ACCENTS = [
  { badge: "from-teal-500 to-emerald-600", spot: "rgba(13, 148, 136, 0.15)" },
  { badge: "from-blue-600 to-indigo-600", spot: "rgba(37, 99, 235, 0.14)" },
  { badge: "from-sky-500 to-blue-600", spot: "rgba(14, 165, 233, 0.14)" },
  { badge: "from-amber-500 to-orange-600", spot: "rgba(245, 158, 11, 0.14)" },
  { badge: "from-rose-500 to-pink-600", spot: "rgba(244, 63, 94, 0.13)" },
];

export default function UnitsIndexPage() {
  const [units, setUnits] = useState<UnitListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/units");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải danh sách Unit");
      setUnits(json.units || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi kết nối");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingState message="Đang tải chương trình Unit 1–10 Top Notch 2..." />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <div className="space-y-7">
      <PageHeader
        badge="TOP NOTCH 2 • 10 UNITS"
        title="Giáo trình Unit 1–10 (ENT203)"
        subtitle="Mỗi Unit gồm đủ 5 kỹ năng cốt lõi (Grammar, Vocabulary, Reading, Listening, Speaking) cùng bài thực hành và Mastery Test ≥90%."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {units.map((u, idx) => {
          const accent = UNIT_ACCENTS[idx % UNIT_ACCENTS.length];
          return (
            <motion.div
              key={u.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.28), ease: [0.16, 1, 0.3, 1] }}
            >
              <Link href={`/units/${u.id}`} className="group block h-full">
                <SpotlightCard spotlightColor={accent.spot} className="p-5 h-full">
                  <div className="h-full flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <span
                            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${accent.badge} text-white text-sm font-extrabold tabular-nums flex items-center justify-center shrink-0 shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:rotate-[-3deg]`}
                          >
                            {String(u.id).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <h2 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
                              {u.title}
                            </h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{u.vietnameseTitle}</p>
                          </div>
                        </div>
                        <MasteryStatusBadge status={u.mastery.status} score={u.mastery.masteryScore} />
                      </div>

                      <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {u.overview}
                      </p>

                      {/* Clean inline skill icon counters */}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400 tabular-nums pt-2 border-t border-slate-100 dark:border-slate-800/80">
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                          {u.counts.grammarTopics} Ngữ pháp
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Brain className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                          {u.counts.vocabularyItems} Từ
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <FileText className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                          {u.counts.readingPassages} Đọc
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Headphones className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                          {u.counts.listeningLessons} Nghe
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Mic className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                          {u.counts.speakingTopics} Nói
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      <AnimatedProgressBar
                        percent={u.mastery.masteryScore}
                        heightClass="h-1.5"
                        barClass={
                          u.mastery.status === "MASTERED"
                            ? "bg-emerald-500"
                            : `bg-gradient-to-r ${accent.badge}`
                        }
                      />
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                          {u.counts.questions} câu hỏi luyện &amp; thi
                          {u.unresolvedMistakes > 0 && (
                            <span className="text-rose-600 dark:text-rose-400 font-semibold">
                              {" "}· {u.unresolvedMistakes} lỗi cần sửa
                            </span>
                          )}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-teal-700 dark:text-teal-400">
                          Vào học
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
