"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Mic,
  Square,
  Volume2,
  Eye,
  EyeOff,
  Clock,
  Send,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Image as ImageIcon,
} from "lucide-react";
import { Card, ErrorState, LoadingState, PageHeader, ProvenanceBadge } from "@/components/ui/SharedUI";

interface PosterData {
  posterType: string;
  bannerTitle: string;
  subtitle: string;
  accentColor: string;
  badge: string;
  highlights: Array<{ label: string; value: string }>;
  scheduleOrItems: Array<{ name: string; detail: string; priceOrTime: string }>;
  footerNote: string;
  examTaskPromptVi: string;
}

interface SpeakingItem {
  id: string;
  code: string;
  unitId: number;
  category: string;
  questionEn: string;
  questionVi: string;
  phoneticAid: string;
  basicAnswerEn: string;
  basicAnswerVi: string;
  basicPhonetic: string;
  advancedAnswerEn: string;
  advancedAnswerVi: string;
  grammarNotesVi: string;
  keywords: string[];
  followUps: string[];
  posterData: PosterData | null;
  rolePlayScript: Array<{ role: string; en: string; vi: string }> | null;
  difficulty: number;
  sourceDoc: string;
  sourcePage: string;
  sourceType: string;
}

interface EvalResponse {
  evaluation: {
    grammarFeedback: string;
    vocabFeedback: string;
    relevanceFeedback: string;
    improvedAnswer: string;
    rubricScore: number | null;
    evaluationStatus: string;
    matchedKeywords: string[];
    missingKeywords: string[];
    wordCount: number;
    acousticDisclaimer: string;
  };
}

const CATEGORIES = [
  { id: "ALL", label: "Tất cả (170)" },
  { id: "PERSONAL_QA", label: "Câu hỏi cá nhân" },
  { id: "REFLEX_QA", label: "Phản xạ nhanh" },
  { id: "EXTENSION_QA", label: "Mở rộng" },
  { id: "LONG_TURN", label: "Nói dài 1–2 phút (30)" },
  { id: "ROLE_PLAY", label: "Role-Play (20)" },
  { id: "POSTER", label: "Exam Posters (20)" },
];

