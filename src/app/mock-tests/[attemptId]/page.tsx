"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Clock,
  Flag,
  Send,
  AlertTriangle,
  Volume2,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  Save,
} from "lucide-react";
import { Card, ErrorState, LoadingState } from "@/components/ui/SharedUI";

interface ActiveExamQuestion {
  id: string;
  code: string;
  unitId: number;
  skill: string;
  questionType: string;
  prompt: string;
  options: string[] | null;
  difficulty: number;
  passageText: string | null;
  audioPayload: {
    lessonKey: string;
    title: string;
    audioUrl: string | null;
    audioNotice: string;
    turns: Array<{ speaker: string; gender: "male" | "female"; en: string }>;
  } | null;
}

interface ReviewItem {
  id: string;
  code: string;
  unitId: number;
  skill: string;
  questionType: string;
  prompt: string;
  userAnswer: string;
  isCorrect: boolean;
  correctAnswer: string;
  explanationVi: string;
  formulaRef: string | null;
  evidenceQuote: string | null;
  sourceDoc?: string | null;
  sourcePage?: string | null;
}

interface ExamPayload {
  attempt: {
    id: string;
    status: string;
    remainingSec?: number;
    timeSpentSec?: number;
    totalScore?: number;
    correctCount?: number;
    wrongCount?: number;
    unansweredCount?: number;
    tabLeaveCount: number;
    draftAnswers?: Record<string, string>;
    flaggedIds?: string[];
    listeningPlays?: Record<string, number>;
    skillScores?: Record<string, { correct: number; total: number; percent: number }>;
    reportSummary?: {
      passed: boolean;
      passingScore: number;
      strengths: string[];
      weaknesses: string[];
      weakUnits: Array<{ unitId: number; percent: number }>;
      previousScore: number | null;
      scoreDelta: number | null;
      improvementPlanVi: string;
    };
  };
  template: {
    id: string;
    code: string;
    title: string;
    examType: string;
    durationMinutes: number;
    passingScore: number;
    listeningMaxReplays?: number;
    isSimulatedNotice: string;
  };
  questions?: ActiveExamQuestion[];
  reviewItems?: ReviewItem[];
}

