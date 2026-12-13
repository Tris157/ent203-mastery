"use client";

import React, { useEffect, useState } from "react";
import { BookOpen, CheckCircle2, AlertTriangle, Lightbulb, Sparkles } from "lucide-react";
import {
  Card,
  EmptyState,
  ErrorState,
  InteractiveQuestionCard,
  LoadingState,
  PageHeader,
  PracticeQuestionItem,
  ProvenanceBadge,
} from "@/components/ui/SharedUI";

interface GrammarTopicItem {
  id: string;
  code: string;
  unitId: number;
  title: string;
  vietnameseTitle: string;
  isBooster: boolean;
  difficulty: number;
  concept: string;
  formula: string;
  usages: string[];
  signals: string[];
  examRecognition: string[];
  affirmativeForm: string;
  negativeForm: string;
  questionForm: string;
  specialCases: string[];
  memoryTips: string[];
  vietnameseTraps: string[];
  examples: Array<{
    en: string;
    vi: string;
    difficulty: string;
    components: Array<{ part: string; role: string; note: string }>;
  }>;
  sourceDoc: string;
  sourcePage: string;
  sourceType: string;
}

const GRAMMAR_TYPES = [
  { id: "ALL", label: "Tất cả 8 dạng" },
  { id: "MCQ", label: "Multiple Choice" },
  { id: "FILL_BLANK", label: "Fill in Blanks" },
  { id: "ERROR_CORRECTION", label: "Error Correction" },
  { id: "TRANSFORMATION", label: "Transformation" },
  { id: "ORDERING", label: "Sentence Ordering" },
  { id: "CONJUGATION", label: "Verb Conjugation" },
  { id: "COMPLETION", label: "Sentence Completion" },
  { id: "VI_TO_EN", label: "Dịch Việt → Anh" },
];

