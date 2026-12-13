"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Bot,
  Brain,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Clock,
  Compass,
  FileText,
  Flame,
  Headphones,
  Mic,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { Card, ErrorState, LoadingState } from "@/components/ui/SharedUI";
import {
  AnimatedProgressBar,
  SpotlightCard,
  SPRING_SNAPPY,
} from "@/components/ui/MotionPrimitives";

interface DashboardSummary {
  user: {
    name: string;
    dailyGoalMins: number;
    diagnosticDone: boolean;
  };
  summary: {
    unitsMastered: number;
    overallProgramProgress: number;
    masteredVocab: number;
    totalVocab: number;
    dueVocab: number;
    unresolvedMistakes: number;
    totalAnswers: number;
    completedExamsCount: number;
  };
  mockUnlock: {
    unlocked: boolean;
    requirements: Array<{ key: string; labelVi: string; met: boolean; current: string; target: string }>;
  };
  unitProgress: Array<{
    unitId: number;
    title: string;
    vietnameseTitle: string;
    status: string;
    masteryScore: number;
  }>;
}

type StepNumber = 1 | 2 | 3 | 4 | 5;

const DAILY_BLOCKS = [
  {
    id: "vocab-srs",
    mins: "15 phút",
    title: "Từ vựng SRS & Lật thẻ 3D",
    desc: "Vào Từ vựng SRS → chọn đúng Unit (hoặc lọc Đến hạn SRS) → nghe loa, lật thẻ 3D và chấm thật Nhớ/Chưa nhớ.",
    href: "/vocabulary",
    cta: "Mở Từ vựng",
  },
  {
    id: "grammar-practice",
    mins: "20 phút",
    title: "Ngữ pháp + Săn bẫy + ≥10 câu Thực hành",
    desc: "Đọc Công thức + khung vàng Bẫy người Việt → bấm Chấm đáp án → sai câu nào bấm ngay Làm câu kiểm tra lại.",
    href: "/grammar",
    cta: "Mở Ngữ pháp",
  },
  {
    id: "three-skills",
    mins: "15 phút",
    title: "Xoay vòng Đọc · Nghe · Nói & Poster",
    desc: "Mỗi ngày chọn 1–2 kỹ năng của Unit đang học: Reading Guided/Practice, Listening tắt Transcript lần 1, Speaking 3 câu.",
    href: "/reading",
    cta: "Mở Đọc/Nghe/Nói",
  },
  {
    id: "mistake-zero",
    mins: "10 phút tối",
    title: "Quét Sổ tay lỗi sai về 0 lỗi tồn",
    desc: "Mở Sổ tay lỗi sai → bấm Fix My Weaknesses → trả lời đúng ≥2 câu tương đương khác nhau để khóa lỗ hổng.",
    href: "/mistakes",
    cta: "Vá lỗi ngay",
  },
];

