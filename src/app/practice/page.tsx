"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Dumbbell, RefreshCw, Play } from "lucide-react";
import {
  Card,
  EmptyState,
  ErrorState,
  InteractiveQuestionCard,
  LoadingState,
  PageHeader,
  PracticeQuestionItem,
} from "@/components/ui/SharedUI";

export default function PracticeArenaPage() {
  const router = useRouter();
  const [unitId, setUnitId] = useState("all");
  const [skill, setSkill] = useState("ALL");
  const [difficulty, setDifficulty] = useState("all");
  const [questions, setQuestions] = useState<PracticeQuestionItem[]>([]);
  const [idx, setIdx] = useState(0);
  const [sessionStats, setSessionStats] = useState({ done: 0, correct: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDrill = async (u = unitId, sk = skill, diff = difficulty) => {
    setLoading(true);
    setError(null);
    try {
      const sp = new URLSearchParams({ unitId: u, skill: sk, difficulty: diff, limit: "25" });
      const res = await fetch(`/api/practice/answer?${sp.toString()}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tạo bộ luyện tập");
      setQuestions(json.questions || []);
      setIdx(0);
      setSessionStats({ done: 0, correct: 0 });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi kết nối");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDrill("all", "ALL", "all");
  }, []);

  const launchDiagnostic = async () => {
    const res = await fetch("/api/exams");
    const json = await res.json();
    const diag = json.templates?.find((t: { examType: string }) => t.examType === "DIAGNOSTIC");
    if (!diag) return;
    const start = await fetch("/api/exams/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ examTemplateId: diag.id }),
    });
    const sj = await start.json();
    if (start.ok) router.push(`/mock-tests/${sj.attemptId}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge="ADAPTIVE DRILL ARENA"
        title="Practice Arena — Đấu trường Luyện tập Tổng hợp"
        subtitle="Tùy biến bộ câu hỏi luyện tập xuyên suốt 10 Unit theo kỹ năng và độ khó. Mọi kết quả đều cập nhật trực tiếp điểm Mastery và Sổ tay lỗi sai."
        actions={
          <button
            type="button"
            onClick={launchDiagnostic}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700"
          >
            <Play className="w-4 h-4" />
            Làm Diagnostic Test đầu vào
          </button>
        }
      />

      {/* Custom Generator Controls */}
      <Card className="p-4 flex flex-wrap items-center gap-3 justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Chọn Unit"
            value={unitId}
            onChange={(e) => setUnitId(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
          >
            <option value="all">Tất cả 10 Unit</option>
            {Array.from({ length: 10 }, (_, i) => (
              <option key={i + 1} value={String(i + 1)}>Unit {i + 1}</option>
            ))}
          </select>

          <select
            aria-label="Chọn Kỹ năng"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
          >
            <option value="ALL">Grammar + Vocabulary</option>
            <option value="GRAMMAR">Chỉ Grammar</option>
            <option value="VOCABULARY">Chỉ Vocabulary</option>
          </select>

          <select
            aria-label="Chọn Độ khó"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
          >
            <option value="all">Mọi độ khó (1–5)</option>
            <option value="1">Cơ bản (1)</option>
            <option value="2">Trung bình (2)</option>
            <option value="3">Khá / Bẫy đề thi (3)</option>
          </select>

          <button
            type="button"
            onClick={() => loadDrill(unitId, skill, difficulty)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Tạo bộ luyện tập
          </button>
        </div>

        <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-2">
          <Dumbbell className="w-4 h-4 text-indigo-500" />
          Phiên này: <span className="text-emerald-600">{sessionStats.correct}</span> / {sessionStats.done} câu đúng
        </div>
      </Card>

      {loading ? (
        <LoadingState message="Đang tuyển chọn câu hỏi luyện tập..." />
      ) : error ? (
        <ErrorState message={error} onRetry={() => loadDrill()} />
      ) : questions.length === 0 ? (
        <EmptyState title="Không tìm thấy câu hỏi phù hợp" description="Hãy mở rộng bộ lọc Unit hoặc Độ khó và thử lại." />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Câu {idx + 1} / {questions.length}</p>
            <div className="flex gap-2">
              <button type="button" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)} className="px-3.5 py-1.5 rounded-lg border text-xs font-semibold disabled:opacity-40">
                Câu trước
              </button>
              <button type="button" disabled={idx >= questions.length - 1} onClick={() => setIdx((i) => i + 1)} className="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold disabled:opacity-40">
                Câu tiếp theo
              </button>
            </div>
          </div>

          <InteractiveQuestionCard
            question={questions[idx]}
            onAnswered={(fb) =>
              setSessionStats((s) => ({ done: s.done + 1, correct: s.correct + (fb.isCorrect ? 1 : 0) }))
            }
          />
        </div>
      )}
    </div>
  );
}