export default function GrammarAcademyPage() {
  const [unitFilter, setUnitFilter] = useState<string>("all");
  const [qType, setQType] = useState<string>("ALL");
  const [mode, setMode] = useState<"THEORY" | "PRACTICE">("THEORY");
  const [topics, setTopics] = useState<GrammarTopicItem[]>([]);
  const [questions, setQuestions] = useState<PracticeQuestionItem[]>([]);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async (u = unitFilter, qt = qType) => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams();
      if (u !== "all") qs.set("unitId", u);
      if (qt !== "ALL") qs.set("questionType", qt);
      const res = await fetch(`/api/grammar?${qs.toString()}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải Grammar Academy");
      setTopics(json.topics || []);
      setQuestions(json.questions || []);
      setQIdx(0);
      if (json.topics?.length > 0) {
        setSelectedTopicId((prev) =>
          json.topics.some((t: GrammarTopicItem) => t.id === prev) ? prev : json.topics[0].id
        );
      } else {
        setSelectedTopicId(null);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi kết nối");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const initialUnit = sp.get("unitId") || "all";
    setUnitFilter(initialUnit);
    load(initialUnit, "ALL");
  }, []);

  const activeTopic = topics.find((t) => t.id === selectedTopicId) || topics[0];

  return (
    <div className="space-y-6">
      <PageHeader
        badge="MODULE V • HỌC NGỮ PHÁP TỪ MẤT GỐC"
        title="Grammar Academy — Ngữ pháp ENT203 Unit 1–10"
        subtitle="Toàn bộ 21 chuyên đề ngữ pháp Top Notch 2 (Core & Grammar Boosters) đã kiểm định sửa lỗi Studocu, phân tích từng thành phần câu và 320 câu luyện tập 8 định dạng."
        actions={
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMode("THEORY")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                mode === "THEORY"
                  ? "bg-indigo-600 text-white"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
              }`}
            >
              Lý thuyết & Phân tích câu
            </button>
            <button
              type="button"
              onClick={() => setMode("PRACTICE")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                mode === "PRACTICE"
                  ? "bg-indigo-600 text-white"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
              }`}
            >
              Luyện bài tập 8 dạng ({questions.length})
            </button>
          </div>
        }
      />

      {/* Filter Bar */}
      <Card className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setUnitFilter("all");
              load("all", qType);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
              unitFilter === "all" ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800"
            }`}
          >
            Tất cả 10 Unit
          </button>
          {Array.from({ length: 10 }, (_, i) => String(i + 1)).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => {
                setUnitFilter(u);
                load(u, qType);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                unitFilter === u ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800"
              }`}
            >
              U{u}
            </button>
          ))}
        </div>

        {mode === "PRACTICE" && (
          <select
            aria-label="Lọc dạng bài tập ngữ pháp"
            value={qType}
            onChange={(e) => {
              setQType(e.target.value);
              load(unitFilter, e.target.value);
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium"
          >
            {GRAMMAR_TYPES.map((gt) => (
              <option key={gt.id} value={gt.id}>
                {gt.label}
              </option>
            ))}
          </select>
        )}
      </Card>

      {loading ? (
        <LoadingState message="Đang tải chuyên đề và ngân hàng câu hỏi ngữ pháp..." />
      ) : error ? (
        <ErrorState message={error} onRetry={() => load()} />
      ) : mode === "THEORY" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Topic Selector */}
          <div className="lg:col-span-4 space-y-2 max-h-[75vh] overflow-y-auto pr-1">
            {topics.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTopicId(t.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition ${
                  activeTopic?.id === t.id
                    ? "border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/50"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    Unit {t.unitId} • {t.code}
                  </span>
                  {t.isBooster && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      Booster
                    </span>
                  )}
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">{t.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{t.vietnameseTitle}</p>
              </button>
            ))}
          </div>

          {/* Full Structured Grammar Lesson */}
          <div className="lg:col-span-8">
            {activeTopic ? (
              <Card className="p-6 space-y-6">
                <div className="flex items-start justify-between gap-3 flex-wrap border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <p className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      Unit {activeTopic.unitId} • {activeTopic.code} • Độ khó {activeTopic.difficulty}/5
                    </p>
                    <h2 className="text-xl font-bold mt-0.5">{activeTopic.title}</h2>
                    <p className="text-sm text-slate-500">{activeTopic.vietnameseTitle}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <ProvenanceBadge sourceType={activeTopic.sourceType} />
                    <span className="text-[11px] text-slate-400">
                      {activeTopic.sourceDoc} ({activeTopic.sourcePage})
                    </span>
                  </div>
                </div>

                {/* Concept & Formula */}
                <section className="space-y-3">
                  <h3 className="text-sm font-bold flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    A. Khái niệm & Công thức cốt lõi
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{activeTopic.concept}</p>
                  <div className="p-4 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-2 text-xs font-mono">
                    <p className="text-sm font-bold text-indigo-800 dark:text-indigo-300">
                      Công thức tổng: {activeTopic.formula}
                    </p>
                    <p><strong>Khẳng định (+):</strong> {activeTopic.affirmativeForm}</p>
                    <p><strong>Phủ định (-):</strong> {activeTopic.negativeForm}</p>
                    <p><strong>Nghi vấn (?):</strong> {activeTopic.questionForm}</p>
                  </div>
                </section>

                {/* Usages, Signals, Exam Recognition */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
                    <h4 className="text-xs font-bold uppercase text-slate-600 dark:text-slate-300">Khi nào sử dụng?</h4>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {activeTopic.usages.map((u) => (
                        <li key={u} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>{u}</span>
                        </li>
                      ))}
                    </ul>
                    <h4 className="text-xs font-bold uppercase text-slate-600 dark:text-slate-300 pt-2">Dấu hiệu nhận biết</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {activeTopic.signals.map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
                    <h4 className="text-xs font-bold uppercase text-slate-600 dark:text-slate-300">Cách nhận diện trong đề thi</h4>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {activeTopic.examRecognition.map((e) => (
                        <li key={e}>• {e}</li>
                      ))}
                    </ul>
                    <h4 className="text-xs font-bold uppercase text-slate-600 dark:text-slate-300 pt-2">Trường hợp đặc biệt</h4>
                    <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {activeTopic.specialCases.map((sc) => (
                        <li key={sc}>• {sc}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Traps & Memory Tips */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-800 space-y-1.5 text-xs">
                    <h4 className="font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      Lỗi người Việt thường mắc
                    </h4>
                    {activeTopic.vietnameseTraps.map((tr) => (
                      <p key={tr} className="text-rose-900 dark:text-rose-200">• {tr}</p>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800 space-y-1.5 text-xs">
                    <h4 className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4" />
                      Mẹo ghi nhớ nhanh
                    </h4>
                    {activeTopic.memoryTips.map((mt) => (
                      <p key={mt} className="text-amber-900 dark:text-amber-200">• {mt}</p>
                    ))}
                  </div>
                </div>

                {/* Section B: >=5 Component-Analyzed Examples */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold">
                      B. {activeTopic.examples.length} Ví dụ từ Dễ → Khó (Phân tích từng thành phần câu)
                    </h3>
                    <button
                      type="button"
                      onClick={() => setMode("PRACTICE")}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Thực hành ngay
                    </button>
                  </div>
                  <div className="space-y-3">
                    {activeTopic.examples.map((ex, i) => (
                      <div key={i} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-semibold text-sm text-slate-900 dark:text-white">
                            {i + 1}. {ex.en}
                          </p>
                          <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {ex.difficulty}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 italic">{ex.vi}</p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {ex.components.map((c, ci) => (
                            <span
                              key={ci}
                              className="text-[11px] px-2 py-1 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/50 border border-indigo-200/70 dark:border-indigo-800"
                            >
                              <strong className="text-indigo-700 dark:text-indigo-300">{c.part}</strong> ({c.role}): {c.note}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </Card>
            ) : (
              <EmptyState title="Chưa chọn chuyên đề" description="Hãy chọn một chuyên đề ngữ pháp ở cột bên trái." />
            )}
          </div>
        </div>
      ) : questions.length === 0 ? (
        <EmptyState
          title="Không có câu hỏi khớp bộ lọc"
          description="Thử chọn 'Tất cả 8 dạng' hoặc chuyển sang Unit khác để tiếp tục luyện tập."
        />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">
              Bài tập {qIdx + 1} / {questions.length} — Chấm thông minh 8 bước & tự lưu lỗi vào Sổ tay lỗi sai
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={qIdx === 0}
                onClick={() => setQIdx((i) => Math.max(0, i - 1))}
                className="px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
              >
                Câu trước
              </button>
              <button
                type="button"
                disabled={qIdx >= questions.length - 1}
                onClick={() => setQIdx((i) => Math.min(questions.length - 1, i + 1))}
                className="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold disabled:opacity-40"
              >
                Câu tiếp theo
              </button>
            </div>
          </div>
          <InteractiveQuestionCard question={questions[qIdx]} />
        </div>
      )}
    </div>
  );
}