export default function SpeakingSimulatorPage() {
  const [unitFilter, setUnitFilter] = useState("all");
  const [category, setCategory] = useState("ALL");
  const [topics, setTopics] = useState<SpeakingItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [blindMode, setBlindMode] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [requestInstructor, setRequestInstructor] = useState(false);
  const [evalRes, setEvalRes] = useState<EvalResponse["evaluation"] | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Examiner Timer (60s prep / 90s speak)
  const [timerSec, setTimerSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  // Microphone Recording + Web Speech STT
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async (u = unitFilter, cat = category) => {
    setLoading(true);
    setError(null);
    try {
      const sp = new URLSearchParams();
      if (u !== "all") sp.set("unitId", u);
      if (cat !== "ALL") sp.set("category", cat);
      const res = await fetch(`/api/speaking?${sp.toString()}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải Speaking Simulator");
      const list = json.topics || [];
      setTopics(list);
      if (list.length > 0) {
        setSelectedId((prev) => (list.some((t: SpeakingItem) => t.id === prev) ? prev : list[0].id));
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
    load(u, "ALL");
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const t = setInterval(() => {
      setTimerSec((s) => {
        if (s <= 1) {
          clearInterval(t);
          setTimerRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [timerRunning]);

  const active = topics.find((t) => t.id === selectedId) || topics[0];

  const speakModel = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  };

  const startRecording = async () => {
    setMicError(null);
    setAudioUrl(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setMicError("Trình duyệt không hỗ trợ ghi âm Microphone. Bạn vẫn có thể gõ transcript trực tiếp bên dưới để phân tích.");
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((tr) => tr.stop());
      };
      mr.start();
      mediaRecorderRef.current = mr;
      setRecording(true);

      // Optional browser Speech-to-Text (Chrome/Edge)
      const SpeechRec =
        (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
          .SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

      if (SpeechRec) {
        const rec = new SpeechRec() as {
          lang: string;
          continuous: boolean;
          interimResults: boolean;
          onresult: (ev: { results: ArrayLike<{ 0: { transcript: string } }> }) => void;
          start: () => void;
          stop: () => void;
        };
        rec.lang = "en-US";
        rec.continuous = true;
        rec.interimResults = true;
        rec.onresult = (ev) => {
          let full = "";
          for (let i = 0; i < ev.results.length; i++) {
            full += ev.results[i][0].transcript + " ";
          }
          setTranscript(full.trim());
        };
        try {
          rec.start();
          recognitionRef.current = rec;
        } catch {
          // Ignore STT start issues
        }
      }
    } catch {
      setMicError("Không được cấp quyền Microphone hoặc không tìm thấy thiết bị thu âm. Bạn hãy kiểm tra quyền mic hoặc nhập câu trả lời bằng bàn phím.");
    }
  };

  const stopRecording = () => {
    setRecording(false);
    mediaRecorderRef.current?.stop();
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
  };

  const handleEvaluate = async () => {
    if (!active || !transcript.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/speaking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          speakingTopicId: active.id,
          transcript,
          durationSec: 45,
          requestInstructorReview: requestInstructor,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi đánh giá Speaking");
      setEvalRes(json.evaluation);
    } catch (e) {
      alert(e instanceof Error ? e.message : "Lỗi gửi bài Speaking");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge="MODULE IX • 100 Q&A • 30 LONG-TURN • 20 ROLE-PLAY • 20 EXAM POSTERS"
        title="Speaking Simulator & Poster Studio (Unit 1–10)"
        subtitle="Đầy đủ Unit 1–10 (đã bổ sung trọn vẹn Unit 10 & sửa lỗi ngữ pháp/sự thật từ tài liệu gốc). Hỗ trợ thu âm mic, nghe lại, Speech-to-Text, luyện không nhìn mẫu, đồng hồ giám khảo và 20 Poster mô phỏng."
        actions={
          <button
            type="button"
            onClick={() => setBlindMode((b) => !b)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border ${
              blindMode ? "bg-indigo-600 text-white border-indigo-600" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700"
            }`}
          >
            {blindMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {blindMode ? "Đang bật: Luyện nói không nhìn mẫu" : "Ẩn bài mẫu (Luyện phản xạ thật)"}
          </button>
        }
      />

      {/* Filters */}
      <Card className="p-4 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => { setUnitFilter("all"); load("all", category); }}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${unitFilter === "all" ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800"}`}
          >
            All Units
          </button>
          {Array.from({ length: 10 }, (_, i) => String(i + 1)).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => { setUnitFilter(u); load(u, category); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${unitFilter === u ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800"}`}
            >
              U{u}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => { setCategory(c.id); load(unitFilter, c.id); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                category === c.id ? "bg-teal-600 text-white" : "bg-slate-100 dark:bg-slate-800"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </Card>

      {loading ? (
        <LoadingState message="Đang tải ngân hàng Speaking & Poster Simulator..." />
      ) : error ? (
        <ErrorState message={error} onRetry={() => load()} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Topic List */}
          <div className="lg:col-span-4 space-y-2 max-h-[80vh] overflow-y-auto pr-1">
            {topics.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setSelectedId(t.id);
                  setTranscript("");
                  setEvalRes(null);
                  setAudioUrl(null);
                }}
                className={`w-full text-left p-3 rounded-xl border transition ${
                  active?.id === t.id
                    ? "border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/50"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold">U{t.unitId} • {t.code}</span>
                  <span className="text-slate-500">{t.category}</span>
                </div>
                <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5 line-clamp-2">{t.questionEn}</p>
              </button>
            ))}
          </div>

          {active && (
            <div className="lg:col-span-8 space-y-5">
              {/* Visual Exam Poster Card (when category === POSTER) */}
              {active.posterData && (
                <div className="rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-700 shadow-md bg-white dark:bg-slate-900">
                  <div
                    className="p-6 text-white"
                    style={{ backgroundColor: active.posterData.accentColor || "#4f46e5" }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20">
                        <ImageIcon className="w-3 h-3 inline mr-1" />
                        {active.posterData.badge} • {active.posterData.posterType}
                      </span>
                    </div>
                    <h2 className="text-2xl font-extrabold tracking-tight">{active.posterData.bannerTitle}</h2>
                    <p className="text-sm text-white/90 mt-1">{active.posterData.subtitle}</p>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {active.posterData.highlights.map((h) => (
                        <div key={h.label} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                          <span className="text-[11px] font-bold uppercase text-slate-500 block">{h.label}</span>
                          <span className="text-xs font-semibold text-slate-900 dark:text-white">{h.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      {active.posterData.scheduleOrItems.map((it) => (
                        <div key={it.name} className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white">{it.name}</p>
                            <p className="text-slate-500">{it.detail}</p>
                          </div>
                          <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300 shrink-0">
                            {it.priceOrTime}
                          </span>
                        </div>
                      ))}
                    </div>

                    <p className="text-[11px] text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-2">
                      {active.posterData.footerNote}
                    </p>
                    <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200">
                      <strong>Nhiệm vụ thi nói theo Poster:</strong> {active.posterData.examTaskPromptVi}
                    </div>
                  </div>
                </div>
              )}

              {/* Prompt + Model Answers Card */}
              <Card className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <span className="text-xs font-mono font-bold text-indigo-600">
                      {active.code} • Unit {active.unitId} • {active.category}
                    </span>
                    <h2 className="text-lg font-bold mt-1">{active.questionEn}</h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{active.questionVi}</p>
                    <p className="text-xs text-slate-400 mt-0.5">Phiên âm hỗ trợ câu hỏi: {active.phoneticAid}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <ProvenanceBadge sourceType={active.sourceType} />
                    <button
                      type="button"
                      onClick={() => speakModel(active.questionEn)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold hover:bg-indigo-100"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                      Giám khảo đọc câu hỏi
                    </button>
                  </div>
                </div>

                {/* Role-Play Script */}
                {active.rolePlayScript && !blindMode && (
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-2 text-xs">
                    <p className="font-bold uppercase text-slate-500">Kịch bản Role-Play mẫu</p>
                    {active.rolePlayScript.map((turn, i) => (
                      <div key={i} className="border-l-2 border-indigo-400 pl-2.5">
                        <p><strong>{turn.role}:</strong> {turn.en}</p>
                        <p className="text-slate-500 italic">{turn.vi}</p>
                      </div>
                    ))}
                  </div>
                )}

                {!blindMode && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-teal-50/70 dark:bg-teal-950/25 border border-teal-200 dark:border-teal-800 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <strong className="text-teal-800 dark:text-teal-300">Câu trả lời mẫu cơ bản (Beginner)</strong>
                        <button type="button" onClick={() => speakModel(active.basicAnswerEn)} className="text-teal-700 hover:underline inline-flex items-center gap-1">
                          <Volume2 className="w-3.5 h-3.5" /> Nghe mẫu
                        </button>
                      </div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{active.basicAnswerEn}</p>
                      <p className="text-slate-600 dark:text-slate-400 italic">{active.basicAnswerVi}</p>
                      <p className="text-[11px] text-slate-500">Gợi ý đọc: {active.basicPhonetic}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/25 border border-indigo-200 dark:border-indigo-800 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <strong className="text-indigo-800 dark:text-indigo-300">Câu trả lời nâng cao (Target 9–10)</strong>
                        <button type="button" onClick={() => speakModel(active.advancedAnswerEn)} className="text-indigo-700 hover:underline inline-flex items-center gap-1">
                          <Volume2 className="w-3.5 h-3.5" /> Nghe mẫu
                        </button>
                      </div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{active.advancedAnswerEn}</p>
                      <p className="text-slate-600 dark:text-slate-400 italic">{active.advancedAnswerVi}</p>
                    </div>
                  </div>
                )}

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-xs space-y-2">
                  <p><strong>Cấu trúc ngữ pháp cần dùng:</strong> {active.grammarNotesVi}</p>
                  <div className="flex flex-wrap gap-1.5 items-center">
                    <strong>Từ khóa ghi điểm:</strong>
                    {active.keywords.map((kw) => (
                      <span key={kw} className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-semibold">
                        {kw}
                      </span>
                    ))}
                  </div>
                  {active.followUps.length > 0 && (
                    <p><strong>Câu hỏi phụ giám khảo có thể hỏi thêm:</strong> {active.followUps.join(" | ")}</p>
                  )}
                </div>
              </Card>

              {/* Recording & Transcript Rubric Evaluator */}
              <Card className="p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold">Phòng Thu âm & Phân tích Transcript</h3>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => { setTimerSec(60); setTimerRunning(true); }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold"
                    >
                      <Clock className="w-3.5 h-3.5" /> Chuẩn bị 60s
                    </button>
                    <button
                      type="button"
                      onClick={() => { setTimerSec(90); setTimerRunning(true); }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold"
                    >
                      <Clock className="w-3.5 h-3.5" /> Nói 90s
                    </button>
                    {timerSec > 0 && (
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-rose-100 text-rose-700">
                        {timerSec}s
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {!recording ? (
                    <button
                      type="button"
                      onClick={startRecording}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700"
                    >
                      <Mic className="w-4 h-4" />
                      Bắt đầu thu âm (Mic + Speech-to-Text)
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold"
                    >
                      <Square className="w-4 h-4" />
                      Dừng thu âm
                    </button>
                  )}
                  {audioUrl && <audio controls src={audioUrl} className="h-9" />}
                </div>

                {micError && (
                  <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 p-2.5 rounded-lg">
                    <AlertCircle className="w-3.5 h-3.5 inline mr-1" />{micError}
                  </p>
                )}

                <textarea
                  rows={4}
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  placeholder="Transcript tự động hiện khi bạn nói (hoặc nhập trực tiếp câu trả lời tiếng Anh của bạn tại đây)..."
                  className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                    <input
                      type="checkbox"
                      checked={requestInstructor}
                      onChange={(e) => setRequestInstructor(e.target.checked)}
                    />
                    Gửi trạng thái chờ giảng viên chấm thủ công (không tạo điểm tự động)
                  </label>
                  <button
                    type="button"
                    disabled={!transcript.trim() || submitting}
                    onClick={handleEvaluate}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {submitting ? "Đang phân tích..." : "Phân tích Transcript"}
                  </button>
                </div>

                {evalRes && (
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="font-bold text-sm flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        {evalRes.evaluationStatus === "PENDING_INSTRUCTOR"
                          ? "Trạng thái: Chờ giảng viên chấm thủ công"
                          : `Điểm Rubric Transcript: ${evalRes.rubricScore}/100 (${evalRes.wordCount} từ)`}
                      </span>
                    </div>
                    <p><strong>Ngữ pháp:</strong> {evalRes.grammarFeedback}</p>
                    <p><strong>Từ vựng mục tiêu:</strong> {evalRes.vocabFeedback}</p>
                    <p><strong>Độ phù hợp & độ sâu:</strong> {evalRes.relevanceFeedback}</p>
                    <div className="p-3 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/40">
                      <p className="font-bold text-indigo-800 dark:text-indigo-300 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> Gợi ý câu trả lời hay hơn:
                      </p>
                      <p className="mt-1 text-slate-800 dark:text-slate-200">{evalRes.improvedAnswer}</p>
                    </div>
                    <p className="text-[11px] text-amber-700 dark:text-amber-300 italic">
                      ⚠️ {evalRes.acousticDisclaimer}
                    </p>
                  </div>
                )}
              </Card>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