const TEN_UNIT_FE_TRAPS = [
  { unit: 1, topic: "Present Perfect vs. Simple Past", trap: "Có mốc thời gian quá khứ (yesterday, last year, in 2022) BẮT BUỘC chia Simple Past — không dùng have/has + V3." },
  { unit: 2, topic: "Already / Yet / Ever / Never & Would rather", trap: "Sau would rather dùng V nguyên mẫu (không to); dùng have/has + V3 (I have never played, không phải play)." },
  { unit: 3, topic: "Will / Be going to & Hotel Requests", trap: "Kế hoạch đã định sẵn dùng be going to; quyết định tức thời / hứa giúp tại chỗ dùng will." },
  { unit: 4, topic: "Past Continuous vs. Simple Past & Phrasal Verbs", trap: "Hành động đang diễn ra dùng was/were + V-ing, hành động cắt ngang dùng V2/ed; đại từ tân ngữ nằm GIỮA phrasal verb (turn it off)." },
  { unit: 5, topic: "Quantifiers (much / many / a few / a little)", trap: "Danh từ không đếm được (advice, shampoo, money) dùng much / a little; đếm được số nhiều dùng many / a few." },
  { unit: 6, topic: "Used to & Negative Yes/No Questions", trap: "Câu phủ định/nghi vấn bỏ 'd': Did you use to...? / didn't use to... (không thêm 'd' sau did/didn't)." },
  { unit: 7, topic: "Gerunds (V-ing) vs. Infinitives (to-V)", trap: "Sau giới từ (about, in, of, for) và enjoy/avoid/spend time BẮT BUỘC dùng V-ing (spend time helping, không phải to help)." },
  { unit: 8, topic: "Passive Voice (Câu bị động)", trap: "Luôn đủ cặp be + V3/ed (was painted / is made), chú ý chia đúng thì Hiện tại đơn hay Quá khứ đơn theo ngữ cảnh." },
  { unit: 9, topic: "Conditional Type 1 & Technology Verbs", trap: "Mệnh đề If loại 1 chia Hiện tại đơn (KHÔNG dùng will trong mệnh đề If); mệnh đề chính dùng will + V." },
  { unit: 10, topic: "Conditional Type 2 & Possessive Pronouns", trap: "Điều kiện trái hiện tại: If + S + V2/were, S + would + V (If I were you...); phân biệt tính từ my và đại từ mine." },
];

