"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  Loader2,
  RotateCcw,
  Sparkles,
  BookOpen,
} from "lucide-react";

export function PageHeader({
  title,
  subtitle,
  badge,
  actions,
}: {
  title: string;
  subtitle: string;
  badge?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="space-y-1.5 min-w-0">
        {badge && (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200/80 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500" aria-hidden="true" />
            {badge}
          </span>
        )}
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          {title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
      {actions && <div className="flex items-center gap-2.5 shrink-0 flex-wrap">{actions}</div>}
    </div>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#131926] shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] ${className}`}
    >
      {children}
    </div>
  );
}

export function ProvenanceBadge({ sourceType }: { sourceType: string }) {
  const styles: Record<string, { label: string; cls: string }> = {
    SOURCE_DOCUMENT: {
      label: "Tài liệu gốc đã kiểm định",
      cls: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30",
    },
    CORRECTED_FROM_SOURCE: {
      label: "Đã sửa lỗi từ tài liệu gốc",
      cls: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30",
    },
    AI_AUTHORED: {
      label: "Luyện tập bổ sung do AI biên soạn",
      cls: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    },
    EXTERNAL_REFERENCE: {
      label: "Đối chiếu chuẩn quốc tế",
      cls: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30",
    },
  };
  const info = styles[sourceType] || styles.AI_AUTHORED;
  return (
    <span className={`inline-flex items-center text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${info.cls}`}>
      {info.label}
    </span>
  );
}

export function MasteryStatusBadge({ status, score }: { status: string; score?: number }) {
  const map: Record<string, { label: string; dot: string; pill: string; pulse?: boolean }> = {
    MASTERED: {
      label: "Đạt Mastery",
      dot: "bg-emerald-500",
      pill: "bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30",
    },
    IN_PROGRESS: {
      label: "Đang học",
      dot: "bg-teal-500",
      pill: "bg-teal-50 text-teal-700 border-teal-200/80 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30",
      pulse: true,
    },
    NEEDS_RETEST: {
      label: "Cần sửa lỗi",
      dot: "bg-amber-500",
      pill: "bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30",
      pulse: true,
    },
    LOCKED: {
      label: "Chưa mở khóa",
      dot: "bg-slate-400 dark:bg-slate-500",
      pill: "bg-slate-100 text-slate-600 border-slate-200/80 dark:bg-slate-800/80 dark:text-slate-400 dark:border-slate-700",
    },
  };
  const cfg = map[status] || map.IN_PROGRESS;
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border tabular-nums ${cfg.pill}`}
    >
      <span className="relative inline-flex w-1.5 h-1.5 shrink-0" aria-hidden="true">
        {cfg.pulse && <span className={`motion-ping-ring absolute inset-0 rounded-full ${cfg.dot}`} />}
        <span className={`relative inline-flex w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      </span>
      <span>{cfg.label}</span>
      {typeof score === "number" && <span>· {score}%</span>}
    </span>
  );
}

export function LoadingState({ message = "Đang tải dữ liệu ENT203..." }: { message?: string }) {
  return (
    <div className="space-y-5 py-4" role="status" aria-live="polite" aria-busy="true">
      <div className="motion-shimmer h-44 w-full rounded-2xl" />
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[1, 2, 3, 4, 5].map((k) => (
          <div
            key={k}
            className="h-28 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131926] p-4 space-y-3"
          >
            <div className="motion-shimmer h-8 w-8 rounded-xl" />
            <div className="motion-shimmer h-3.5 w-20 rounded" />
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
        <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-600 dark:text-teal-400" />
        {message}
      </p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="motion-panel-in rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-[#0e1422] px-6 py-10 text-center">
      <div className="w-11 h-11 mx-auto mb-3 rounded-xl bg-white dark:bg-[#131926] border border-slate-200 dark:border-slate-800 flex items-center justify-center text-teal-600 dark:text-teal-400 shadow-xs">
        <BookOpen className="w-5 h-5" />
      </div>
      <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
        {description}
      </p>
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <Card className="motion-panel-in p-5 border-rose-200 dark:border-rose-900/70 bg-rose-50/60 dark:bg-rose-950/20">
      <div className="flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="text-sm font-bold text-rose-900 dark:text-rose-200">Không thể tải dữ liệu</h3>
          <p className="text-sm text-rose-700 dark:text-rose-300 mt-0.5">{message}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="motion-btn mt-3 inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-rose-600 text-white hover:bg-rose-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Thử lại
            </button>
          )}
        </div>
      </div>
    </Card>
  );
}

