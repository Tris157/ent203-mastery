"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Lock,
  Unlock,
  Play,
  Clock,
  AlertCircle,
  History,
  BookOpen,
  Sparkles,
  Target,
  ChevronDown,
  ChevronUp,
  Flame,
  ShieldCheck,
  Award,
  Layers,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { ErrorState, LoadingState } from "@/components/ui/SharedUI";
import { AnimatedCounter, SpotlightCard, SPRING_SNAPPY } from "@/components/ui/MotionPrimitives";

interface ExamTemplateRow {
  id: string;
  code: string;
  title: string;
  examType: string;
  unitId: number | null;
  description: string;
  isSimulatedNotice: string;
  durationMinutes: number;
  totalQuestions: number;
  passingScore: number;
  listeningMaxReplays: number;
  difficulty: number;
  poolTag: string;
  requiresMasteryGate: boolean;
  locked: boolean;
}

interface ExamAttemptRow {
  id: string;
  examTemplateId: string;
  code: string;
  title: string;
  examType: string;
  passingScore: number;
  status: string;
  startedAt: string;
  submittedAt: string | null;
  timeSpentSec: number;
  totalScore: number | null;
  correctCount: number | null;
  wrongCount: number | null;
  unansweredCount: number | null;
}

interface ExamsPayload {
  unlockStatus: {
    unlocked: boolean;
    unitsMastered: number;
    unresolvedMistakes: number;
    requirements: Array<{ key: string; labelVi: string; met: boolean; current: string; target: string }>;
  };
  activeAttempt: { id: string; examTemplateId: string; title: string; expiresAt: string } | null;
  templates: ExamTemplateRow[];
  attempts: ExamAttemptRow[];
}

type ExamTabKey =
  | "TEXTBOOK_BANK"
  | "FINAL_MOCK"
  | "DIAGNOSTIC"
  | "MASTERY_TEST"
  | "MINI_TEST"
  | "HISTORY";

type TextbookSubFilter = "ALL" | "COMPREHENSIVE" | "BOOSTER_TRAPS" | "SKILLS";

function getTextbookMeta(tpl: ExamTemplateRow): {
  category: Exclude<TextbookSubFilter, "ALL">;
  badge: string;
  badgeClass: string;
  accentSpotlight: string;
  bookRef: string;
  orderRank: number;
} {
  switch (tpl.code) {
    case "TB-MIDTERM-U1-U5":
      return {
        category: "COMPREHENSIVE",
        badge: "GIỮA KỲ • UNITS 1–5",
        badgeClass: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800",
        accentSpotlight: "rgba(13, 148, 136, 0.12)",
        bookRef: "Top Notch 2 • Reviews p.12–60",
        orderRank: 1,
      };
    case "TB-PROGRESS-U6-U10":
      return {
        category: "COMPREHENSIVE",
        badge: "NỬA SAU • UNITS 6–10",
        badgeClass: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800",
        accentSpotlight: "rgba(2, 132, 199, 0.12)",
        bookRef: "Top Notch 2 • Reviews p.72–120",
        orderRank: 2,
      };
    case "TB-FULL-01":
      return {
        category: "COMPREHENSIVE",
        badge: "FULL 10 UNIT • BỘ #1",
        badgeClass: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800",
        accentSpotlight: "rgba(37, 99, 235, 0.12)",
        bookRef: "Full Book • Units 1–10 (Cân bằng 4 kỹ năng)",
        orderRank: 3,
      };
    case "TB-FULL-02":
      return {
        category: "COMPREHENSIVE",
        badge: "FULL 10 UNIT • BỘ #2",
        badgeClass: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800",
        accentSpotlight: "rgba(37, 99, 235, 0.12)",
        bookRef: "Full Book • Units 1–10 (Tình huống thực tế)",
        orderRank: 4,
      };
    case "TB-FULL-03":
      return {
        category: "COMPREHENSIVE",
        badge: "FULL 10 UNIT • CHUẨN FE",
        badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800",
        accentSpotlight: "rgba(79, 70, 229, 0.13)",
        bookRef: "Full Book • Units 1–10 + Phân loại điểm cao",
        orderRank: 5,
      };
    case "TB-DRILL-BOOSTER":
      return {
        category: "BOOSTER_TRAPS",
        badge: "GRAMMAR BOOSTER",
        badgeClass: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800",
        accentSpotlight: "rgba(217, 119, 6, 0.12)",
        bookRef: "Top Notch 2 • Grammar Booster p.126–141",
        orderRank: 6,
      };
    case "TB-DRILL-TRAPS":
      return {
        category: "BOOSTER_TRAPS",
        badge: "SĂN BẪY SỬA LỖI",
        badgeClass: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800",
        accentSpotlight: "rgba(225, 29, 72, 0.11)",
        bookRef: "Error Correction & Transformation • p.12–141",
        orderRank: 7,
      };
    case "TB-DRILL-VOCAB":
      return {
        category: "SKILLS",
        badge: "CHUYÊN SÂU TỪ VỰNG",
        badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800",
        accentSpotlight: "rgba(16, 185, 129, 0.12)",
        bookRef: "Vocabulary & Collocations • Units 1–10",
        orderRank: 8,
      };
    case "TB-DRILL-READING":
      return {
        category: "SKILLS",
        badge: "CHUYÊN SÂU ĐỌC HIỂU",
        badgeClass: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800",
        accentSpotlight: "rgba(124, 58, 237, 0.12)",
        bookRef: "4 Bài Đọc Đa Unit • Khóa dịch & gợi ý",
        orderRank: 9,
      };
    default:
      return {
        category: "SKILLS",
        badge: "CHUYÊN SÂU NGHE HIỂU",
        badgeClass: "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/50 dark:text-cyan-300 dark:border-cyan-800",
        accentSpotlight: "rgba(8, 145, 178, 0.12)",
        bookRef: "3 Audio TTS • Khóa transcript • Tối đa 2 lượt nghe",
        orderRank: 10,
      };
  }
}

