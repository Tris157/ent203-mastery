"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Eye, Lock, ShieldCheck, AlertTriangle, Info } from "lucide-react";
import {
  Card,
  ErrorState,
  LoadingState,
  MasteryStatusBadge,
  PageHeader,
} from "@/components/ui/SharedUI";
import { AnimatedProgressBar, SpotlightCard } from "@/components/ui/MotionPrimitives";

interface UnitRoadmapItem {
  id: number;
  title: string;
  vietnameseTitle: string;
  overview: string;
  grammarSummary: string[];
  unresolvedMistakes: number;
  mastery: {
    status: string;
    theoryCompleted: boolean;
    practiceCompleted: number;
    practiceRequired: number;
    miniTestScore: number | null;
    masteryTestScore: number | null;
    retestPassed: boolean;
    masteryScore: number;
    band: { label: string };
  };
}

const CORE_PHASES = [
  { num: "1", title: "Test đầu vào", desc: "Xác định Unit & kỹ năng yếu" },
  { num: "2", title: "Học & Luyện ≥10 câu", desc: "Từ vựng, Ngữ pháp & 3 kỹ năng" },
  { num: "3", title: "Sửa lỗi & Retest", desc: "Vá lỗ hổng bằng câu tương đương" },
  { num: "4", title: "Mastery ≥90%", desc: "Mở khóa Unit sau & FE Mock" },
];

