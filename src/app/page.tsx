"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  FileText,
  Flame,
  Headphones,
  Lock,
  Mic,
  Play,
  Sparkles,
  Trophy,
  Unlock,
} from "lucide-react";
import {
  Card,
  EmptyState,
  ErrorState,
  LoadingState,
  MasteryStatusBadge,
} from "@/components/ui/SharedUI";
import {
  AnimatedCounter,
  AnimatedProgressBar,
  RadialMasteryRing,
  SpotlightCard,
  SPRING_SNAPPY,
} from "@/components/ui/MotionPrimitives";

interface DashboardData {
  user: {
    name: string;
    email: string;
    targetExamDate: string | null;
    dailyGoalMins: number;
    diagnosticDone: boolean;
  };
  activeExam: { id: string; title: string; expiresAt: string } | null;
  summary: {
    overallProgramProgress: number;
    unitsMastered: number;
    avgMasteryScore: number;
    avgMasteryBand: { label: string; color: string };
    masteredVocab: number;
    totalVocab: number;
    dueVocab: number;
    masteredGrammarCount: number;
    totalGrammarTopics: number;
    unresolvedMistakes: number;
    resolvedMistakes: number;
    totalAnswers: number;
    distinctQuestionsAnswered: number;
    totalStudyMinutes: number;
    completedExamsCount: number;
  };
  skillMastery: {
    GRAMMAR: number;
    VOCABULARY: number;
    READING: number;
    LISTENING: number;
    SPEAKING: number;
    speakingStatus: string;
  };
  examReadiness: {
    score: number;
    band: { label: string };
    disclaimerVi: string;
  };
  mockUnlock: {
    unlocked: boolean;
    unitsMastered: number;
    unresolvedMistakes: number;
    requirements: Array<{ key: string; labelVi: string; met: boolean; current: string; target: string }>;
  };
  unitProgress: Array<{
    unitId: number;
    title: string;
    vietnameseTitle: string;
    status: string;
    masteryScore: number;
    practiceCompleted: number;
    practiceRequired: number;
    band: { label: string };
  }>;
  progressChart: Array<{ index: number; date: string; title: string; score: number }>;
  recentExams: Array<{
    id: string;
    title: string;
    examType: string;
    totalScore: number | null;
    correctCount: number | null;
    wrongCount: number | null;
    submittedAt: string | null;
  }>;
}

