"use client";

import React, { useEffect, useState } from "react";
import { BookOpen, Clock, CheckCircle2, XCircle, Lightbulb, ShieldAlert } from "lucide-react";
import {
  Card,
  ErrorState,
  LoadingState,
  PageHeader,
  ProvenanceBadge,
} from "@/components/ui/SharedUI";

interface ReadingPassageItem {
  id: string;
  code: string;
  unitId: number;
  title: string;
  topic: string;
  difficulty: number;
  estimatedMinutes: number;
  sourceDoc: string;
  sourcePage: string;
  sourceType: string;
  isPersonalStudyOnly: boolean;
  readingStrategyVi: string | null;
  glossary: Array<{ term: string; ipa: string; vi: string; note: string }>;
  paragraphs: Array<{ id: string; en: string; vi: string | null; keywords: string[] }>;
  questions: Array<{
    id: string;
    code: string;
    questionType: string;
    prompt: string;
    options: string[] | null;
    difficulty: number;
    hintVi: string | null;
  }>;
}

interface GradedReadingResult {
  passageId: string;
  correctCount: number;
  totalQuestions: number;
  scorePercent: number;
  results: Array<{
    questionId: string;
    questionCode: string;
    isCorrect: boolean;
    userAnswer: string;
    correctAnswer: string;
    explanationVi: string;
    evidenceQuote: string | null;
  }>;
  fullParagraphs: Array<{ id: string; en: string; vi: string }>;
}