const THREE_ROUND_METHOD = [
  {
    round: "VÒNG 1",
    title: "Thi bấm giờ không tra cứu (Tìm lỗ hổng thật)",
    desc: "Chọn 1 bộ đề trong Ngân hàng Sách → Bấm làm nghiêm túc trong phòng thi khóa lý thuyết & AI. Đừng đoán mò cho qua, gặp câu phân vân bấm Cờ đánh dấu để xem lại. Mục tiêu không phải điểm đẹp ngay lập tức mà là phơi bày sạch chỗ hổng.",
    accent: "from-teal-500 to-emerald-500",
  },
  {
    round: "VÒNG 2",
    title: "Mổ xẻ câu sai trong 15 phút & Vá bằng Sổ lỗi sai",
    desc: "Nộp bài xong, đọc hết phần Giải thích chi tiết + Trang sách nguồn (Review p.12–120 / Booster p.126–141) của từng câu sai. Toàn bộ câu sai đã tự động vào Sổ tay lỗi sai → Chạy ngay 'Fix My Weaknesses' để làm câu mới cùng công thức.",
    accent: "from-blue-500 to-indigo-500",
  },
  {
    round: "VÒNG 3",
    title: "Khóa phản xạ sau 48h & Mở khóa 5 Final Mock",
    desc: "Cách 2 ngày sau khi ôn thẻ từ SRS và vá lỗi, làm đề tiếp theo theo thang: Giữa kỳ U1–U5 → Nửa sau U6–U10 → Full #1–#3 → Booster & Săn Bẫy. Khi điểm ổn định ≥85–90%, hoàn tất Mastery Gate để thi 5 Final Mock hoàn toàn mới!",
    accent: "from-amber-500 to-orange-500",
  },
];