type InsightTab = "SKILLS" | "MOCK_GATE" | "HISTORY";

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [startingDiag, setStartingDiag] = useState(false);
  const [insightTab, setInsightTab] = useState<InsightTab>("SKILLS");
  const [showGuide, setShowGuide] = useState(true);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/dashboard");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải Dashboard");
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi kết nối");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const startDiagnostic = async () => {
    setStartingDiag(true);
    try {
      const examsRes = await fetch("/api/exams");
      const examsJson = await examsRes.json();
      const diagTpl = examsJson.templates?.find((t: { examType: string }) => t.examType === "DIAGNOSTIC");
      if (!diagTpl) throw new Error("Không tìm thấy đề Diagnostic Test");
      const startRes = await fetch("/api/exams/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ examTemplateId: diagTpl.id }),
      });
      const startJson = await startRes.json();
      if (!startRes.ok) throw new Error(startJson.error || "Không thể khởi tạo bài kiểm tra");
      router.push(`/mock-tests/${startJson.attemptId}`);
    } catch (e) {
      alert(e instanceof Error ? e.message : "Lỗi khởi chạy Diagnostic Test");
      setStartingDiag(false);
    }
  };

  if (loading) return <LoadingState message="Đang tổng hợp dữ liệu tiến độ thực tế ENT203..." />;
  if (error || !data) return <ErrorState message={error || "Không có dữ liệu"} onRetry={load} />;

  const daysToExam = data.user.targetExamDate
    ? Math.max(0, Math.ceil((new Date(data.user.targetExamDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
    : null;

  const activeUnit =
    data.unitProgress.find((u) => u.status === "IN_PROGRESS" || u.status === "NEEDS_RETEST") ||
    data.unitProgress.find((u) => u.status !== "MASTERED") ||
    data.unitProgress[0];

  const skillCards = [
    {
      key: "Grammar",
      labelVi: "Ngữ pháp",
      meta: "21 chủ điểm · 320 câu",
      score: data.skillMastery.GRAMMAR,
      href: "/grammar",
      icon: BookOpen,
      iconBg: "from-blue-600 to-indigo-600",
      barClass: "bg-gradient-to-r from-blue-500 to-indigo-600",
      spotlight: "rgba(37, 99, 235, 0.14)",
    },
    {
      key: "Vocabulary",
      labelVi: "Từ vựng SRS",
      meta: `${data.summary.masteredVocab}/${data.summary.totalVocab} từ thuộc`,
      score: data.skillMastery.VOCABULARY,
      href: "/vocabulary",
      icon: Brain,
      iconBg: "from-teal-500 to-emerald-600",
      barClass: "bg-gradient-to-r from-teal-500 to-emerald-500",
      spotlight: "rgba(13, 148, 136, 0.15)",
    },
    {
      key: "Reading",
      labelVi: "Đọc hiểu",
      meta: "30 bài đọc · 3 chế độ",
      score: data.skillMastery.READING,
      href: "/reading",
      icon: FileText,
      iconBg: "from-sky-500 to-cyan-600",
      barClass: "bg-gradient-to-r from-sky-500 to-cyan-500",
      spotlight: "rgba(14, 165, 233, 0.14)",
    },
    {
      key: "Listening",
      labelVi: "Nghe hiểu",
      meta: "30 bài nghe · 150 câu",
      score: data.skillMastery.LISTENING,
      href: "/listening",
      icon: Headphones,
      iconBg: "from-amber-500 to-orange-600",
      barClass: "bg-gradient-to-r from-amber-500 to-orange-500",
      spotlight: "rgba(245, 158, 11, 0.15)",
    },
    {
      key: "Speaking",
      labelVi: "Nói & Poster",
      meta: "100 Q&A · 20 Poster",
      score: data.skillMastery.SPEAKING,
      href: "/speaking",
      icon: Mic,
      iconBg: "from-rose-500 to-pink-600",
      barClass: "bg-gradient-to-r from-rose-500 to-pink-500",
      spotlight: "rgba(244, 63, 94, 0.14)",
    },
  ];

  const skillChartData = skillCards.map((s) => ({ skill: s.key, score: s.score }));

  const feStages = [
    {
      step: "1",
      title: "Khám bệnh đầu vào",
      duration: "15 phút",
      detail: "Làm Diagnostic Test khoanh vùng đúng Unit yếu & lỗ hổng ngữ pháp ngay từ ngày đầu.",
      done: data.user.diagnosticDone,
      statusText: data.user.diagnosticDone ? "Hoàn tất" : "Sẵn sàng làm ngay",
      href: "/roadmap",
      actionLabel: "Xem lộ trình",
    },
    {
      step: "2",
      title: "Cày chắc 10 Unit ≥90%",
      duration: "60p / ngày",
      detail: "Từ vựng SRS → Ngữ pháp & Bẫy tiếng Việt → Reading/Listening/Speaking → Mastery Test.",
      done: data.summary.unitsMastered >= 10,
      statusText: `${data.summary.unitsMastered}/10 Unit đạt`,
      href: `/units/${activeUnit.unitId}`,
      actionLabel: `Vào Unit ${activeUnit.unitId}`,
    },
    {
      step: "3",
      title: "Quét sạch Sổ lỗi sai",
      duration: "15p / tối",
      detail: "Vào Fix My Weaknesses (trả lời đúng ≥2 câu tương đương mới xóa lỗi) để không rớt điểm oan.",
      done: data.summary.totalAnswers > 0 && data.summary.unresolvedMistakes === 0,
      statusText:
        data.summary.unresolvedMistakes > 0
          ? `Còn ${data.summary.unresolvedMistakes} lỗi tồn`
          : data.summary.totalAnswers > 0
          ? "0 lỗi tồn"
          : "Tự lưu khi luyện",
      href: "/mistakes",
      actionLabel: "Mở Sổ lỗi sai",
    },
    {
      step: "4",
      title: "Chốt 5 đề FE → Lên ENT303",
      duration: "Tuần cuối",
      detail: "Thi bấm giờ 5 bộ Final Mock Test (150 câu mới) + Cram Mode công thức 24h trước giờ G.",
      done: data.mockUnlock.unlocked && data.summary.completedExamsCount >= 3,
      statusText: data.mockUnlock.unlocked ? "Đã mở khóa Mock" : "Chờ đạt Mastery",
      href: "/mock-tests",
      actionLabel: "Phòng thi FE Mock",
    },
  ];

  const completedFeStages = feStages.filter((s) => s.done).length;

  type NextAction = {
    kicker: string;
    title: string;
    reason: string;
    primaryLabel: string;
    onClick?: () => void;
    href?: string;
    secondaryLabel: string;
    secondaryHref: string;
  };

  let nextAction: NextAction;
  if (data.activeExam) {
    nextAction = {
      kicker: "Bài thi đang đếm ngược",
      title: `Tiếp tục hoàn thành: ${data.activeExam.title}`,
      reason: "Bài làm đã được tự động lưu trên máy chủ. Hãy quay lại nộp bài trước khi hết giờ.",
      primaryLabel: "Quay lại phòng thi ngay",
      href: `/mock-tests/${data.activeExam.id}`,
      secondaryLabel: "Xem tất cả đề thi",
      secondaryHref: "/mock-tests",
    };
  } else if (!data.user.diagnosticDone) {
    nextAction = {
      kicker: "Chặng 1 • Khởi động lộ trình lên ENT303",
      title: `Chào ${data.user.name}, làm bài Test đầu vào 15 phút để mở bản đồ điểm yếu!`,
      reason:
        "Đừng cày dàn trải cả 10 Unit — hệ thống sẽ đo chính xác kỹ năng đang yếu để dồn lực kéo điểm FE cao nhất trong thời gian ngắn nhất.",
      primaryLabel: startingDiag ? "Đang tạo đề Diagnostic..." : "Bắt đầu Diagnostic Test",
      onClick: startDiagnostic,
      secondaryLabel: "Vào học luôn Unit 1",
      secondaryHref: "/units/1",
    };
  } else if (data.summary.unresolvedMistakes > 0) {
    nextAction = {
      kicker: "Ưu tiên tăng điểm nhanh nhất",
      title: `Quét sạch ${data.summary.unresolvedMistakes} lỗ hổng trong Sổ tay lỗi sai`,
      reason:
        "Vá lỗi sai lặp lại là bí kíp nhảy từ 6–7 lên 9–10 điểm FE. Trả lời đúng ≥2 câu tương đương mới để đóng dứt điểm từng lỗi.",
      primaryLabel: "Mở Fix My Weaknesses",
      href: "/mistakes",
      secondaryLabel: `Học tiếp Unit ${activeUnit.unitId}`,
      secondaryHref: `/units/${activeUnit.unitId}`,
    };
  } else if (data.summary.dueVocab > 0) {
    nextAction = {
      kicker: "Điểm rơi trí nhớ Spaced Repetition",
      title: `Ôn nhanh ${data.summary.dueVocab} từ vựng đến hạn hôm nay`,
      reason:
        "Ôn đúng nhịp giúp khóa chặt từ vựng cho cả Reading, Listening và Speaking khi bước vào phòng thi FE.",
      primaryLabel: "Lật Flashcards 3D ngay",
      href: "/vocabulary",
      secondaryLabel: `Vào Unit ${activeUnit.unitId}`,
      secondaryHref: `/units/${activeUnit.unitId}`,
    };
  } else if (data.mockUnlock.unlocked) {
    nextAction = {
      kicker: "Chặng cuối • Sẵn sàng bứt phá FE",
      title: "Đã mở khóa đủ 5 bộ Final Mock Test mô phỏng ENT203!",
      reason:
        "Thi bấm giờ nghiêm túc với 150 câu mới hoàn toàn để rèn tâm lý phòng thi và tự tin lên thẳng Level ENT303.",
      primaryLabel: "Vào phòng thi FE Mock",
      href: "/mock-tests",
      secondaryLabel: "Cram Mode công thức",
      secondaryHref: "/cram",
    };
  } else {
    nextAction = {
      kicker: `Chặng 2 • Đang chinh phục Unit ${activeUnit.unitId}/10`,
      title: `Học tiếp Unit ${activeUnit.unitId}: ${activeUnit.title}`,
      reason: `Hoàn tất lý thuyết, làm đủ ${activeUnit.practiceCompleted}/${activeUnit.practiceRequired} câu thực hành và đạt ≥90% Mastery Test (hiện tại ${activeUnit.masteryScore}%).`,
      primaryLabel: `Vào học Unit ${activeUnit.unitId}`,
      href: `/units/${activeUnit.unitId}`,
      secondaryLabel: "Mở Lộ trình 10 Unit",
      secondaryHref: "/roadmap",
    };
  }

  return (
    <div className="space-y-7">
      {/* =================================================================
          1. ATMOSPHERIC STUDY COCKPIT HERO (Dynamic Visual Focal Point)
         ================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-[#0b1221] text-white border border-slate-800/90 shadow-[0_24px_60px_-24px_rgba(11,18,33,0.75)]"
      >
        {/* Slowly breathing ambient aurora lights + architectural dot grid */}
        <div
          aria-hidden="true"
          className="hero-orb-a pointer-events-none absolute -top-24 -left-16 w-80 h-80 rounded-full bg-teal-500/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="hero-orb-b pointer-events-none absolute -bottom-28 right-8 w-96 h-96 rounded-full bg-blue-600/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 right-1/3 w-48 h-48 rounded-full bg-amber-500/10 blur-3xl"
        />
        <div aria-hidden="true" className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 p-6 sm:p-8 lg:p-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Hero Left: Mission & Shimmering CTA */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-teal-500/15 text-teal-300 border border-teal-400/25">
                <span className="relative inline-flex w-2 h-2" aria-hidden="true">
                  <span className="motion-ping-ring absolute inset-0 rounded-full bg-teal-400" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-teal-400" />
                </span>
                {nextAction.kicker}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-white/10 text-slate-200 border border-white/10">
                <Clock className="w-3.5 h-3.5 text-amber-300" />
                Mục tiêu {data.user.dailyGoalMins}p/ngày
                {daysToExam !== null ? ` · Còn ${daysToExam} ngày thi` : ""}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-white">
              {nextAction.title}
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
              {nextAction.reason}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              {nextAction.onClick ? (
                <motion.button
                  type="button"
                  onClick={nextAction.onClick}
                  disabled={startingDiag}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING_SNAPPY}
                  className="relative overflow-hidden inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-teal-500 via-teal-500 to-blue-600 text-white text-sm font-bold shadow-[0_10px_28px_-8px_rgba(20,184,166,0.75)] hover:brightness-110 disabled:opacity-50"
                >
                  <span aria-hidden="true" className="hero-cta-shimmer absolute inset-0 w-1/2 pointer-events-none" />
                  <Play className="w-4 h-4 relative z-10 fill-current" />
                  <span className="relative z-10">{nextAction.primaryLabel}</span>
                </motion.button>
              ) : (
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} transition={SPRING_SNAPPY}>
                  <Link
                    href={nextAction.href || "/units/1"}
                    className="relative overflow-hidden inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-teal-500 via-teal-500 to-blue-600 text-white text-sm font-bold shadow-[0_10px_28px_-8px_rgba(20,184,166,0.75)] hover:brightness-110"
                  >
                    <span aria-hidden="true" className="hero-cta-shimmer absolute inset-0 w-1/2 pointer-events-none" />
                    <Play className="w-4 h-4 relative z-10 fill-current" />
                    <span className="relative z-10">{nextAction.primaryLabel}</span>
                  </Link>
                </motion.div>
              )}

              <Link
                href={nextAction.secondaryHref}
                className="motion-btn group inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-slate-100 border border-white/15 text-sm font-semibold"
              >
                {nextAction.secondaryLabel}
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/guide"
                className="motion-btn inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl text-teal-300 hover:text-white hover:bg-white/10 text-xs font-bold"
              >
                Xem hướng dẫn từng bước →
              </Link>
            </div>
          </div>

          {/* Hero Right: Glowing Radial Mastery Ring + 3 Live Glass Metric Pills */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-row items-center justify-between lg:justify-end gap-5 pt-2 lg:pt-0 border-t lg:border-t-0 border-white/10">
            <div className="flex flex-col items-center">
              <RadialMasteryRing score={data.examReadiness.score} label={data.examReadiness.band.label} />
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-1 gap-2.5 w-full sm:w-44">
              <div className="rounded-xl bg-white/[0.07] border border-white/10 px-3.5 py-2.5 backdrop-blur-sm">
                <p className="text-[11px] text-slate-300">Units ≥90%</p>
                <p className="text-lg font-extrabold text-white tabular-nums">
                  <AnimatedCounter value={data.summary.unitsMastered} />
                  <span className="text-xs font-normal text-slate-400"> / 10</span>
                </p>
              </div>
              <div className="rounded-xl bg-white/[0.07] border border-white/10 px-3.5 py-2.5 backdrop-blur-sm">
                <p className="text-[11px] text-slate-300">Từ vựng thuộc</p>
                <p className="text-lg font-extrabold text-teal-300 tabular-nums">
                  <AnimatedCounter value={data.summary.masteredVocab} />
                  <span className="text-xs font-normal text-slate-400">/{data.summary.totalVocab}</span>
                </p>
              </div>
              <Link
                href="/mistakes"
                className="rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 px-3.5 py-2.5 backdrop-blur-sm transition-colors block"
              >
                <p className="text-[11px] text-slate-300 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3 text-amber-400" />
                  Lỗi cần vá
                </p>
                <p
                  className={`text-lg font-extrabold tabular-nums ${
                    data.summary.unresolvedMistakes > 0 ? "text-amber-300" : "text-emerald-300"
                  }`}
                >
                  <AnimatedCounter value={data.summary.unresolvedMistakes} />
                  <span className="text-xs font-normal text-slate-400"> lỗi</span>
                </p>
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* =================================================================
          2. 5-SKILL INTERACTIVE BENTO STUDIO DOCK (Spotlight + Spring Lift)
         ================================================================= */}
      <section aria-label="5 phòng luyện kỹ năng ENT203" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              5 Phòng Luyện Kỹ Năng — Bấm Là Vào Cày
            </h2>
          </div>
          <Link
            href="/practice"
            className="group inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
          >
            Luyện tập tổng hợp
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {skillCards.map((skill, idx) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: idx * 0.045, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={skill.href} className="block h-full group">
                  <SpotlightCard spotlightColor={skill.spotlight} className="h-full p-4">
                    <div className="flex flex-col justify-between h-full gap-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${skill.iconBg} text-white flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:rotate-[-4deg]`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-extrabold tabular-nums text-slate-800 dark:text-slate-100">
                          {skill.score}%
                        </span>
                      </div>

                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
                          {skill.labelVi}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {skill.meta}
                        </p>
                      </div>

                      <AnimatedProgressBar percent={skill.score} barClass={skill.barClass} heightClass="h-1.5" />
                    </div>
                  </SpotlightCard>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          3. ANIMATED CIRCUIT ROADMAP: PASS FE ENT203 -> LEVEL UP ENT303
         ================================================================= */}
      <Card className="overflow-hidden">
        <button
          type="button"
          onClick={() => setShowGuide((v) => !v)}
          aria-expanded={showGuide}
          className="w-full px-6 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Trophy className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  Chiến lược vượt kỳ thi FE ENT203 → Lên Level ENT303
                </span>
                <span className="inline-flex items-center text-[11px] font-bold tabular-nums px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200/80 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30">
                  {completedFeStages}/4 chặng
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                Quy trình thực chiến 4 bước không học vẹt để chắc chắn qua môn &amp; đạt điểm cao
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
            {showGuide ? "Thu gọn" : "Mở lộ trình"}
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showGuide ? "rotate-180" : ""}`} />
          </span>
        </button>

        <div className="motion-accordion" data-open={showGuide ? "true" : "false"}>
          <div className="motion-accordion-inner">
            <div className="px-6 pb-6 pt-3 border-t border-slate-200/80 dark:border-slate-800">
              {/* Living animated signal track connecting the 4 milestones */}
              <div className="relative hidden lg:block h-1 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden mb-5 mt-1">
                <div
                  className="h-full bg-gradient-to-r from-teal-500 to-blue-600 rounded-full transition-all duration-700"
                  style={{ width: `${Math.max(12, (completedFeStages / 4) * 100)}%` }}
                />
                <span
                  aria-hidden="true"
                  className="circuit-pulse absolute top-0 left-0 h-full w-1/4 bg-gradient-to-r from-transparent via-teal-300 to-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {feStages.map((stage) => (
                  <div
                    key={stage.step}
                    className={`rounded-xl p-4 border flex flex-col justify-between gap-3 transition-colors ${
                      stage.done
                        ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/90 dark:border-emerald-800/60"
                        : "bg-slate-50/70 dark:bg-[#0e1422] border-slate-200/80 dark:border-slate-800"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {stage.done ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          ) : (
                            <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-teal-600 to-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                              {stage.step}
                            </span>
                          )}
                          <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                            {stage.duration}
                          </span>
                        </div>
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                          {stage.statusText}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {stage.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {stage.detail}
                      </p>
                    </div>
                    <Link
                      href={stage.href}
                      className="group text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1"
                    >
                      {stage.actionLabel}
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* =================================================================
          4. MAIN 2-COLUMN WORKSPACE: BENTO 10 UNITS + MAGNETIC-TAB INSIGHTS
         ================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive 2-Column Unit Journey Bento */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Hành trình 10 Unit — Top Notch 2
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Hoàn thành ≥90% từng Unit để mở khóa trọn bộ 5 đề thi FE Mock
              </p>
            </div>
            <Link
              href="/units"
              className="group inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline shrink-0"
            >
              Xem toàn bộ
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {data.unitProgress.map((u, idx) => {
              const isCurrent = u.unitId === activeUnit.unitId;
              return (
                <motion.div
                  key={u.unitId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.22), ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link href={`/units/${u.unitId}`} className="block h-full group">
                    <SpotlightCard
                      spotlightColor={
                        u.status === "MASTERED"
                          ? "rgba(16, 185, 129, 0.14)"
                          : isCurrent
                          ? "rgba(13, 148, 136, 0.16)"
                          : "rgba(37, 99, 235, 0.1)"
                      }
                      className={`p-4 h-full ${
                        isCurrent
                          ? "ring-1 ring-teal-500/60 border-teal-400/80 dark:border-teal-500/70"
                          : ""
                      }`}
                    >
                      <div className="flex flex-col justify-between h-full gap-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-xl text-xs font-extrabold tabular-nums flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                                u.status === "MASTERED"
                                  ? "bg-emerald-500 text-white shadow-xs"
                                  : isCurrent
                                  ? "bg-gradient-to-br from-teal-500 to-blue-600 text-white shadow-xs"
                                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                              }`}
                            >
                              {String(u.unitId).padStart(2, "0")}
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300 truncate transition-colors">
                                {u.title}
                              </p>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                {u.vietnameseTitle}
                              </p>
                            </div>
                          </div>
                          <span className="text-xs font-mono font-bold tabular-nums text-slate-700 dark:text-slate-300 shrink-0">
                            {u.masteryScore}%
                          </span>
                        </div>

                        <div className="space-y-2">
                          <AnimatedProgressBar
                            percent={u.masteryScore}
                            heightClass="h-1.5"
                            barClass={
                              u.status === "MASTERED"
                                ? "bg-emerald-500"
                                : "bg-gradient-to-r from-teal-500 to-blue-600"
                            }
                          />
                          <div className="flex items-center justify-between gap-2">
                            <MasteryStatusBadge status={u.status} />
                            <ArrowRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 transition-transform duration-150 group-hover:translate-x-1 group-hover:text-teal-600 dark:group-hover:text-teal-400" />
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

        {/* Right: Magnetic Sliding Tab Insights Panel */}
        <Card className="lg:col-span-5 overflow-hidden sticky top-20">
          <div className="p-2 bg-slate-100/80 dark:bg-[#0e1422] border-b border-slate-200/80 dark:border-slate-800">
            <div role="tablist" aria-label="Phân tích năng lực và mở khóa thi thử" className="grid grid-cols-3 gap-1">
              {(
                [
                  { key: "SKILLS", label: "5 Kỹ năng" },
                  { key: "MOCK_GATE", label: "Mở khóa Mock" },
                  { key: "HISTORY", label: "Lịch sử thi" },
                ] as const
              ).map((t) => {
                const active = insightTab === t.key;
                return (
                  <button
                    key={t.key}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setInsightTab(t.key)}
                    className={`relative py-2 px-2 rounded-xl text-xs font-semibold transition-colors ${
                      active
                        ? "text-slate-900 dark:text-white"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="dashboard-insight-pill"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-xl bg-white dark:bg-[#1a2234] shadow-xs border border-slate-200/70 dark:border-slate-700/70"
                      />
                    )}
                    <span className="relative z-10">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={insightTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {insightTab === "SKILLS" && (
                  <div className="space-y-5">
                    <div className="h-52 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={skillChartData} margin={{ top: 8, right: 6, left: -24, bottom: 0 }}>
                          <defs>
                            <linearGradient id="skillBarGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#0d9488" />
                              <stop offset="100%" stopColor="#2563eb" />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
                          <XAxis dataKey="skill" tick={{ fontSize: 11 }} />
                          <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                          <Tooltip />
                          <Bar dataKey="score" name="Mastery %" fill="url(#skillBarGrad)" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0e1422] border border-slate-200/80 dark:border-slate-800 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                          Tổng lượt trả lời thật
                        </span>
                        <span className="font-mono font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                          {data.summary.totalAnswers} lượt ({data.summary.distinctQuestionsAnswered} câu)
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        {data.examReadiness.disclaimerVi}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <Link href="/analytics" className="font-semibold text-teal-700 dark:text-teal-400 hover:underline">
                        Phân tích chuyên sâu →
                      </Link>
                      <Link href="/ai-teacher" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                        Hỏi Gia sư AI →
                      </Link>
                    </div>
                  </div>
                )}

                {insightTab === "MOCK_GATE" && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      {data.mockUnlock.unlocked ? (
                        <Unlock className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Lock className="w-4 h-4 text-amber-500" />
                      )}
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        Điều kiện mở 5 bộ Final Mock Test
                      </h3>
                    </div>

                    <ul className="divide-y divide-slate-200/80 dark:divide-slate-800">
                      {data.mockUnlock.requirements.map((req) => (
                        <li key={req.key} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                          <div className="flex items-center gap-2 min-w-0">
                            {req.met ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0" />
                            )}
                            <span className="text-slate-700 dark:text-slate-300 truncate">{req.labelVi}</span>
                          </div>
                          <span className="font-mono font-bold tabular-nums text-slate-700 dark:text-slate-200 shrink-0">
                            {req.current}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex items-center justify-between gap-2">
                      <Link
                        href="/mock-tests"
                        className="group inline-flex items-center gap-1 text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
                      >
                        Vào phòng thi thử
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={startDiagnostic}
                        disabled={startingDiag}
                        className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        {data.user.diagnosticDone ? "Làm lại Diagnostic" : "Làm Diagnostic"}
                      </button>
                    </div>
                  </div>
                )}

                {insightTab === "HISTORY" && (
                  <div className="space-y-4">
                    {data.progressChart.length === 0 ? (
                      <EmptyState
                        title="Chưa có lịch sử bài kiểm tra"
                        description="Làm Diagnostic Test hoặc Mini Test đầu tiên để hệ thống vẽ biểu đồ tiến bộ thật."
                        action={
                          <button
                            type="button"
                            onClick={startDiagnostic}
                            disabled={startingDiag}
                            className="motion-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 text-white text-xs font-bold hover:brightness-110"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            Làm Diagnostic Test ngay
                          </button>
                        }
                      />
                    ) : (
                      <>
                        <div className="h-44 w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data.progressChart} margin={{ top: 6, right: 10, left: -24, bottom: 0 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
                              <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                              <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                              <Tooltip />
                              <Line
                                type="monotone"
                                dataKey="score"
                                name="Điểm (%)"
                                stroke="#0d9488"
                                strokeWidth={2.5}
                                dot={{ r: 4, fill: "#0d9488" }}
                              />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>

                        <ul className="divide-y divide-slate-200/80 dark:divide-slate-800">
                          {data.recentExams.slice(0, 5).map((e) => (
                            <li key={e.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                              <div className="min-w-0">
                                <p className="font-semibold text-slate-900 dark:text-white truncate">{e.title}</p>
                                <p className="text-slate-500 dark:text-slate-400 tabular-nums">
                                  {e.correctCount ?? 0} đúng · {e.wrongCount ?? 0} sai
                                </p>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                <span className="font-mono font-extrabold tabular-nums text-teal-700 dark:text-teal-400">
                                  {e.totalScore ?? 0}%
                                </span>
                                <Link
                                  href={`/mock-tests/${e.id}`}
                                  className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                                >
                                  Xem
                                </Link>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </Card>
      </div>
    </div>
  );
}
