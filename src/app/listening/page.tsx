"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Play,
  Square,
  RotateCcw,
  Volume2,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Lock,
} from "lucide-react";
import { Card, ErrorState, LoadingState, PageHeader, ProvenanceBadge } from "@/components/ui/SharedUI";

interface ListeningTurn {
  index: number;
  speaker: string;
  gender: "male" | "female";
  en: string;
  vi: string | null;
  keywords: string[];
}

interface ListeningLessonItem {
  id: string;
  code: string;
  unitId: number;
  title: string;
  format: string;
  difficulty: number;
  scenarioVi: string;
  audioUrl: string | null;
  audioNotice: string;
  sourceType: string;
  transcript: ListeningTurn[];
  maxReplays: number | null;
  questions: Array<{
    id: string;
    code: string;
    questionType: string;
    prompt: string;
    options: string[] | null;
    difficulty: number;
  }>;
}

interface GradedListening {
  correctCount: number;
  totalQuestions: number;
  scorePercent: number;
  results: Array<{
    questionId: string;
    isCorrect: boolean;
    correctAnswer: string;
    explanationVi: string;
    evidenceQuote: string | null;
  }>;
  fullTranscript: ListeningTurn[];
}

export default function ListeningLabPage() {
  const [mode, setMode] = useState<"STUDY" | "EXAM">("STUDY");
  const [unitFilter, setUnitFilter] = useState("all");
  const [lessons, setLessons] = useState<ListeningLessonItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [rate, setRate] = useState(0.95);
  const [showTranscript, setShowTranscript] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTurnIdx, setActiveTurnIdx] = useState<number | null>(null);
  const [playCounts, setPlayCounts] = useState<Record<string, number>>({});
  const [ttsSupported, setTtsSupported] = useState(true);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [graded, setGraded] = useState<GradedListening | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cancelRef = useRef(false);

  useEffect(() => {
    setTtsSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      cancelRef.current = true;
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const load = async (m = mode, u = unitFilter) => {
    stopAudio();
    setLoading(true);
    setError(null);
    setGraded(null);
    setAnswers({});
    try {
      const sp = new URLSearchParams({ mode: m });
      if (u !== "all") sp.set("unitId", u);
      const res = await fetch(`/api/listening?${sp.toString()}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải Listening Lab");
      const list = json.lessons || [];
      setLessons(list);
      if (list.length > 0) {
        setSelectedId((prev) => (list.some((l: ListeningLessonItem) => l.id === prev) ? prev : list[0].id));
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
    load("STUDY", u);
  }, []);

  const active = lessons.find((l) => l.id === selectedId) || lessons[0];

  const stopAudio = () => {
    cancelRef.current = true;
    setIsPlaying(false);
    setActiveTurnIdx(null);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const pickVoice = (gender: "male" | "female") => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
    if (voices.length === 0) return null;
    const wanted = voices.find((v) =>
      gender === "female"
        ? /female|zira|samantha|aria|jenny|susan|google us english/i.test(v.name)
        : /male|david|mark|alex|guy|daniel/i.test(v.name)
    );
    return wanted || voices[gender === "female" ? 0 : Math.min(1, voices.length - 1)];
  };

  const speakSingleTurn = (turn: ListeningTurn) => {
    if (!ttsSupported) return;
    stopAudio();
    cancelRef.current = false;
    setIsPlaying(true);
    setActiveTurnIdx(turn.index);
    const utt = new SpeechSynthesisUtterance(turn.en);
    utt.lang = "en-US";
    utt.rate = rate;
    utt.pitch = turn.gender === "female" ? 1.08 : 0.9;
    const voice = pickVoice(turn.gender);
    if (voice) utt.voice = voice;
    utt.onend = () => {
      setIsPlaying(false);
      setActiveTurnIdx(null);
    };
    window.speechSynthesis.speak(utt);
  };

  const playFullLesson = () => {
    if (!active || !ttsSupported) return;
    const used = playCounts[active.id] || 0;
    if (mode === "EXAM" && active.maxReplays !== null && used >= active.maxReplays && !graded) {
      alert(`Chế độ Exam chỉ cho phép nghe tối đa ${active.maxReplays} lượt!`);
      return;
    }

    stopAudio();
    cancelRef.current = false;
    setPlayCounts((prev) => ({ ...prev, [active.id]: used + 1 }));
    setIsPlaying(true);

    const turns = active.transcript;
    const playStep = (idx: number) => {
      if (cancelRef.current || idx >= turns.length) {
        setIsPlaying(false);
        setActiveTurnIdx(null);
        return;
      }
      const turn = turns[idx];
      setActiveTurnIdx(turn.index);
      const utt = new SpeechSynthesisUtterance(turn.en);
      utt.lang = "en-US";
      utt.rate = rate;
      utt.pitch = turn.gender === "female" ? 1.08 : 0.9;
      const voice = pickVoice(turn.gender);
      if (voice) utt.voice = voice;
      utt.onend = () => playStep(idx + 1);
      utt.onerror = () => {
        setIsPlaying(false);
        setActiveTurnIdx(null);
      };
      window.speechSynthesis.speak(utt);
    };

    playStep(0);
  };

  const handleSubmit = async () => {
    if (!active || submitting) return;
    stopAudio();
    setSubmitting(true);
    try {
      const res = await fetch("/api/listening", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: active.id, answers, timeSpentSec: 180 }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi chấm bài nghe");
      setGraded(json);
    } catch (e) {
      alert(e instanceof Error ? e.message : "Lỗi nộp bài nghe");
    } finally {
      setSubmitting(false);
    }
  };

  const displayedTranscript = graded?.fullTranscript || active?.transcript || [];
  const usedPlays = active ? playCounts[active.id] || 0 : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        badge="MODULE VIII • 30 BÀI NGHE • 150 CÂU HỎI UNIT 1–10"
        title="Listening Lab — Phòng Luyện Nghe ENT203"
        subtitle="Luyện nghe hội thoại, độc thoại, thông báo, số tiền, thời gian, địa điểm và chép chính tả theo 10 Unit Top Notch 2 với tùy chỉnh tốc độ, giọng nam/nữ và chế độ khóa transcript khi thi."
        actions={
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => { setMode("STUDY"); load("STUDY", unitFilter); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${mode === "STUDY" ? "bg-indigo-600 text-white" : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"}`}
            >
              Chế độ Học (Mở Transcript)
            </button>
            <button
              type="button"
              onClick={() => { setMode("EXAM"); load("EXAM", unitFilter); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${mode === "EXAM" ? "bg-rose-600 text-white" : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"}`}
            >
              Chế độ Thi thử (Giới hạn 2 lượt, Khóa Transcript)
            </button>
          </div>
        }
      />

      {/* Transparent Non-Official Audio Disclosure */}
      <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
        <p>
          <strong>Minh bạch nguồn âm thanh:</strong> Kho tài liệu gốc không đính kèm file MP3. Toàn bộ 30 bài nghe này do hệ thống biên soạn sát giáo trình Top Notch 2 và phát qua giọng đọc TTS trình duyệt (hoặc audio hợp pháp do Admin tải lên) — <strong>KHÔNG giả danh là audio chính thức của Đại học FPT hoặc Pearson</strong>.
          {!ttsSupported && " ⚠️ Trình duyệt của bạn không hỗ trợ Web Speech TTS — vui lòng dùng Chrome/Edge hoặc xem transcript ở chế độ Học."}
        </p>
      </div>

      {/* Unit Filter */}
      <Card className="p-3.5 flex flex-wrap gap-1.5">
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
      </Card>

      {loading ? (
        <LoadingState message="Đang tải danh sách bài nghe ENT203..." />
      ) : error ? (
        <ErrorState message={error} onRetry={() => load()} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Lesson Selector */}
          <div className="lg:col-span-3 space-y-2 max-h-[80vh] overflow-y-auto pr-1">
            {lessons.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  stopAudio();
                  setSelectedId(l.id);
                  setAnswers({});
                  setGraded(null);
                }}
                className={`w-full text-left p-3 rounded-xl border transition ${
                  active?.id === l.id
                    ? "border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300"
                }`}
              >
                <div className="flex justify-between text-[11px] font-mono text-amber-600 dark:text-amber-400">
                  <span>{l.code} • U{l.unitId}</span>
                  <span>{l.format}</span>
                </div>
                <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">{l.title}</p>
              </button>
            ))}
          </div>

          {active && (
            <div className="lg:col-span-9 space-y-5">
              {/* Audio Player Control Card */}
              <Card className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <span className="text-xs font-mono font-bold text-indigo-600">
                      {active.code} • Unit {active.unitId} • {active.format} • Độ khó {active.difficulty}/5
                    </span>
                    <h2 className="text-xl font-bold mt-0.5">{active.title}</h2>
                    <p className="text-xs text-slate-500 mt-0.5">{active.scenarioVi}</p>
                  </div>
                  <ProvenanceBadge sourceType={active.sourceType} />
                </div>

                {active.audioUrl ? (
                  <audio controls src={active.audioUrl} className="w-full" />
                ) : (
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={playFullLesson}
                        disabled={!ttsSupported || (mode === "EXAM" && active.maxReplays !== null && usedPlays >= active.maxReplays && !graded)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 disabled:opacity-50"
                      >
                        {usedPlays > 0 ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                        {isPlaying ? "Đang phát..." : usedPlays > 0 ? "Nghe lại toàn bài" : "Phát bài nghe"}
                      </button>
                      <button
                        type="button"
                        onClick={stopAudio}
                        disabled={!isPlaying}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-600 text-xs font-semibold disabled:opacity-40"
                      >
                        <Square className="w-3.5 h-3.5" />
                        Dừng
                      </button>
                      {mode === "EXAM" && active.maxReplays !== null && (
                        <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                          Lượt nghe: {usedPlays}/{active.maxReplays}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-slate-500">Tốc độ:</span>
                      {[0.75, 0.9, 1.0, 1.2].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRate(r)}
                          className={`px-2 py-1 rounded-md font-mono font-semibold ${
                            rate === r ? "bg-indigo-600 text-white" : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                          }`}
                        >
                          {r}x
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Transcript Section */}
                {mode === "EXAM" && !graded ? (
                  <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 flex items-center gap-2">
                    <Lock className="w-4 h-4 shrink-0" />
                    Chế độ Thi thử: Transcript và bản dịch tiếng Việt bị khóa cho đến khi bạn nộp bài.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase text-slate-500">
                        Transcript & Nghe từng câu
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowTranscript((v) => !v)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600"
                      >
                        {showTranscript ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        {showTranscript ? "Ẩn transcript để tự nghe" : "Hiện transcript"}
                      </button>
                    </div>
                    {showTranscript && (
                      <div className="space-y-2">
                        {displayedTranscript.map((turn) => (
                          <div
                            key={turn.index}
                            className={`p-3 rounded-xl border text-xs transition ${
                              activeTurnIdx === turn.index
                                ? "border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40"
                                : "border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="font-bold text-indigo-700 dark:text-indigo-300">{turn.speaker}: </span>
                                <span className="text-slate-900 dark:text-slate-100">{turn.en}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => speakSingleTurn(turn)}
                                aria-label={`Nghe câu ${turn.index + 1}`}
                                className="p-1.5 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900 shrink-0"
                              >
                                <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                              </button>
                            </div>
                            {turn.vi && <p className="text-slate-500 mt-1 italic">{turn.vi}</p>}
                            {turn.keywords && turn.keywords.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1.5">
                                {turn.keywords.map((kw) => (
                                  <span key={kw} className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-[10px] font-semibold">
                                    {kw}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </Card>

              {/* Listening Questions */}
              <Card className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold">Câu hỏi Nghe hiểu ({active.questions.length} câu)</h3>
                  {graded && (
                    <span className="text-sm font-bold px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
                      Kết quả: {graded.correctCount}/{graded.totalQuestions} ({graded.scorePercent}%)
                    </span>
                  )}
                </div>

                {active.questions.map((q, idx) => {
                  const resItem = graded?.results.find((r) => r.questionId === q.id);
                  return (
                    <div key={q.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
                      <p className="text-sm font-semibold">
                        Câu {idx + 1} ({q.questionType}): {q.prompt}
                      </p>
                      {q.options && q.options.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              disabled={Boolean(graded)}
                              onClick={() => setAnswers((a) => ({ ...a, [q.id]: opt }))}
                              className={`text-left px-3.5 py-2.5 rounded-lg border text-xs font-medium ${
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
                          placeholder="Gõ từ / số liệu nghe được..."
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
                            <p className="italic text-slate-600 dark:text-slate-400">🎧 Dẫn chứng: {resItem.evidenceQuote}</p>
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
                    {submitting ? "Đang chấm bài..." : "Nộp bài nghe & Mở transcript đối chiếu"}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => { setAnswers({}); setGraded(null); }}
                    className="px-5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold"
                  >
                    Làm lại bài nghe này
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