export default function RoadmapPage() {
  const [units, setUnits] = useState<UnitRoadmapItem[]>([]);
  const [freePreviewMode, setFreePreviewMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/units");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải lộ trình");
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

  if (loading) return <LoadingState message="Đang tải Lộ trình Adaptive Learning Unit 1–10..." />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  const masteredCount = units.filter((u) => u.mastery.status === "MASTERED").length;

  return (
    <div className="space-y-7">
      <PageHeader
        badge="ADAPTIVE PATH • ENT203 → ENT303"
        title="Lộ trình Chinh phục ENT203 (Unit 1–10)"
        subtitle="Hoàn thành vững từng Unit đạt ≥90% Mastery Test và xử lý sạch lỗi sai để sẵn sàng vượt kỳ thi kết thúc học phần (FE) lên Level mới."
        actions={
          <button
            type="button"
            onClick={() => setFreePreviewMode((v) => !v)}
            aria-pressed={freePreviewMode}
            className={`motion-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border ${
              freePreviewMode
                ? "bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/40 dark:border-amber-700 dark:text-amber-300"
                : "bg-white dark:bg-[#131926] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            }`}
          >
            <Eye className="w-4 h-4" />
            {freePreviewMode ? "Đang bật: Xem trước tự do" : "Chế độ Xem trước / Ôn tự do"}
          </button>
        }
      />

      {/* Animated Circuit Pipeline Card */}
      <Card className="p-5 space-y-4">
        <div className="relative h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-teal-500 to-blue-600 rounded-full transition-all duration-700"
            style={{ width: `${Math.max(10, (masteredCount / 10) * 100)}%` }}
          />
          <span
            aria-hidden="true"
            className="circuit-pulse absolute top-0 left-0 h-full w-1/4 bg-gradient-to-r from-transparent via-teal-300 to-transparent"
          />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CORE_PHASES.map((p) => (
            <div key={p.num} className="flex items-start gap-2.5">
              <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-teal-500 to-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {p.num}
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">{p.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <AnimatePresence>
        {freePreviewMode && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex items-start gap-2.5 px-4 py-3 rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/25 text-xs text-amber-900 dark:text-amber-200"
          >
            <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p>
              Chế độ <strong>Xem trước tự do</strong> đang bật: bạn có thể mở đọc tài liệu ở mọi Unit đang khóa, nhưng hệ thống không tự tính là hoàn thành Mastery.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Staggered Spotlight Unit Track */}
      <div className="space-y-3.5">
        {units.map((u, idx) => {
          const lockedInMastery = u.mastery.status === "LOCKED";
          const canEnter = !lockedInMastery || freePreviewMode;

          return (
            <motion.div
              key={u.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.035, 0.25), ease: [0.16, 1, 0.3, 1] }}
            >
              <SpotlightCard
                hoverLift={canEnter}
                spotlightColor={
                  u.mastery.status === "MASTERED"
                    ? "rgba(16, 185, 129, 0.14)"
                    : canEnter
                    ? "rgba(13, 148, 136, 0.14)"
                    : "rgba(148, 163, 184, 0.08)"
                }
                className={`p-5 ${lockedInMastery && !freePreviewMode ? "opacity-80" : ""}`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-2.5 min-w-0 flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span
                        className={`w-9 h-9 rounded-xl text-xs font-extrabold tabular-nums flex items-center justify-center shrink-0 ${
                          u.mastery.status === "MASTERED"
                            ? "bg-emerald-500 text-white"
                            : lockedInMastery
                            ? "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                            : "bg-gradient-to-br from-teal-500 to-blue-600 text-white shadow-xs"
                        }`}
                      >
                        {String(u.id).padStart(2, "0")}
                      </span>
                      <h2 className="text-base font-bold text-slate-900 dark:text-white">
                        Unit {u.id}: {u.title}
                      </h2>
                      <span className="text-xs text-slate-500 dark:text-slate-400">· {u.vietnameseTitle}</span>
                      <MasteryStatusBadge status={u.mastery.status} score={u.mastery.masteryScore} />
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
                      {u.overview}
                    </p>

                    <div className="max-w-md">
                      <AnimatedProgressBar
                        percent={u.mastery.masteryScore}
                        heightClass="h-1.5"
                        barClass={
                          u.mastery.status === "MASTERED"
                            ? "bg-emerald-500"
                            : "bg-gradient-to-r from-teal-500 to-blue-600"
                        }
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${
                            u.mastery.theoryCompleted ? "text-emerald-500" : "text-slate-300 dark:text-slate-600"
                          }`}
                        />
                        Lý thuyết: {u.mastery.theoryCompleted ? "Xong" : "Chưa"}
                      </span>
                      <span>
                        Bài tập:{" "}
                        <strong className="text-slate-700 dark:text-slate-200">
                          {u.mastery.practiceCompleted}/{u.mastery.practiceRequired}
                        </strong>
                      </span>
                      <span>
                        Mini Test:{" "}
                        <strong className="text-slate-700 dark:text-slate-200">
                          {u.mastery.miniTestScore !== null ? `${u.mastery.miniTestScore}%` : "Chưa làm"}
                        </strong>
                      </span>
                      <span>
                        Mastery (≥90%):{" "}
                        <strong
                          className={
                            (u.mastery.masteryTestScore ?? 0) >= 90
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-slate-700 dark:text-slate-200"
                          }
                        >
                          {u.mastery.masteryTestScore !== null ? `${u.mastery.masteryTestScore}%` : "Chưa làm"}
                        </strong>
                      </span>
                      {u.unresolvedMistakes > 0 && (
                        <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400 font-semibold">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          {u.unresolvedMistakes} lỗi tồn
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0">
                    {canEnter ? (
                      <Link
                        href={`/units/${u.id}`}
                        className={`motion-btn group inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold ${
                          lockedInMastery
                            ? "border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0e1422] text-slate-700 dark:text-slate-200 hover:bg-slate-50"
                            : "bg-gradient-to-r from-teal-600 to-blue-600 text-white hover:brightness-110 shadow-[0_6px_16px_-6px_rgba(13,148,136,0.55)]"
                        }`}
                      >
                        {lockedInMastery
                          ? "Xem trước Unit"
                          : u.mastery.status === "MASTERED"
                          ? "Ôn lại Unit"
                          : "Vào học Unit"}
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 text-xs font-semibold">
                        <Lock className="w-3.5 h-3.5" />
                        Đạt ≥90% Unit {u.id - 1}
                      </span>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      {/* Atmospheric Capstone Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0b1221] text-white p-6 sm:p-7 border border-slate-800 shadow-lg">
        <div aria-hidden="true" className="hero-orb-a pointer-events-none absolute -top-20 -right-12 w-72 h-72 rounded-full bg-teal-500/20 blur-3xl" />
        <div aria-hidden="true" className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-500 to-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                Chặng cuối: 5 Bộ Final Mock Test Mô Phỏng FE → Lên Level ENT303
              </h2>
              <p className="text-sm text-slate-300 mt-1 max-w-2xl">
                Mở khóa tự động khi thành thạo ≥90% cả 10 Unit &amp; kỹ năng cốt lõi. 150 câu thi thử mới 100%, không lặp câu luyện tập.
              </p>
            </div>
          </div>
          <Link
            href="/mock-tests"
            className="motion-btn group relative overflow-hidden inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white text-xs font-bold hover:brightness-110 shrink-0 shadow-md"
          >
            <span aria-hidden="true" className="hero-cta-shimmer absolute inset-0 w-1/2 pointer-events-none" />
            <span className="relative z-10">Kiểm tra điều kiện mở khóa</span>
            <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-150 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