export default function ExamAttemptPage() {
  const params = useParams<{ attemptId: string }>();
  const attemptId = params.attemptId;

  const [data, setData] = useState<ExamPayload | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [listeningPlays, setListeningPlays] = useState<Record<string, number>>({});
  const [remainingSec, setRemainingSec] = useState<number>(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [tabWarn, setTabWarn] = useState(false);
  const [savingMsg, setSavingMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [playingAudio, setPlayingAudio] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const submittedRef = useRef(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/exams/${attemptId}`);
      const json = (await res.json()) as ExamPayload & { error?: string };
      if (!res.ok) throw new Error(json.error || "Không tìm thấy bài thi");
      setData(json);
      if (json.attempt.status === "IN_PROGRESS") {
        setAnswers(json.attempt.draftAnswers || {});
        setFlagged(json.attempt.flaggedIds || []);
        setListeningPlays(json.attempt.listeningPlays || {});
        setRemainingSec(json.attempt.remainingSec ?? 0);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi tải bài thi");
    } finally {
      setLoading(false);
    }
  }, [attemptId]);

  useEffect(() => {
    load();
  }, [load]);

  const autoSave = useCallback(
    async (patch: {
      draftAnswers?: Record<string, string>;
      flaggedIds?: string[];
      listeningPlays?: Record<string, number>;
      incrementTabLeave?: boolean;
    }) => {
      try {
        setSavingMsg("Đang lưu...");
        await fetch(`/api/exams/${attemptId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch),
        });
        setSavingMsg("Đã tự động lưu");
      } catch {
        setSavingMsg("Lỗi lưu tạm");
      }
    },
    [attemptId]
  );

  const submitExam = useCallback(
    async (autoSubmitted = false) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      setSubmitting(true);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      try {
        await fetch(`/api/exams/${attemptId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers, autoSubmitted }),
        });
        await load();
      } finally {
        setSubmitting(false);
      }
    },
    [attemptId, answers, load]
  );

  // Strict Countdown Timer + Auto-submit when 0
  useEffect(() => {
    if (!data || data.attempt.status !== "IN_PROGRESS") return;
    const t = setInterval(() => {
      setRemainingSec((s) => {
        if (s <= 1) {
          clearInterval(t);
          submitExam(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [data?.attempt.status, submitExam]);

  // Tab-leave awareness (polite notice, never concludes cheating)
  useEffect(() => {
    if (!data || data.attempt.status !== "IN_PROGRESS") return;
    const onVis = () => {
      if (document.hidden) {
        setTabWarn(true);
        autoSave({ incrementTabLeave: true });
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [data?.attempt.status, autoSave]);

  const handleAnswerChange = (qId: string, val: string) => {
    const next = { ...answers, [qId]: val };
    setAnswers(next);
    autoSave({ draftAnswers: { [qId]: val } });
  };

  const toggleFlag = (qId: string) => {
    const next = flagged.includes(qId) ? flagged.filter((id) => id !== qId) : [...flagged, qId];
    setFlagged(next);
    autoSave({ flaggedIds: next });
  };

  const playStrictAudio = (audio: NonNullable<ActiveExamQuestion["audioPayload"]>) => {
    const maxReplays = data?.template.listeningMaxReplays ?? 2;
    const used = listeningPlays[audio.lessonKey] || 0;
    if (used >= maxReplays) {
      alert(`Đã hết giới hạn ${maxReplays} lượt nghe của phần thi này!`);
      return;
    }
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      alert("Trình duyệt không hỗ trợ Web Speech TTS.");
      return;
    }
    const nextPlays = { ...listeningPlays, [audio.lessonKey]: used + 1 };
    setListeningPlays(nextPlays);
    autoSave({ listeningPlays: { [audio.lessonKey]: used + 1 } });

    window.speechSynthesis.cancel();
    setPlayingAudio(true);
    const step = (i: number) => {
      if (i >= audio.turns.length) {
        setPlayingAudio(false);
        return;
      }
      const turn = audio.turns[i];
      const u = new SpeechSynthesisUtterance(turn.en);
      u.lang = "en-US";
      u.rate = 0.95;
      u.pitch = turn.gender === "female" ? 1.08 : 0.9;
      u.onend = () => step(i + 1);
      u.onerror = () => setPlayingAudio(false);
      window.speechSynthesis.speak(u);
    };
    step(0);
  };

  if (loading) return <LoadingState message="Đang khởi tạo phòng thi nghiêm túc..." />;
  if (error || !data) return <ErrorState message={error || "Không tải được bài thi"} onRetry={load} />;

  // ==================== POST-EXAM REPORT VIEW ====================
  if (data.attempt.status !== "IN_PROGRESS") {
    const rep = data.attempt.reportSummary;
    const skillScores = data.attempt.skillScores || {};
    return (
      <div className="space-y-6">
        <Link href="/mock-tests" className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          Quay lại Mock Test Center
        </Link>

        <Card className="p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <span className="text-xs font-mono font-bold text-indigo-600">
                {data.template.code} • {data.attempt.status}
              </span>
              <h1 className="text-2xl font-bold mt-0.5">{data.template.title}</h1>
              <p className="text-xs text-slate-500 mt-1">{data.template.isSimulatedNotice}</p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
                {data.attempt.totalScore ?? 0}%
              </p>
              <span
                className={`inline-block mt-1 text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  rep?.passed
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                    : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                }`}
              >
                {rep?.passed
                  ? `ĐẠT CHUẨN (≥${data.template.passingScore}%)`
                  : `CHƯA ĐẠT CHUẨN (Cần ≥${data.template.passingScore}%)`}
              </span>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30">
              <p className="text-xs text-slate-500">Đúng</p>
              <p className="text-xl font-bold text-emerald-600">{data.attempt.correctCount ?? 0}</p>
            </div>
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30">
              <p className="text-xs text-slate-500">Sai (Lưu Mistake Book)</p>
              <p className="text-xl font-bold text-rose-600">{data.attempt.wrongCount ?? 0}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
              <p className="text-xs text-slate-500">Bỏ trống</p>
              <p className="text-xl font-bold">{data.attempt.unansweredCount ?? 0}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
              <p className="text-xs text-slate-500">Thời gian làm</p>
              <p className="text-xl font-bold">
                {Math.floor((data.attempt.timeSpentSec || 0) / 60)}p {(data.attempt.timeSpentSec || 0) % 60}s
              </p>
            </div>
            <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30">
              <p className="text-xs text-slate-500">So với lần trước</p>
              <p className="text-xl font-bold text-indigo-600">
                {rep?.scoreDelta !== null && rep?.scoreDelta !== undefined
                  ? `${rep.scoreDelta >= 0 ? "+" : ""}${rep.scoreDelta}%`
                  : "Lần đầu"}
              </p>
            </div>
          </div>

          {/* Per-Skill Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Object.entries(skillScores).map(([sk, st]) => (
              <div key={sk} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
                <p className="font-bold text-slate-600 dark:text-slate-300">{sk}</p>
                <p className="text-lg font-bold mt-0.5">{st.percent}%</p>
                <p className="text-slate-500">{st.correct}/{st.total} câu đúng</p>
              </div>
            ))}
          </div>

          {/* Strengths / Weaknesses / Improvement Plan */}
          {rep && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 space-y-1">
                <p className="font-bold text-emerald-800 dark:text-emerald-300">Điểm mạnh nổi bật</p>
                <p>{rep.strengths.length > 0 ? rep.strengths.join(" • ") : "Cần nâng tỷ lệ đúng lên ≥80% để tạo thế mạnh rõ rệt."}</p>
              </div>
              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 space-y-1">
                <p className="font-bold text-amber-800 dark:text-amber-300">Điểm yếu & Đề xuất lộ trình cải thiện</p>
                <p>{rep.improvementPlanVi}</p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <Link href="/mistakes" className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700">
              Vào Sổ tay lỗi sai để sửa ngay →
            </Link>
            <Link href="/dashboard" className="hidden" />
            <Link href="/" className="px-4 py-2 rounded-xl border text-xs font-semibold">
              Về Dashboard xem Mastery mới
            </Link>
          </div>
        </Card>

        {/* Detailed Question-by-Question Review */}
        <Card className="p-6 space-y-4">
          <h2 className="text-base font-bold">Chữa bài chi tiết ({data.reviewItems?.length || 0} câu)</h2>
          <div className="space-y-3">
            {data.reviewItems?.map((item, idx) => (
              <div
                key={item.id}
                className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                  item.isCorrect
                    ? "border-emerald-200 dark:border-emerald-800 bg-emerald-50/30 dark:bg-emerald-950/15"
                    : "border-rose-200 dark:border-rose-800 bg-rose-50/40 dark:bg-rose-950/20"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold flex items-center gap-1.5">
                    {item.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600" />
                    )}
                    Câu {idx + 1} [{item.code} • Unit {item.unitId} • {item.skill}]
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.prompt}</p>
                <p>
                  Bạn trả lời: <strong>{item.userAnswer || "(Bỏ trống)"}</strong> • Đáp án chuẩn:{" "}
                  <strong className="text-emerald-700 dark:text-emerald-300">{item.correctAnswer}</strong>
                </p>
                <p className="text-slate-700 dark:text-slate-300">{item.explanationVi}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {item.formulaRef && <span>📐 Công thức: <strong>{item.formulaRef}</strong></span>}
                  {item.sourcePage && <span>📖 Nguồn sách: <strong>{item.sourcePage}</strong></span>}
                  {item.evidenceQuote && <span className="italic">📌 Dẫn chứng: {item.evidenceQuote}</span>}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  // ==================== ACTIVE STRICT EXAM VIEW ====================
  const questions = data.questions || [];
  const activeQ = questions[currentIdx];
  const answeredCount = Object.values(answers).filter((v) => v.trim().length > 0).length;
  const fmtTimer = `${String(Math.floor(remainingSec / 60)).padStart(2, "0")}:${String(remainingSec % 60).padStart(2, "0")}`;

  return (
    <div className="space-y-5">
      {/* Top Exam Status Bar */}
      <Card className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-indigo-600 font-bold">{data.template.code}</p>
          <h1 className="text-base sm:text-lg font-bold">{data.template.title}</h1>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          {savingMsg && (
            <span className="inline-flex items-center gap-1 text-xs text-slate-500">
              <Save className="w-3.5 h-3.5" /> {savingMsg}
            </span>
          )}
          <div
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono text-sm font-bold ${
              remainingSec <= 120
                ? "bg-rose-600 text-white"
                : "bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
            }`}
          >
            <Clock className="w-4 h-4" />
            {fmtTimer}
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={() => {
              if (confirm(`Bạn đã trả lời ${answeredCount}/${questions.length} câu. Xác nhận nộp bài ngay?`)) {
                submitExam(false);
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            {submitting ? "Đang chấm bài..." : "Nộp bài"}
          </button>
        </div>
      </Card>

      {tabWarn && (
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between gap-2">
          <span>
            <AlertTriangle className="w-4 h-4 inline mr-1.5" />
            Hệ thống ghi nhận bạn vừa rời tab thi. Lưu ý giữ tập trung trong phòng thi nghiêm túc (hệ thống chỉ cảnh báo nhắc nhở, không tự kết luận gian lận).
          </span>
          <button type="button" onClick={() => setTabWarn(false)} className="underline font-semibold">Đã hiểu</button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Main Question Area */}
        <div className="lg:col-span-8 space-y-4">
          {activeQ && (
            <Card className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                  Câu {currentIdx + 1}/{questions.length} • Unit {activeQ.unitId} • {activeQ.skill}
                </span>
                <button
                  type="button"
                  onClick={() => toggleFlag(activeQ.id)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    flagged.includes(activeQ.id)
                      ? "bg-amber-100 border-amber-400 text-amber-900"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  {flagged.includes(activeQ.id) ? "Đã đánh dấu xem lại" : "Đánh dấu xem lại"}
                </button>
              </div>

              {/* Embedded Reading Passage */}
              {activeQ.passageText && (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm whitespace-pre-wrap leading-7 max-h-72 overflow-y-auto">
                  {activeQ.passageText}
                </div>
              )}

              {/* Embedded Strict Listening Audio (NO transcript shown!) */}
              {activeQ.audioPayload && (
                <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <p className="text-xs font-bold text-amber-900 dark:text-amber-200">
                      🎧 {activeQ.audioPayload.title} (Transcript đã khóa)
                    </p>
                    <span className="text-xs font-mono font-bold text-rose-700 dark:text-rose-300">
                      Lượt nghe: {listeningPlays[activeQ.audioPayload.lessonKey] || 0}/{data.template.listeningMaxReplays ?? 2}
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={playingAudio || (listeningPlays[activeQ.audioPayload.lessonKey] || 0) >= (data.template.listeningMaxReplays ?? 2)}
                    onClick={() => playStrictAudio(activeQ.audioPayload!)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold disabled:opacity-50"
                  >
                    <Volume2 className="w-4 h-4" />
                    {playingAudio ? "Đang phát đoạn nghe..." : "Phát đoạn nghe"}
                  </button>
                  <p className="text-[11px] text-amber-800 dark:text-amber-300">{activeQ.audioPayload.audioNotice}</p>
                </div>
              )}

              <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                {activeQ.prompt}
              </p>

              {activeQ.options && activeQ.options.length > 0 ? (
                <div className="grid grid-cols-1 gap-2.5">
                  {activeQ.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleAnswerChange(activeQ.id, opt)}
                      className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition flex items-center gap-3 ${
                        answers[activeQ.id] === opt
                          ? "border-indigo-600 bg-indigo-50 text-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-100"
                          : "border-slate-200 dark:border-slate-700 hover:border-indigo-300"
                      }`}
                    >
                      <span className="w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-bold flex items-center justify-center shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  type="text"
                  value={answers[activeQ.id] || ""}
                  onChange={(e) => handleAnswerChange(activeQ.id, e.target.value)}
                  placeholder="Nhập câu trả lời của bạn..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                />
              )}

              <div className="flex justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 rounded-xl border text-xs font-semibold disabled:opacity-40"
                >
                  ← Câu trước
                </button>
                <button
                  type="button"
                  disabled={currentIdx >= questions.length - 1}
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold disabled:opacity-40"
                >
                  Câu tiếp theo →
                </button>
              </div>
            </Card>
          )}
        </div>

        {/* Question Palette Sidebar */}
        <div className="lg:col-span-4">
          <Card className="p-5 space-y-4 sticky top-20">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold">Bản đồ câu hỏi</span>
              <span>Đã làm: <strong>{answeredCount}/{questions.length}</strong></span>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
              {questions.map((q, i) => {
                const isDone = Boolean(answers[q.id]?.trim());
                const isFlag = flagged.includes(q.id);
                const isCurrent = i === currentIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(i)}
                    className={`h-9 rounded-lg text-xs font-bold border relative transition ${
                      isCurrent
                        ? "border-indigo-600 ring-2 ring-indigo-300 bg-indigo-600 text-white"
                        : isDone
                        ? "bg-emerald-50 border-emerald-300 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                        : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {i + 1}
                    {isFlag && (
                      <span className="w-2 h-2 rounded-full bg-amber-500 absolute -top-0.5 -right-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500">
              • Xanh lá: Đã chọn đáp án • Chấm vàng: Đánh dấu xem lại • Đáp án tự động lưu và khôi phục nếu tải lại trang.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