export default function MockTestCenterPage() {
  const router = useRouter();
  const [data, setData] = useState<ExamsPayload | null>(null);
  const [tab, setTab] = useState<ExamTabKey>("TEXTBOOK_BANK");
  const [tbFilter, setTbFilter] = useState<TextbookSubFilter>("ALL");
  const [showMethod, setShowMethod] = useState(true);
  const [startingId, setStartingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/exams");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải Ngân hàng Đề & Mock Test Center");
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

  const handleStart = async (tpl: ExamTemplateRow) => {
    setStartingId(tpl.id);
    try {
      const res = await fetch("/api/exams/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ examTemplateId: tpl.id }),
      });
      const json = await res.json();
      if (!res.ok) {
        alert(json.error || "Không thể mở bài thi.");
        return;
      }
      router.push(`/mock-tests/${json.attemptId}`);
    } finally {
      setStartingId(null);
    }
  };

  const bestScoreByTemplate = useMemo(() => {
    const map = new Map<string, { score: number; count: number; lastAttemptId: string }>();
    if (!data) return map;
    for (const a of data.attempts) {
      if (a.status === "IN_PROGRESS" || a.totalScore === null) continue;
      const prev = map.get(a.examTemplateId);
      if (!prev) {
        map.set(a.examTemplateId, { score: a.totalScore, count: 1, lastAttemptId: a.id });
      } else {
        map.set(a.examTemplateId, {
          score: Math.max(prev.score, a.totalScore),
          count: prev.count + 1,
          lastAttemptId: prev.lastAttemptId,
        });
      }
    }
    return map;
  }, [data]);

  if (loading) return <LoadingState message="Đang nạp Ngân hàng Đề Top Notch 2 và trạng thái thi..." />;
  if (error || !data) return <ErrorState message={error || "Không tải được dữ liệu"} onRetry={load} />;

  const textbookTemplates = data.templates
    .filter((t) => t.examType === "TEXTBOOK_BANK")
    .sort((a, b) => getTextbookMeta(a).orderRank - getTextbookMeta(b).orderRank);

  const visibleTextbookTemplates =
    tbFilter === "ALL"
      ? textbookTemplates
      : textbookTemplates.filter((t) => getTextbookMeta(t).category === tbFilter);

  const filteredTemplates =
    tab === "TEXTBOOK_BANK"
      ? visibleTextbookTemplates
      : data.templates.filter((t) => t.examType === tab);

  const completedAttemptsCount = data.attempts.filter((a) => a.status !== "IN_PROGRESS").length;
  const starterMidterm = textbookTemplates.find((t) => t.code === "TB-MIDTERM-U1-U5") ?? textbookTemplates[0];

  const tabs: Array<{ key: ExamTabKey; label: string; count: number; badge?: string }> = [
    { key: "TEXTBOOK_BANK", label: "Đề Sách Top Notch 2", count: textbookTemplates.length, badge: "Mở ngay" },
    { key: "FINAL_MOCK", label: "Final Mock FE", count: data.templates.filter((t) => t.examType === "FINAL_MOCK").length },
    { key: "DIAGNOSTIC", label: "Diagnostic Đầu vào", count: data.templates.filter((t) => t.examType === "DIAGNOSTIC").length },
    { key: "MASTERY_TEST", label: "Unit Mastery (≥90%)", count: data.templates.filter((t) => t.examType === "MASTERY_TEST").length },
    { key: "MINI_TEST", label: "Unit Mini Test", count: data.templates.filter((t) => t.examType === "MINI_TEST").length },
    { key: "HISTORY", label: "Lịch sử thi", count: data.attempts.length },
  ];

  return (
    <div className="space-y-6">
      {/* Midnight Dynamic Cockpit Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1325] via-[#0f1d38] to-[#0c2635] text-white p-6 sm:p-8 border border-slate-800/80 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.55)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-teal-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 w-72 h-72 rounded-full bg-blue-600/20 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-400/15 border border-teal-300/30 text-teal-200 text-[11px] font-bold tracking-wide uppercase">
              <BookOpen className="w-3.5 h-3.5" />
              Ngân hàng Đề Bám Sát Top Notch 2 (Third Edition)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Ngân hàng Đề Thực Chiến &amp; Trung tâm Thi thử ENT203
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
              Trích xuất trực tiếp khung kiến thức từ <strong className="text-white">10 bài Unit Review (trang 12–120)</strong> và{" "}
              <strong className="text-white">Grammar Booster (trang 126–141)</strong> của sách <em>Top Notch Level 2</em>. Làm ngay{" "}
              <strong className="text-teal-300">10 bộ đề bám sát sách mở sẵn</strong> để cày phản xạ, sau đó mở khóa{" "}
              <strong className="text-amber-300">5 Final Mock 100% câu mới</strong> khi đạt chuẩn Mastery ≥90%.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {data.activeAttempt ? (
                <Link
                  href={`/mock-tests/${data.activeAttempt.id}`}
                  className="motion-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold text-xs sm:text-sm shadow-lg"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Tiếp tục bài đang làm dở →
                </Link>
              ) : (
                starterMidterm && (
                  <button
                    type="button"
                    disabled={startingId === starterMidterm.id}
                    onClick={() => handleStart(starterMidterm)}
                    className="motion-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-400 via-teal-500 to-blue-500 text-slate-950 font-bold text-xs sm:text-sm shadow-[0_10px_25px_-8px_rgba(20,184,166,0.65)] disabled:opacity-50"
                  >
                    <Flame className="w-4 h-4" />
                    {startingId === starterMidterm.id ? "Đang tạo phòng thi..." : "Làm ngay Đề Giữa Kỳ U1–U5"}
                  </button>
                )
              )}
              <Link
                href="/mistakes"
                className="motion-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs sm:text-sm font-semibold text-white"
              >
                <Target className="w-4 h-4 text-rose-300" />
                Sổ tay lỗi sai ({data.unlockStatus.unresolvedMistakes} tồn)
              </Link>
              <Link
                href="/guide"
                className="motion-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-sm font-semibold text-slate-200"
              >
                Lộ trình từng bước
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm">
              <p className="text-[11px] font-semibold text-teal-300 uppercase">Đề Sách Mở Sẵn</p>
              <p className="text-2xl font-extrabold mt-1">
                <AnimatedCounter value={textbookTemplates.length} suffix=" bộ" />
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">Midterm, Full, Booster</p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm">
              <p className="text-[11px] font-semibold text-sky-300 uppercase">Tổng Kho Đề</p>
              <p className="text-2xl font-extrabold mt-1">
                <AnimatedCounter value={data.templates.length} suffix=" đề" />
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">1,326 câu kiểm định</p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm">
              <p className="text-[11px] font-semibold text-amber-300 uppercase">Đã Hoàn Thành</p>
              <p className="text-2xl font-extrabold mt-1">
                <AnimatedCounter value={completedAttemptsCount} suffix=" lượt" />
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">Lưu thật trên máy chủ</p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm">
              <p className="text-[11px] font-semibold text-emerald-300 uppercase">Mastery Gate</p>
              <p className="text-2xl font-extrabold mt-1">
                <AnimatedCounter value={data.unlockStatus.unitsMastered} suffix="/10" />
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {data.unlockStatus.unlocked ? "Đã mở 5 Final Mock" : "Cần ≥90% mở Final"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Active Exam Resume Notice */}
      {data.activeAttempt && (
        <div className="p-4 rounded-2xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-amber-950 dark:text-amber-100">
                Bạn đang có phiên thi chưa nộp: {data.activeAttempt.title}
              </p>
              <p className="text-xs text-amber-800 dark:text-amber-300">
                Toàn bộ đáp án đã chọn, câu cắm cờ và đồng hồ đếm ngược vẫn được bảo toàn trên máy chủ.
              </p>
            </div>
          </div>
          <Link
            href={`/mock-tests/${data.activeAttempt.id}`}
            className="motion-btn px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-700"
          >
            Quay lại phòng thi ngay →
          </Link>
        </div>
      )}

      {/* Collapsible 3-Round Study Method Card */}
      <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-white dark:bg-[#131926] overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => setShowMethod((v) => !v)}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-blue-600 text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                Phương pháp luyện Ngân hàng Đề 3 Vòng để đạt điểm cao nhất (Tránh làm đề kiểu học vẹt)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Làm 1 đề chất lượng đúng 3 vòng ăn đứt làm vội 10 đề không sửa lỗi
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-300 shrink-0">
            {showMethod ? "Thu gọn" : "Xem hướng dẫn"}
            {showMethod ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {showMethod && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-slate-100 dark:border-slate-800"
            >
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {THREE_ROUND_METHOD.map((item) => (
                    <div
                      key={item.round}
                      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0e1422] p-4 space-y-2"
                    >
                      <span
                        className={`inline-block text-[11px] font-extrabold px-2.5 py-0.5 rounded-full text-white bg-gradient-to-r ${item.accent}`}
                      >
                        {item.round}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Quick Decision Selector: Which Exam First? */}
                <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/25 border border-teal-200/70 dark:border-teal-800/50 p-3.5 text-xs text-slate-700 dark:text-slate-300 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span className="font-bold text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" /> Thứ tự luyện đề khuyên dùng:
                  </span>
                  <span>
                    <strong>1.</strong> Giữa kỳ U1–U5 (<code className="font-mono">TB-MIDTERM</code>) →{" "}
                    <strong>2.</strong> Nửa sau U6–U10 (<code className="font-mono">TB-PROGRESS</code>) →{" "}
                    <strong>3.</strong> Full #1–#3 →{" "}
                    <strong>4.</strong> Chốt <code className="font-mono">Booster</code> &amp; <code className="font-mono">Săn Bẫy</code> →{" "}
                    <strong>5.</strong> Mở khóa 5 Final Mock!
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Magnetic Tab Bar */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white dark:bg-[#131926] border border-slate-200/90 dark:border-slate-800 shadow-sm">
        {tabs.map((item) => {
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                active ? "text-white" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="exam-bank-active-tab"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 shadow-sm"
                />
              )}
              <span className="relative z-10">{item.label}</span>
              <span
                className={`relative z-10 text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                  active
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                }`}
              >
                {item.count}
              </span>
              {item.badge && !active && (
                <span className="relative z-10 text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Sub-filter pills for the 10 Textbook Bank Exams */}
      {tab === "TEXTBOOK_BANK" && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["ALL", `Tất cả (${textbookTemplates.length})`],
                ["COMPREHENSIVE", "Đề Tổng Hợp Sách (5)"],
                ["BOOSTER_TRAPS", "Booster & Săn Bẫy (2)"],
                ["SKILLS", "Chuyên Sâu 3 Kỹ Năng (3)"],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setTbFilter(k)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  tbFilter === k
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-500"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131926] text-slate-600 dark:text-slate-400 hover:border-slate-300"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Mở sẵn 100% — chấm điểm thật, tự lưu Sổ tay lỗi sai &amp; tách biệt hoàn toàn với 5 Final Mock.
          </span>
        </div>
      )}

      {/* Mastery Gate Checklist shown cleanly inside FINAL_MOCK tab */}
      {tab === "FINAL_MOCK" && (
        <SpotlightCard hoverLift={false} className="p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              {data.unlockStatus.unlocked ? (
                <Unlock className="w-5 h-5 text-emerald-600" />
              ) : (
                <Lock className="w-5 h-5 text-rose-500" />
              )}
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Cổng Mastery Gate cho 5 Final Mock (
                {data.unlockStatus.unlocked ? "ĐÃ MỞ KHÓA" : "ĐANG KHÓA — BẢO VỆ BỘ ĐỀ CHƯA TỪNG GẶP"})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setTab("TEXTBOOK_BANK")}
              className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline"
            >
              Chưa mở khóa? Quay lại làm ngay 10 Đề Sách Top Notch 2 →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {data.unlockStatus.requirements.map((req) => (
              <div
                key={req.key}
                className={`p-3 rounded-xl border text-xs flex items-start justify-between gap-2 ${
                  req.met
                    ? "bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800"
                    : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700"
                }`}
              >
                <div className="flex items-start gap-2">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${req.met ? "text-emerald-600" : "text-slate-400"}`}
                  />
                  <span>{req.labelVi}</span>
                </div>
                <strong className="font-mono shrink-0">{req.current}</strong>
              </div>
            ))}
          </div>
        </SpotlightCard>
      )}

      {/* Main Content Area: History Table or Exam Cards */}
      {tab === "HISTORY" ? (
        <SpotlightCard hoverLift={false} className="p-6">
          <h3 className="text-base font-bold mb-4 flex items-center gap-2 text-slate-900 dark:text-white">
            <History className="w-4 h-4 text-teal-600" />
            Lịch sử tất cả bài thi đã làm ({data.attempts.length})
          </h3>
          {data.attempts.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Bạn chưa làm đề nào. Hãy bắt đầu Vòng 1 với bộ Đề Giữa Kỳ hoặc Đề Thực Chiến #1 ngay hôm nay!
              </p>
              <button
                type="button"
                onClick={() => setTab("TEXTBOOK_BANK")}
                className="motion-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700"
              >
                Xem 10 Đề Sách Top Notch 2 →
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-slate-500 border-b border-slate-200 dark:border-slate-800">
                    <th className="py-2.5 pr-3">Đề thi</th>
                    <th className="py-2.5 px-3">Loại</th>
                    <th className="py-2.5 px-3">Trạng thái</th>
                    <th className="py-2.5 px-3">Điểm</th>
                    <th className="py-2.5 px-3">Đúng / Sai / Trống</th>
                    <th className="py-2.5 pl-3 text-right">Hành động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {data.attempts.map((a) => (
                    <tr key={a.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                      <td className="py-3 pr-3 font-semibold text-slate-900 dark:text-slate-100">{a.title}</td>
                      <td className="py-3 px-3 text-xs font-mono text-slate-500">{a.examType}</td>
                      <td className="py-3 px-3 text-xs">{a.status}</td>
                      <td className="py-3 px-3 font-bold text-teal-600 dark:text-teal-400">
                        {a.totalScore !== null ? `${a.totalScore}%` : "Đang làm"}
                      </td>
                      <td className="py-3 px-3 text-xs">
                        {a.correctCount ?? "-"} / {a.wrongCount ?? "-"} / {a.unansweredCount ?? "-"}
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <Link
                          href={`/mock-tests/${a.id}`}
                          className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline"
                        >
                          {a.status === "IN_PROGRESS" ? "Tiếp tục thi →" : "Mổ xẻ & chữa bài →"}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SpotlightCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTemplates.map((tpl) => {
            const isTextbook = tpl.examType === "TEXTBOOK_BANK";
            const tbMeta = isTextbook ? getTextbookMeta(tpl) : null;
            const prevBest = bestScoreByTemplate.get(tpl.id);
            const passedBefore = prevBest !== undefined && prevBest.score >= tpl.passingScore;

            return (
              <SpotlightCard
                key={tpl.id}
                spotlightColor={tbMeta?.accentSpotlight || "rgba(37, 99, 235, 0.11)"}
                className="p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      {tbMeta ? (
                        <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${tbMeta.badgeClass}`}>
                          {tbMeta.badge}
                        </span>
                      ) : (
                        <span className="text-xs font-mono font-bold text-teal-700 dark:text-teal-400">
                          {tpl.code}
                        </span>
                      )}
                      {prevBest && (
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            passedBefore
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                              : "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                          }`}
                        >
                          <Award className="w-3 h-3" />
                          Cao nhất: {prevBest.score}% ({prevBest.count} lần)
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      <Clock className="w-3 h-3 inline mr-1" />
                      {tpl.durationMinutes}p • {tpl.totalQuestions} câu
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {tpl.title}
                    </h3>
                    {tbMeta && (
                      <p className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 mt-1 flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />
                        {tbMeta.bookRef}
                      </p>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tpl.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>
                      Mục tiêu đạt: <strong className="text-slate-700 dark:text-slate-200">≥{tpl.passingScore}%</strong>
                    </span>
                    <span>•</span>
                    <span>
                      Độ khó: <strong className="text-slate-700 dark:text-slate-200">{tpl.difficulty}/5</strong>
                    </span>
                    <span>•</span>
                    <span>
                      Nghe tối đa: <strong className="text-slate-700 dark:text-slate-200">{tpl.listeningMaxReplays} lượt</strong>
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  {tpl.locked ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                      <Lock className="w-4 h-4" />
                      Khóa — Cần Mastery Gate 90%
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <ShieldCheck className="w-4 h-4" />
                      Mở sẵn • Tự lưu Sổ lỗi sai
                    </span>
                  )}

                  <div className="flex items-center gap-2">
                    {prevBest && (
                      <Link
                        href={`/mock-tests/${prevBest.lastAttemptId}`}
                        className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        Xem bài cũ
                      </Link>
                    )}
                    <button
                      type="button"
                      disabled={tpl.locked || startingId === tpl.id}
                      onClick={() => handleStart(tpl)}
                      className="motion-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 text-white text-xs font-bold shadow-sm hover:brightness-110 disabled:opacity-40"
                    >
                      {prevBest ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                      {startingId === tpl.id
                        ? "Đang tạo đề..."
                        : prevBest
                        ? "Làm lại"
                        : "Bắt đầu làm đề"}
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      )}

      {/* Transparent Academic Notice */}
      <div className="p-3.5 rounded-2xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-800/60 text-xs text-sky-900 dark:text-sky-200 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-sky-600 dark:text-sky-400" />
        <p>
          <strong>Công bố minh bạch học thuật:</strong> Toàn bộ 10 bộ đề Ngân hàng Sách và 5 bộ Final Mock được biên soạn mới 100% bám sát chuẩn kiến thức giáo trình{" "}
          <em>Top Notch Level 2 – Third Edition (Units 1–10)</em> kèm chỉ mục trang sách, sử dụng âm thanh TTS mô phỏng có nhãn minh bạch — không sao chép đề thi chính thức của Đại học FPT hay Pearson và tách biệt hoàn toàn giữa kho luyện đề với 5 bộ Final Mock.
        </p>
      </div>
    </div>
  );
}