export default function StepByStepGuidePage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState<StepNumber>(1);
  const [startingDiag, setStartingDiag] = useState(false);
  const [dailyChecks, setDailyChecks] = useState<Record<string, boolean>>({});

  const todayKey = `ent203_daily_checklist_${new Date().toISOString().slice(0, 10)}`;

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/dashboard");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Không tải được tiến độ học tập");
      setData(json);

      // Auto-focus the step matching the learner's real current stage
      if (!json.user?.diagnosticDone) {
        setActiveStep(1);
      } else if ((json.summary?.unresolvedMistakes ?? 0) > 0) {
        setActiveStep(3);
      } else if (json.mockUnlock?.unlocked) {
        setActiveStep(4);
      } else {
        setActiveStep(2);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi kết nối máy chủ");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    try {
      const saved = localStorage.getItem(todayKey);
      if (saved) setDailyChecks(JSON.parse(saved));
    } catch {
      // ignore localStorage read errors
    }
  }, [todayKey]);

  const toggleDailyCheck = (id: string) => {
    setDailyChecks((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(todayKey, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const resetDailyChecks = () => {
    setDailyChecks({});
    try {
      localStorage.removeItem(todayKey);
    } catch {
      // ignore
    }
  };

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

  if (loading) return <LoadingState message="Đang đồng bộ tiến độ thật vào Hướng dẫn từng bước..." />;
  if (error || !data) return <ErrorState message={error || "Không có dữ liệu"} onRetry={load} />;

  const activeUnit =
    data.unitProgress.find((u) => u.status === "IN_PROGRESS" || u.status === "NEEDS_RETEST") ||
    data.unitProgress.find((u) => u.status !== "MASTERED") ||
    data.unitProgress[0];

  const metMockReqs = data.mockUnlock.requirements.filter((r) => r.met).length;
  const totalMockReqs = data.mockUnlock.requirements.length;

  const dailyDoneCount = DAILY_BLOCKS.filter((b) => dailyChecks[b.id]).length;
  const dailyPercent = Math.round((dailyDoneCount / DAILY_BLOCKS.length) * 100);

  const stepsMeta: Array<{
    num: StepNumber;
    shortTitle: string;
    time: string;
    done: boolean;
    statusLabel: string;
  }> = [
    {
      num: 1,
      shortTitle: "Test đầu vào",
      time: "15p • Ngày 1",
      done: data.user.diagnosticDone,
      statusLabel: data.user.diagnosticDone ? "Đã xong" : "Làm ngay",
    },
    {
      num: 2,
      shortTitle: "Cày Unit 1–10",
      time: "60p / ngày",
      done: data.summary.unitsMastered >= 10,
      statusLabel: `${data.summary.unitsMastered}/10 Unit`,
    },
    {
      num: 3,
      shortTitle: "Vá lỗi mỗi tối",
      time: "15p / tối",
      done: data.summary.totalAnswers > 0 && data.summary.unresolvedMistakes === 0,
      statusLabel: `${data.summary.unresolvedMistakes} lỗi tồn`,
    },
    {
      num: 4,
      shortTitle: "Thi FE & Cram",
      time: "Tuần cuối",
      done: data.mockUnlock.unlocked && data.summary.completedExamsCount >= 3,
      statusLabel: data.mockUnlock.unlocked ? "Đã mở Mock" : `${metMockReqs}/${totalMockReqs} mốc`,
    },
    {
      num: 5,
      shortTitle: "Gỡ bí AI 24/7",
      time: "Bất kỳ lúc nào",
      done: false,
      statusLabel: "Hỗ trợ ngay",
    },
  ];

  return (
    <div className="space-y-7">
      {/* =================================================================
          1. HERO GUIDE BANNER — CLEAR ZERO-CONFUSION ENTRY
         ================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-[#0b1221] text-white border border-slate-800 p-6 sm:p-8 shadow-[0_20px_50px_-22px_rgba(11,18,33,0.75)]"
      >
        <div aria-hidden="true" className="hero-orb-a pointer-events-none absolute -top-20 -left-12 w-72 h-72 rounded-full bg-teal-500/25 blur-3xl" />
        <div aria-hidden="true" className="hero-orb-b pointer-events-none absolute -bottom-24 right-4 w-80 h-80 rounded-full bg-blue-600/25 blur-3xl" />
        <div aria-hidden="true" className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-55" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full bg-teal-500/15 text-teal-300 border border-teal-400/25">
              <Compass className="w-3.5 h-3.5" />
              Cầm tay chỉ chuột • Không mơ hồ • Bám sát FE ENT203
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              Cách học từng bước trên web để PASS FE &amp; lên Level ENT303
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Không cần đoán hôm nay bấm vào đâu. Cứ làm đúng thứ tự <strong className="text-white">Bước 1 → Bước 4</strong> bên dưới: mỗi bước đều có tên nút chính xác, thời gian học và nút bấm chạy thẳng vào bài ngay.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            {!data.user.diagnosticDone ? (
              <button
                type="button"
                onClick={startDiagnostic}
                disabled={startingDiag}
                className="motion-btn relative overflow-hidden inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(20,184,166,0.75)] hover:brightness-110 disabled:opacity-50"
              >
                <span aria-hidden="true" className="hero-cta-shimmer absolute inset-0 w-1/2 pointer-events-none" />
                <Play className="w-4 h-4 relative z-10 fill-current" />
                <span className="relative z-10">
                  {startingDiag ? "Đang tạo đề..." : "Bắt đầu ngay: Bước 1 (15p)"}
                </span>
              </button>
            ) : (
              <Link
                href={`/units/${activeUnit.unitId}`}
                className="motion-btn relative overflow-hidden inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-blue-600 text-white text-sm font-bold shadow-[0_10px_24px_-8px_rgba(20,184,166,0.75)] hover:brightness-110"
              >
                <span aria-hidden="true" className="hero-cta-shimmer absolute inset-0 w-1/2 pointer-events-none" />
                <Play className="w-4 h-4 relative z-10 fill-current" />
                <span className="relative z-10">Học tiếp Unit {activeUnit.unitId} ngay</span>
              </Link>
            )}
            <Link
              href="/"
              className="motion-btn inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-slate-100"
            >
              Về Tổng quan Dashboard
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* =================================================================
          2. INTERACTIVE 5-STEP SELECTOR + LIVE STEP DETAILS
         ================================================================= */}
      <section aria-label="Quy trình 5 bước học tập" className="space-y-4">
        <div
          role="tablist"
          aria-label="Chọn bước học"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5"
        >
          {stepsMeta.map((s) => {
            const active = activeStep === s.num;
            return (
              <button
                key={s.num}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveStep(s.num)}
                className={`relative text-left p-3.5 rounded-2xl border transition-colors ${
                  active
                    ? "border-teal-500/80 text-white shadow-[0_10px_24px_-10px_rgba(13,148,136,0.65)]"
                    : "border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#131926] text-slate-700 dark:text-slate-300 hover:border-teal-400/70"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="guide-active-step-card"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-600 to-blue-600"
                  />
                )}
                <div className="relative z-10 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-xs font-extrabold ${
                        active
                          ? "bg-white/20 text-white"
                          : s.done
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {s.done ? <CheckCircle2 className="w-3.5 h-3.5" /> : s.num}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        active
                          ? "bg-white/20 text-white"
                          : s.done
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {s.statusLabel}
                    </span>
                  </div>
                  <p className={`text-sm font-bold leading-snug ${active ? "text-white" : "text-slate-900 dark:text-white"}`}>
                    Bước {s.num}: {s.shortTitle}
                  </p>
                  <p className={`text-[11px] ${active ? "text-teal-100" : "text-slate-500 dark:text-slate-400"}`}>
                    {s.time}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Step Content Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className="p-6 sm:p-7">
              {activeStep === 1 && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                        Bước 1 • Ngày đầu tiên (15 phút)
                      </span>
                      <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                        Làm bài Diagnostic Test để đo chính xác chỗ hổng
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={startDiagnostic}
                      disabled={startingDiag}
                      className="motion-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 text-white text-xs font-bold hover:brightness-110 shrink-0 disabled:opacity-50"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      {startingDiag
                        ? "Đang tạo đề..."
                        : data.user.diagnosticDone
                        ? "Làm lại Diagnostic Test"
                        : "Chạy Diagnostic Test ngay"}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      {
                        n: "1.1",
                        t: "Làm thật — không tra từ điển",
                        d: "Câu nào chưa biết cứ chọn theo cảm nhận thật để hệ thống phát hiện đúng Unit & cấu trúc ngữ pháp anh đang yếu.",
                      },
                      {
                        n: "1.2",
                        t: "Dùng nút Gắn cờ (Flag)",
                        d: "Trong phòng thi, câu nào phân vân bấm đánh dấu xem lại để cuối giờ rà nhanh trước khi bấm Nộp bài.",
                      },
                      {
                        n: "1.3",
                        t: "Đọc bản đồ điểm yếu",
                        d: "Nộp xong quay về Dashboard xem 5 thanh kỹ năng & 10 Unit: kỹ năng nào dưới 70% ưu tiên cày trước.",
                      },
                    ].map((item) => (
                      <div
                        key={item.n}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-[#0e1422] border border-slate-200/80 dark:border-slate-800 space-y-1.5"
                      >
                        <span className="text-xs font-mono font-bold text-teal-700 dark:text-teal-400">{item.n}</span>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.t}</h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.d}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeStep === 2 && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                        Bước 2 • Cày cuốn chiếu từng Unit (60 phút / ngày)
                      </span>
                      <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                        Chu trình 4 chặng nhỏ cho Unit {activeUnit.unitId}: {activeUnit.title}
                      </h2>
                    </div>
                    <Link
                      href={`/units/${activeUnit.unitId}`}
                      className="motion-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 text-white text-xs font-bold hover:brightness-110 shrink-0"
                    >
                      Mở ngay Unit {activeUnit.unitId}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <SpotlightCard spotlightColor="rgba(13, 148, 136, 0.14)" className="p-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                            <Brain className="w-4 h-4 text-teal-600" />
                            2.1 Từ vựng SRS (15 phút)
                          </span>
                          <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">Học đầu tiên</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          Vào <strong>Từ vựng (Vocab SRS)</strong> → bấm lọc <code>U{activeUnit.unitId}</code> → nghe phát âm chuẩn → <strong>chạm vào thẻ lật 3D</strong> → chấm thật <strong>Chưa nhớ</strong> hoặc <strong>Nhớ tốt</strong> → chơi thêm 5 phút <em>Nghe &amp; Chọn</em> / <em>Ghép từ</em>.
                        </p>
                        <Link href={`/vocabulary?unitId=${activeUnit.unitId}`} className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline">
                          Mở Flashcards 3D Unit {activeUnit.unitId} →
                        </Link>
                      </div>
                    </SpotlightCard>

                    <SpotlightCard spotlightColor="rgba(37, 99, 235, 0.13)" className="p-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                            <BookOpen className="w-4 h-4 text-blue-600" />
                            2.2 Ngữ pháp &amp; Săn bẫy (20 phút)
                          </span>
                          <span className="text-[11px] font-semibold text-blue-700 dark:text-blue-400">Dễ ăn điểm FE</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          Vào <strong>Ngữ pháp (Grammar)</strong> → đọc công thức &amp; <strong>khung vàng Bẫy người Việt</strong> → làm bài tập bấm <strong>Chấm đáp án</strong> → hễ sai thì đọc bảng phân tích 8 bước và bấm ngay <strong>Làm câu kiểm tra lại ngay</strong>.
                        </p>
                        <Link href={`/grammar?unitId=${activeUnit.unitId}`} className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
                          Mở Grammar Academy Unit {activeUnit.unitId} →
                        </Link>
                      </div>
                    </SpotlightCard>

                    <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.14)" className="p-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                            <Headphones className="w-4 h-4 text-amber-600" />
                            2.3 Đọc · Nghe · Nói &amp; Poster (20 phút)
                          </span>
                          <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">3 kỹ năng thi</span>
                        </div>
                        <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1 leading-relaxed">
                          <li>• <strong>Reading:</strong> Bài 1 bật <code>1. Guided</code> học tìm keyword → Bài 2–3 chuyển <code>Practice/Exam</code>.</li>
                          <li>• <strong>Listening:</strong> Lần 1 <strong>tắt Transcript</strong> bắt số/giờ/địa điểm → Lần 2 mở Transcript soi chỗ trượt.</li>
                          <li>• <strong>Speaking:</strong> Nói khung <strong>3 câu (Thẳng → Lý do → Ví dụ)</strong> + luyện tab <code>Exam Posters (20)</code>.</li>
                        </ul>
                        <div className="flex flex-wrap gap-3 pt-0.5 text-xs font-bold">
                          <Link href={`/reading?unitId=${activeUnit.unitId}`} className="text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5" />Reading</Link>
                          <Link href={`/listening?unitId=${activeUnit.unitId}`} className="text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1"><Headphones className="w-3.5 h-3.5" />Listening</Link>
                          <Link href={`/speaking?unitId=${activeUnit.unitId}`} className="text-rose-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1"><Mic className="w-3.5 h-3.5" />Speaking</Link>
                        </div>
                      </div>
                    </SpotlightCard>

                    <SpotlightCard spotlightColor="rgba(16, 185, 129, 0.14)" className="p-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                            <ClipboardCheck className="w-4 h-4 text-emerald-600" />
                            2.4 Chốt Unit đạt ≥90% mở khóa (10 phút)
                          </span>
                          <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">Qua Unit</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          Quay về <strong>Unit {activeUnit.unitId}</strong> → bấm <strong>Đánh dấu đã học lý thuyết</strong> → tab <strong>Thực hành</strong> (làm ≥10 câu) → tab <strong>Kiểm tra &amp; Lỗi</strong> thi <strong>Mini Test</strong> rồi chốt <strong>Mastery Test ≥90%</strong> để mở khóa Unit kế tiếp!
                        </p>
                        <Link href={`/units/${activeUnit.unitId}`} className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
                          Vào chốt điểm Unit {activeUnit.unitId} →
                        </Link>
                      </div>
                    </SpotlightCard>
                  </div>
                </div>
              )}

              {activeStep === 3 && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        Bước 3 • Thói quen vàng 15 phút mỗi tối
                      </span>
                      <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                        Quét sạch Sổ tay lỗi sai &amp; Từ vựng đến hạn SRS
                      </h2>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <Link
                        href="/mistakes"
                        className="motion-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
                      >
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Fix My Weaknesses ({data.summary.unresolvedMistakes} lỗi)
                      </Link>
                      <Link
                        href="/vocabulary"
                        className="motion-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0e1422] text-xs font-bold"
                      >
                        Ôn {data.summary.dueVocab} từ đến hạn SRS
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-800/60 space-y-2">
                      <h3 className="text-sm font-bold text-rose-900 dark:text-rose-200">
                        Tại sao bước này giúp nhảy từ 6–7 lên 9–10?
                      </h3>
                      <p className="text-xs text-rose-900/85 dark:text-rose-200/85 leading-relaxed">
                        Sinh viên đi thi FE ENT203 hay mất điểm oan vì lặp lại đúng vài lỗi kinh điển (quên V3 sau <code>have/has</code>, nhầm <code>spend time + V-ing</code>, sai bị động Unit 8). Bấm <strong>Fix My Weaknesses</strong> bắt anh làm đúng <strong>≥2 câu tương đương khác nội dung</strong> mới xóa lỗi — đảm bảo vào phòng thi gặp lại là ăn chắc 100%!
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-teal-50/60 dark:bg-teal-950/20 border border-teal-200/80 dark:border-teal-800/60 space-y-2">
                      <h3 className="text-sm font-bold text-teal-900 dark:text-teal-200">
                        Nhịp ôn từ vựng Spaced Repetition (5 phút/tối)
                      </h3>
                      <p className="text-xs text-teal-900/85 dark:text-teal-200/85 leading-relaxed">
                        Vào <strong>Từ vựng (Vocab SRS)</strong> → bấm nút lọc <strong>Đến hạn SRS</strong>. Web chỉ đẩy ra đúng những từ sắp rơi khỏi trí nhớ theo chu kỳ <code>10p → 1 ngày → 3 ngày → 7 ngày → 14 ngày</code>, giúp nhớ lâu mà tốn rất ít sức.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeStep === 4 && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                        Bước 4 • 7 ngày cuối trước kỳ thi kết thúc học phần (FE)
                      </span>
                      <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                        Thi thử 5 bộ Final Mock Test &amp; Nước rút Cram Mode
                      </h2>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <Link
                        href="/mock-tests"
                        className="motion-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 text-white text-xs font-bold hover:brightness-110"
                      >
                        <Trophy className="w-3.5 h-3.5" />
                        Vào Phòng thi thử (Mock)
                      </Link>
                      <Link
                        href="/cram"
                        className="motion-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-600"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        Mở Cram Mode
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0e1422] border border-slate-200/80 dark:border-slate-800 space-y-2">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        Ngày -7 đến -2: Luyện sức bền 5 bộ Final Mock
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Khi đủ điều kiện mở khóa ({metMockReqs}/{totalMockReqs} mốc đã đạt), cứ 2 ngày ngồi làm nghiêm túc <strong>1 bộ đề bấm giờ liên tục</strong> (150 câu mới hoàn toàn không trùng ngân hàng luyện tập). Nộp bài xem điểm yếu kỹ năng nào → quay về vá đúng Unit đó.
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/60 space-y-2">
                      <h3 className="text-sm font-bold text-amber-900 dark:text-amber-200">
                        24h cuối trước giờ G: Cram Mode &amp; Bảng công thức
                      </h3>
                      <p className="text-xs text-amber-900/85 dark:text-amber-200/85 leading-relaxed">
                        Bấm <strong>Ôn cấp tốc</strong> trên góc phải → chọn đúng quỹ thời gian còn lại (<code>1 ngày</code> / <code>3 giờ</code> / <code>30 phút</code>). Chỉ lướt <strong>Bảng tổng hợp công thức Grammar 10 Unit</strong> (bấm <code>Ctrl + P</code> in 1 tờ) và xem lại 20 Poster Speaking. Ngủ đủ giấc, không nhồi bài mới!
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeStep === 5 && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                        Bước 5 • Trợ thủ gỡ bí tức thì 24/7
                      </span>
                      <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                        Gặp câu không hiểu — hỏi thẳng Gia sư AI bằng tiếng Việt
                      </h2>
                    </div>
                    <Link
                      href="/ai-teacher"
                      className="motion-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-teal-600 text-white text-xs font-bold hover:brightness-110 shrink-0"
                    >
                      <Bot className="w-4 h-4" />
                      Mở Gia sư AI ngay
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
                    {[
                      "“Tại sao câu 'I have visited Da Nang last year' sai và sửa sao cho chuẩn?”",
                      "“Phân biệt giúp mình cách dùng used to và would rather trong Unit 2 & 6.”",
                      "“Cho mình câu trả lời mẫu 3 câu dễ thuộc cho Speaking Unit 3 đặt phòng khách sạn.”",
                    ].map((prompt) => (
                      <div
                        key={prompt}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-[#0e1422] border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 leading-relaxed"
                      >
                        <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400 mb-2" />
                        {prompt}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* =================================================================
          3. INTERACTIVE DAILY 60-MIN STUDY CHECKLIST + 10 FE TRAPS MAP
         ================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Daily 60-Min Checklist (Saved in localStorage per day) */}
        <Card className="lg:col-span-5 p-6 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Checklist 60 phút hôm nay
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Tích từng ô sau khi xong để giữ nhịp mỗi ngày (tự reset qua ngày mới)
              </p>
            </div>
            {dailyDoneCount > 0 && (
              <button
                type="button"
                onClick={resetDailyChecks}
                aria-label="Đặt lại checklist hôm nay"
                className="text-xs text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Đặt lại
              </button>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs tabular-nums">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                Hoàn thành {dailyDoneCount}/{DAILY_BLOCKS.length} phiên hôm nay
              </span>
              <span className="font-bold text-teal-700 dark:text-teal-400">{dailyPercent}%</span>
            </div>
            <AnimatedProgressBar
              percent={dailyPercent}
              heightClass="h-2"
              barClass={dailyPercent === 100 ? "bg-emerald-500" : "bg-gradient-to-r from-teal-500 to-blue-600"}
            />
          </div>

          <ul className="space-y-2.5 pt-1">
            {DAILY_BLOCKS.map((block) => {
              const checked = Boolean(dailyChecks[block.id]);
              return (
                <li
                  key={block.id}
                  className={`p-3.5 rounded-xl border transition-colors ${
                    checked
                      ? "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60"
                      : "bg-slate-50/70 dark:bg-[#0e1422] border-slate-200/80 dark:border-slate-800"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => toggleDailyCheck(block.id)}
                      aria-pressed={checked}
                      aria-label={`Đánh dấu hoàn thành ${block.title}`}
                      className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400"
                    >
                      {checked ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600 hover:text-teal-500 transition-colors" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className={`text-sm font-bold ${
                            checked
                              ? "line-through text-slate-500 dark:text-slate-400"
                              : "text-slate-900 dark:text-white"
                          }`}
                        >
                          {block.title}
                        </p>
                        <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 shrink-0">
                          {block.mins}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{block.desc}</p>
                      <Link
                        href={block.href}
                        className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline pt-0.5"
                      >
                        {block.cta}
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>

        {/* Right: 10 Must-Know FE Grammar Traps Across Units 1-10 */}
        <Card className="lg:col-span-7 p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-500" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Bản đồ 10 Bẫy Hay Ra Thi FE Nhất (Units 1–10)
              </h2>
            </div>
            <Link href="/cram" className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline">
              Mở bảng công thức in được →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TEN_UNIT_FE_TRAPS.map((item) => (
              <Link
                key={item.unit}
                href={`/units/${item.unit}`}
                className="group p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0e1422] hover:border-teal-400/80 dark:hover:border-teal-500/70 transition-colors space-y-1.5 block"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-teal-700 dark:text-teal-400">
                    Unit {String(item.unit).padStart(2, "0")}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-teal-600" />
                </div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">{item.topic}</p>
                <p className="text-[11.5px] text-slate-600 dark:text-slate-400 leading-relaxed">{item.trap}</p>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
