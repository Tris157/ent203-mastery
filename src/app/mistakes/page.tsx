"use client";

import React, { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Wrench, RotateCcw } from "lucide-react";
import {
  Card,
  EmptyState,
  ErrorState,
  InteractiveQuestionCard,
  LoadingState,
  PageHeader,
  PracticeQuestionItem,
} from "@/components/ui/SharedUI";

interface MistakeRow {
  id: string;
  questionCode: string;
  questionPrompt: string;
  unitId: number;
  skill: string;
  topic: string;
  formulaRef: string | null;
  errorCategory: string;
  userWrongAnswer: string;
  correctAnswer: string;
  reasonVi: string;
  mistakeCount: number;
  retestCorrectCount: number;
  resolved: boolean;
  lastOccurredAt: string;
  lastReviewedAt: string | null;
}

interface FixSessionItem {
  targetMistakeId: string;
  targetTopic: string;
  retestProgress: number;
  question: PracticeQuestionItem;
}

const CATEGORIES = [
  { id: "ALL", label: "Tất cả 9 nhóm lỗi" },
  { id: "VERB_CONJUGATION", label: "Sai chia động từ" },
  { id: "TENSE", label: "Sai thì" },
  { id: "PREPOSITION", label: "Sai giới từ" },
  { id: "STRUCTURE", label: "Sai cấu trúc" },
  { id: "VOCABULARY", label: "Sai từ vựng" },
  { id: "READING", label: "Sai đọc hiểu" },
  { id: "LISTENING", label: "Sai nghe hiểu" },
  { id: "SPELLING", label: "Sai chính tả" },
  { id: "SPEAKING", label: "Sai Speaking" },
];