export interface PracticeQuestionItem {
  id: string;
  code: string;
  unitId: number;
  skill: string;
  questionType: string;
  prompt: string;
  options: string[] | null;
  difficulty: number;
  sourceType?: string;
}

export interface FeedbackPayload {
  questionId: string;
  questionCode: string;
  isCorrect: boolean;
  userAnswer: string;
  correctAnswer: string;
  whyWrongVi: string | null;
  explanationVi: string;
  formulaRef: string | null;
  componentAnalysisVi: string | null;
  distractorAnalysisVi: string | null;
  evidenceQuote: string | null;
  mistakeSaved: boolean;
  mistakeResolvedNow: boolean;
  similarRetryQuestion: PracticeQuestionItem | null;
}

export function InteractiveQuestionCard({
  question,
  mode = "PRACTICE",
  targetMistakeId,
  onAnswered,
}: {
  question: PracticeQuestionItem;
  mode?: "PRACTICE" | "RETEST" | "FIX_WEAKNESS";
  targetMistakeId?: string;
  onAnswered?: (fb: FeedbackPayload) => void;
}) {
  const [activeQ, setActiveQ] = useState<PracticeQuestionItem>(question);
  const [answer, setAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackPayload | null>(null);
  const [err, setErr] = useState<string | null>(null);

  React.useEffect(() => {
    setActiveQ(question);
    setAnswer("");
    setFeedback(null);
    setErr(null);
  }, [question]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!answer.trim()) return;
    setSubmitting(true);
    setErr(null);
    try {
      const res = await fetch("/api/practice/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: activeQ.id,
          submittedText: answer,
          mode,
          targetMistakeId,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Chấm bài thất bại");
      setFeedback(data.feedback);
      onAnswered?.(data.feedback);
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : "Lỗi kết nối máy chủ");
    } finally {
      setSubmitting(false);
    }
  };

  const loadSimilarRetry = () => {
    if (!feedback?.similarRetryQuestion) return;
    setActiveQ(feedback.similarRetryQuestion);
    setAnswer("");
    setFeedback(null);
    setErr(null);
  };

  const hasOptions = Array.isArray(activeQ.options) && activeQ.options.length > 0;

  return (
    <motion.div
      key={activeQ.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              {activeQ.code}
            </span>
            <span>Unit {activeQ.unitId}</span>
            <span>·</span>
            <span>{activeQ.questionType}</span>
            <span>·</span>
            <span className="tabular-nums">Mức {activeQ.difficulty}/5</span>
          </div>
          {activeQ.sourceType && <ProvenanceBadge sourceType={activeQ.sourceType} />}
        </div>

        <p className="text-[16px] font-semibold text-slate-900 dark:text-white leading-relaxed mb-5 max-w-[70ch]">
          {activeQ.prompt}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {hasOptions ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeQ.options!.map((opt, idx) => {
                const selected = answer === opt;
                const letter = String.fromCharCode(65 + idx);
                return (
                  <motion.button
                    key={opt}
                    type="button"
                    disabled={Boolean(feedback)}
                    whileHover={!feedback ? { y: -2 } : undefined}
                    whileTap={!feedback ? { scale: 0.985 } : undefined}
                    onClick={() => setAnswer(opt)}
                    className={`text-left px-4 py-3.5 rounded-xl border text-sm transition-colors flex items-start gap-3 ${
                      selected
                        ? "border-teal-600 bg-teal-50/80 text-teal-950 dark:border-teal-400 dark:bg-teal-500/15 dark:text-teal-100 font-semibold shadow-[0_4px_14px_-6px_rgba(13,148,136,0.45)]"
                        : "border-slate-200 dark:border-slate-800 hover:border-teal-400/80 dark:hover:border-teal-500/60 bg-white dark:bg-[#0e1422] text-slate-800 dark:text-slate-200"
                    } ${feedback ? "opacity-80 cursor-default" : ""}`}
                  >
                    <span
                      className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        selected
                          ? "bg-gradient-to-br from-teal-600 to-blue-600 text-white"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="leading-snug">{opt}</span>
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <input
              type="text"
              value={answer}
              disabled={Boolean(feedback)}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Nhập đáp án chính xác của bạn..."
              className="w-full px-4 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0e1422] text-sm text-slate-900 dark:text-white focus:border-teal-600 transition-colors"
            />
          )}

          {err && <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">{err}</p>}

          {!feedback && (
            <button
              type="submit"
              disabled={!answer.trim() || submitting}
              className="motion-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 text-white text-sm font-semibold hover:brightness-110 shadow-[0_6px_16px_-6px_rgba(13,148,136,0.6)] disabled:opacity-45"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              Chấm đáp án
            </button>
          )}
        </form>

        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 340, damping: 28 }}
              aria-live="polite"
              className={`mt-6 rounded-2xl p-5 border space-y-4 ${
                feedback.isCorrect
                  ? "bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800/70"
                  : "bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-800/70"
              }`}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  {feedback.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                  )}
                  <span
                    className={`text-sm font-bold ${
                      feedback.isCorrect
                        ? "text-emerald-800 dark:text-emerald-300"
                        : "text-rose-800 dark:text-rose-300"
                    }`}
                  >
                    {feedback.isCorrect ? "Chính xác!" : "Chưa chính xác — Xem phân tích lỗi"}
                  </span>
                </div>
                {feedback.mistakeSaved && (
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-200">
                    Đã lưu vào Sổ tay lỗi sai
                  </span>
                )}
                {feedback.mistakeResolvedNow && (
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200">
                    Đã khắc phục lỗi (đúng ≥2 câu tương đương)
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-1">
                <div className="p-3 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700">
                  <span className="text-xs text-slate-500 block">Câu trả lời của bạn</span>
                  <strong className="text-slate-900 dark:text-white">{feedback.userAnswer || "(Bỏ trống)"}</strong>
                </div>
                <div className="p-3 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-emerald-200 dark:border-emerald-800">
                  <span className="text-xs text-slate-500 block">Đáp án chuẩn kiểm định</span>
                  <strong className="text-emerald-700 dark:text-emerald-300">{feedback.correctAnswer}</strong>
                </div>
              </div>

              <div className="text-sm text-slate-800 dark:text-slate-200 space-y-2 pt-2 max-w-[70ch] leading-relaxed">
                <p>
                  <strong className="font-semibold">Giải thích:</strong> {feedback.explanationVi}
                </p>
                {feedback.formulaRef && (
                  <p>
                    <strong className="font-semibold">Công thức:</strong>{" "}
                    <code className="px-2 py-0.5 rounded-md bg-slate-200/80 dark:bg-slate-800 text-xs font-mono">
                      {feedback.formulaRef}
                    </code>
                  </p>
                )}
                {feedback.componentAnalysisVi && (
                  <p>
                    <strong className="font-semibold">Phân tích câu:</strong> {feedback.componentAnalysisVi}
                  </p>
                )}
                {feedback.distractorAnalysisVi && (
                  <p>
                    <strong className="font-semibold">Loại trừ phương án khác:</strong> {feedback.distractorAnalysisVi}
                  </p>
                )}
                {feedback.evidenceQuote && (
                  <p className="text-xs italic text-slate-600 dark:text-slate-400">
                    Dẫn chứng nguồn: {feedback.evidenceQuote}
                  </p>
                )}
              </div>

              {!feedback.isCorrect && feedback.similarRetryQuestion && (
                <div className="pt-3 border-t border-rose-200/70 dark:border-rose-800/50 flex items-center justify-between gap-3 flex-wrap">
                  <p className="text-xs font-medium text-rose-800 dark:text-rose-200">
                    Kiểm tra lại ngay bằng câu tương đương mới ({feedback.similarRetryQuestion.code})
                  </p>
                  <button
                    type="button"
                    onClick={loadSimilarRetry}
                    className="motion-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 text-white text-xs font-semibold hover:brightness-110"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Làm câu kiểm tra lại ngay
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}