export default function ReadingLabPage() {
  const [mode, setMode] = useState<"GUIDED" | "PRACTICE" | "EXAM">("GUIDED");
  const [unitFilter, setUnitFilter] = useState("all");
  const [passages, setPassages] = useState<ReadingPassageItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [graded, setGraded] = useState<GradedReadingResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async (m = mode, u = unitFilter) => {
    setLoading(true);
    setError(null);
    setGraded(null);
    setAnswers({});
    setRevealedHints({});
    try {
      const sp = new URLSearchParams({ mode: m });
      if (u !== "all") sp.set("unitId", u);
      const res = await fetch(`/api/reading?${sp.toString()}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải Reading Lab");
      const list = json.passages || [];
      setPassages(list);
      if (list.length > 0) {
        setSelectedId((prev) => (list.some((p: ReadingPassageItem) => p.id === prev) ? prev : list[0].id));
        setSecondsLeft((list[0].estimatedMinutes || 10) * 60);
      } else {
        setSelectedId(null);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi kết nối");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const u = sp.get("unitId") || "all";
    setUnitFilter(u);
    load("GUIDED", u);
  }, []);

  const active = passages.find((p) => p.id === selectedId) || passages[0];

  // Exam countdown timer
  useEffect(() => {
    if (mode !== "EXAM" || !active || graded) return;
    setSecondsLeft((active.estimatedMinutes || 10) * 60);
  }, [mode, active?.id]);

  useEffect(() => {
    if (mode !== "EXAM" || !active || graded) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          handleSubmit();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [mode, active?.id, graded]);

  const handleSubmit = async () => {
    if (!active || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/reading", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          passageId: active.id,
          answers,
          timeSpentSec: Math.max(30, (active.estimatedMinutes || 10) * 60 - secondsLeft),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi chấm bài đọc");
      setGraded(json);
    } catch (e) {
      alert(e instanceof Error ? e.message : "Lỗi nộp bài đọc");
    } finally {
      setSubmitting(false);
    }
  };

  const fmtTime = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

  return (
    <div className="space-y-6">
      <PageHeader
        badge="MODULE VII • 30 BÀI ĐỌC (20 ENT203 ĐÃ KIỂM ĐỊNH + 10 BÀI MỚI)"
        title="Reading Lab — Đọc hiểu 3 Chế độ"
        subtitle="Rèn kỹ năng Skimming, Scanning, Main Idea, Detail, Inference, TFNG, Matching và Vocabulary in Context với dẫn chứng chính xác từng câu/đoạn sau khi nộp bài."
        actions={
          <div className="flex gap-1.5 flex-wrap">
            {(
              [
                ["GUIDED", "1. Guided (Dịch & Từ khóa)"],
                ["PRACTICE", "2. Practice (Gợi ý)"],
                ["EXAM", "3. Exam (Đồng hồ, Khóa dịch)"],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setMode(k);
                  load(k, unitFilter);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  mode === k
                    ? k === "EXAM"
                      ? "bg-rose-600 text-white"
                      : "bg-indigo-600 text-white"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        }
      />

      {/* Unit Filter */}
      <Card className="p-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => { setUnitFilter("all"); load(mode, "all"); }}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${unitFilter === "all" ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800"}`}
          >
            Tất cả 30 bài
          </button>
          {Array.from({ length: 10 }, (_, i) => String(i + 1)).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => { setUnitFilter(u); load(mode, u); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${unitFilter === u ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800"}`}
            >
              U{u}
            </button>
          ))}
        </div>
        {mode === "EXAM" && !graded && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 font-mono text-xs font-bold">
            <Clock className="w-4 h-4" />
            Còn lại: {fmtTime(secondsLeft)}
          </div>
        )}
      </Card>

      {loading ? (
        <LoadingState message="Đang tải bài đọc hiểu ENT203..." />
      ) : error ? (
        <ErrorState message={error} onRetry={() => load()} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Passage List */}
          <div className="lg:col-span-3 space-y-2 max-h-[80vh] overflow-y-auto pr-1">
            {passages.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSelectedId(p.id);
                  setAnswers({});
                  setGraded(null);
                  setRevealedHints({});
                }}
                className={`w-full text-left p-3 rounded-xl border transition ${
                  active?.id === p.id
                    ? "border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300"
                }`}
              >
                <div className="flex justify-between text-[11px] font-mono text-indigo-600 dark:text-indigo-400">
                  <span>{p.code} • U{p.unitId}</span>
                  <span>{p.questions.length} câu</span>
                </div>
                <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5 line-clamp-2">{p.title}</p>
              </button>
            ))}
          </div>

          {/* Reading Workspace */}
          {active && (
            <div className="lg:col-span-9 space-y-5">
              <Card className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-2 flex-wrap border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div>
                    <span className="text-xs font-mono font-bold text-indigo-600">
                      {active.code} • Unit {active.unitId} • ~{active.estimatedMinutes} phút
                    </span>
                    <h2 className="text-xl font-bold mt-0.5">{active.title}</h2>
                    <p className="text-xs text-slate-500">{active.topic}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <ProvenanceBadge sourceType={active.sourceType} />
                    {active.isPersonalStudyOnly && (
                      <span className="text-[10px] text-slate-400">
                        Nguồn ENT203 Assignment — Dùng cho mục đích tự học cá nhân
                      </span>
                    )}
                  </div>
                </div>

                {active.readingStrategyVi && (
                  <div className="p-3.5 rounded-xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 text-xs text-sky-900 dark:text-sky-200">
                    <strong><BookOpen className="w-3.5 h-3.5 inline mr-1" />Chiến lược đọc:</strong> {active.readingStrategyVi}
                  </div>
                )}

                {mode === "EXAM" && !graded && (
                  <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    Chế độ Exam Reading: Bản dịch, từ điển và gợi ý đã khóa cho đến khi bạn nộp bài.
                  </div>
                )}

                <div className="space-y-4">
                  {active.paragraphs.map((para) => (
                    <div key={para.id} className="space-y-1.5">
                      <p className="text-sm leading-7 text-slate-800 dark:text-slate-200">
                        <span className="font-mono text-xs font-bold text-indigo-600 mr-1.5">[{para.id}]</span>
                        {para.en}
                      </p>
                      {para.keywords.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {para.keywords.map((kw) => (
                            <span key={kw} className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                              {kw}
                            </span>
                          ))}
                        </div>
                      )}
                      {para.vi && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 pl-3 border-l-2 border-indigo-200 dark:border-indigo-800">
                          {para.vi}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {active.glossary.length > 0 && (
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-xs font-bold uppercase text-slate-500 mb-2">Từ khóa khó trong bài</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {active.glossary.map((g) => (
                        <div key={g.term} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                          <strong>{g.term}</strong> <span className="font-mono text-indigo-600">{g.ipa}</span> — {g.vi}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>

              {/* Questions Block */}
              <Card className="p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold">Câu hỏi Đọc hiểu ({active.questions.length} câu)</h3>
                  {graded && (
                    <span className="text-sm font-bold px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
                      Kết quả: {graded.correctCount}/{graded.totalQuestions} ({graded.scorePercent}%)
                    </span>
                  )}
                </div>

                {active.questions.map((q, idx) => {
                  const resItem = graded?.results.find((r) => r.questionId === q.id);
                  return (
                    <div key={q.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold">
                          Câu {idx + 1} ({q.questionType}): {q.prompt}
                        </p>
                        {mode === "PRACTICE" && !graded && q.hintVi && (
                          <button
                            type="button"
                            onClick={() => setRevealedHints((h) => ({ ...h, [q.id]: !h[q.id] }))}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 shrink-0"
                          >
                            <Lightbulb className="w-3.5 h-3.5" />
                            Gợi ý
                          </button>
                        )}
                      </div>

                      {revealedHints[q.id] && q.hintVi && (
                        <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 p-2 rounded-lg">
                          {q.hintVi}
                        </p>
                      )}

                      {q.options && q.options.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              disabled={Boolean(graded)}
                              onClick={() => setAnswers((a) => ({ ...a, [q.id]: opt }))}
                              className={`text-left px-3.5 py-2.5 rounded-lg border text-xs font-medium transition ${
                                answers[q.id] === opt
                                  ? "border-indigo-600 bg-indigo-50 text-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-100"
                                  : "border-slate-200 dark:border-slate-700 hover:border-indigo-300"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <input
                          type="text"
                          disabled={Boolean(graded)}
                          value={answers[q.id] || ""}
                          onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                          placeholder="Nhập đáp án từ bài đọc..."
                          className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                        />
                      )}

                      {resItem && (
                        <div
                          className={`p-3 rounded-lg text-xs space-y-1 border ${
                            resItem.isCorrect
                              ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800"
                              : "bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800"
                          }`}
                        >
                          <p className="font-bold flex items-center gap-1.5">
                            {resItem.isCorrect ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <XCircle className="w-4 h-4 text-rose-600" />
                            )}
                            Đáp án chuẩn: {resItem.correctAnswer}
                          </p>
                          <p>{resItem.explanationVi}</p>
                          {resItem.evidenceQuote && (
                            <p className="italic text-slate-600 dark:text-slate-400">
                              📌 Căn cứ trong bài: {resItem.evidenceQuote}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {!graded ? (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleSubmit}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50"
                  >
                    {submitting ? "Đang chấm bài..." : "Nộp bài & Xem dẫn chứng từng câu"}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => { setAnswers({}); setGraded(null); }}
                    className="px-5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold"
                  >
                    Làm lại bài đọc này
                  </button>
                )}
              </Card>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