export default function MistakeBookPage() {
  const [category, setCategory] = useState("ALL");
  const [status, setStatus] = useState<"UNRESOLVED" | "RESOLVED" | "ALL">("UNRESOLVED");
  const [mistakes, setMistakes] = useState<MistakeRow[]>([]);
  const [stats, setStats] = useState<{ total: number; unresolved: number; resolved: number; byCategory: Record<string, number> }>({
    total: 0,
    unresolved: 0,
    resolved: 0,
    byCategory: {},
  });
  const [fixSession, setFixSession] = useState<FixSessionItem[] | null>(null);
  const [fixIdx, setFixIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async (cat = category, st = status) => {
    setLoading(true);
    setError(null);
    try {
      const sp = new URLSearchParams({ category: cat, status: st });
      const res = await fetch(`/api/mistakes?${sp.toString()}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải Sổ tay lỗi sai");
      setMistakes(json.mistakes || []);
      setStats(json.stats || { total: 0, unresolved: 0, resolved: 0, byCategory: {} });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi kết nối");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load("ALL", "UNRESOLVED");
  }, []);

  const startFixMyWeaknesses = async () => {
    const res = await fetch("/api/mistakes?status=UNRESOLVED&mode=fix-session");
    const json = await res.json();
    if (!res.ok) {
      alert(json.error || "Không thể tạo phiên sửa lỗi.");
      return;
    }
    if (!json.fixSessionQuestions || json.fixSessionQuestions.length === 0) {
      alert("Chưa có lỗi chưa khắc phục nào để luyện lại!");
      return;
    }
    setFixSession(json.fixSessionQuestions);
    setFixIdx(0);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge="MODULE XII • TỰ ĐỘNG GHI LỖI & RETEST CÂU MỚI"
        title="Mistake Book — Sổ tay Lỗi sai & Fix My Weaknesses"
        subtitle="Mọi câu làm sai đều tự động lưu vào đây theo 9 nhóm lỗi. Một lỗi CHỈ chuyển sang trạng thái 'Đã khắc phục' sau khi bạn trả lời đúng ít nhất 2 câu hỏi tương đương KHÁC NHAU!"
        actions={
          stats.unresolved > 0 && (
            <button
              type="button"
              onClick={startFixMyWeaknesses}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 shadow-sm"
            >
              <Wrench className="w-4 h-4" />
              Fix My Weaknesses ({stats.unresolved} lỗi tồn)
            </button>
          )
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 text-center">
          <p className="text-xs text-slate-500">Tổng lỗi đã ghi nhận</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-slate-500">Chưa khắc phục</p>
          <p className="text-2xl font-bold text-rose-600">{stats.unresolved}</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-slate-500">Đã khắc phục (≥2 câu mới)</p>
          <p className="text-2xl font-bold text-emerald-600">{stats.resolved}</p>
        </Card>
      </div>

      {/* Fix My Weaknesses Interactive Retest Runner */}
      {fixSession && fixSession.length > 0 && (
        <Card className="p-6 border-2 border-rose-300 dark:border-rose-800 bg-rose-50/30 dark:bg-rose-950/20 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="text-xs font-bold uppercase text-rose-600">
                FIX MY WEAKNESSES — CÂU TƯƠNG ĐƯƠNG MỚI ({fixIdx + 1}/{fixSession.length})
              </span>
              <h2 className="text-base font-bold">
                Đang sửa chuyên đề: {fixSession[fixIdx].targetTopic} (Tiến độ vượt qua: {fixSession[fixIdx].retestProgress}/2 câu khác nhau)
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={fixIdx >= fixSession.length - 1}
                onClick={() => setFixIdx((i) => i + 1)}
                className="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold disabled:opacity-40"
              >
                Câu sửa lỗi tiếp theo
              </button>
              <button
                type="button"
                onClick={() => {
                  setFixSession(null);
                  load();
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Đóng phiên sửa lỗi
              </button>
            </div>
          </div>

          <InteractiveQuestionCard
            question={fixSession[fixIdx].question}
            mode="FIX_WEAKNESS"
            targetMistakeId={fixSession[fixIdx].targetMistakeId}
            onAnswered={() => load()}
          />
        </Card>
      )}

      {/* Filter Bar */}
      <Card className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCategory(c.id);
                load(c.id, status);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                category === c.id ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800"
              }`}
            >
              {c.label}
              {c.id !== "ALL" && stats.byCategory[c.id] ? ` (${stats.byCategory[c.id]})` : ""}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          {(
            [
              ["UNRESOLVED", "Chưa khắc phục"],
              ["RESOLVED", "Đã khắc phục"],
              ["ALL", "Tất cả"],
            ] as const
          ).map(([st, lbl]) => (
            <button
              key={st}
              type="button"
              onClick={() => {
                setStatus(st);
                load(category, st);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                status === st ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "border-slate-200 dark:border-slate-700"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </Card>

      {loading ? (
        <LoadingState message="Đang tải Sổ tay lỗi sai..." />
      ) : error ? (
        <ErrorState message={error} onRetry={() => load()} />
      ) : mistakes.length === 0 ? (
        <EmptyState
          title="Sổ tay lỗi sai đang sạch theo bộ lọc hiện tại!"
          description="Khi bạn làm sai bất kỳ câu hỏi nào ở Grammar, Vocabulary, Reading, Listening hay Mock Test, hệ thống sẽ tự động ghi lại tại đây cùng công thức và nút Fix My Weaknesses."
        />
      ) : (
        <div className="space-y-3">
          {mistakes.map((m) => (
            <Card key={m.id} className="p-5 space-y-2.5">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                    Unit {m.unitId} • {m.questionCode}
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300">
                    {m.errorCategory}
                  </span>
                  <span className="text-xs text-slate-500">Chuyên đề: {m.topic}</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-rose-600">Sai {m.mistakeCount} lần</span>
                  {m.resolved ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Đã khắc phục (2/2)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">
                      <AlertTriangle className="w-3.5 h-3.5" /> Retest: {m.retestCorrectCount}/2 câu mới
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm font-semibold text-slate-900 dark:text-white">{m.questionPrompt}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800">
                  <span className="text-slate-500 block">Đáp án sai gần nhất:</span>
                  <strong className="text-rose-700 dark:text-rose-300">{m.userWrongAnswer}</strong>
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                  <span className="text-slate-500 block">Đáp án đúng:</span>
                  <strong className="text-emerald-700 dark:text-emerald-300">{m.correctAnswer}</strong>
                </div>
              </div>

              <p className="text-xs text-slate-700 dark:text-slate-300">
                <strong>Nguyên nhân & Giải thích:</strong> {m.reasonVi}
                {m.formulaRef && (
                  <>
                    {" "}
                    — <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono">{m.formulaRef}</code>
                  </>
                )}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
