"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, RotateCw, Check, X, Sparkles, Brain, Headphones } from "lucide-react";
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

interface VocabItem {
  id: string;
  code: string;
  unitId: number;
  word: string;
  partOfSpeech: string;
  ipa: string;
  viPhonetic: string;
  viMeaning: string;
  exampleEn: string;
  exampleVi: string;
  collocations: string[];
  wordFamily: string[];
  synonyms: string[];
  antonyms: string[];
  confusableNote: string | null;
  difficulty: number;
  sourceType: string;
  srs: {
    stageIndex: number;
    consecutiveCorrect: number;
    totalReviews: number;
    totalLapses: number;
    status: string;
    nextReviewAt: string | null;
    isDue: boolean;
  };
}

type StudioTab = "FLASHCARDS" | "EN_VI" | "VI_EN" | "LISTEN_CHOOSE" | "DICTATION" | "MATCHING" | "QUIZ_BANK";

export default function VocabularyPage() {
  const [unitFilter, setUnitFilter] = useState("all");
  const [listMode, setListMode] = useState<"all" | "due" | "forgotten" | "confusable">("all");
  const [tab, setTab] = useState<StudioTab>("FLASHCARDS");
  const [vocab, setVocab] = useState<VocabItem[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<PracticeQuestionItem[]>([]);
  const [stats, setStats] = useState({ total: 0, mastered: 0, learning: 0, dueCount: 0, forgottenCount: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [srsToast, setSrsToast] = useState<string | null>(null);

  // Interactive Mode States
  const [drillIdx, setDrillIdx] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [drillFeedback, setDrillFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Matching Game State
  const [selectedEnId, setSelectedEnId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);

  // Quiz Bank index
  const [qIdx, setQIdx] = useState(0);

  const load = async (u = unitFilter, m = listMode) => {
    setLoading(true);
    setError(null);
    try {
      const sp = new URLSearchParams();
      if (u !== "all") sp.set("unitId", u);
      sp.set("mode", m);
      const res = await fetch(`/api/vocabulary?${sp.toString()}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải từ vựng");
      setVocab(json.vocabulary || []);
      setQuizQuestions(json.quizQuestions || []);
      setStats(json.stats || { total: 0, mastered: 0, learning: 0, dueCount: 0, forgottenCount: 0 });
      setCardIdx(0);
      setDrillIdx(0);
      setFlipped(false);
      setMatchedIds([]);
      setSelectedEnId(null);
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
    load(u, "all");
  }, []);

  const speak = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    }
  };

  const recordSrs = async (vocabId: string, isCorrect: boolean) => {
    const res = await fetch("/api/vocabulary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ vocabId, isCorrect }),
    });
    const json = await res.json();
    if (res.ok) {
      setSrsToast(json.masteryNoticeVi);
      setFlipped(false);
      setCardIdx((i) => (i + 1 < vocab.length ? i + 1 : 0));
      // Refresh stats quietly
      fetch(`/api/vocabulary?${unitFilter !== "all" ? `unitId=${unitFilter}&` : ""}mode=${listMode}`)
        .then((r) => r.json())
        .then((j) => j.stats && setStats(j.stats))
        .catch(() => {});
    }
  };

  const currentCard = vocab[cardIdx];
  const currentDrill = vocab[drillIdx];

  // Build 4-option choices deterministically for EN->VI / VI->EN / Listen & Choose
  const drillChoices = useMemo(() => {
    if (!currentDrill || vocab.length < 4) return vocab.slice(0, 4);
    const others = vocab.filter((v) => v.id !== currentDrill.id).slice(0, 12);
    const picked = [currentDrill, others[0], others[Math.min(3, others.length - 1)], others[Math.min(7, others.length - 1)]].filter(Boolean);
    return [...picked].sort((a, b) => a.code.localeCompare(b.code));
  }, [currentDrill, vocab]);

  // 5-pair Matching Slice
  const matchingSlice = useMemo(() => vocab.slice(0, 5), [vocab]);
  const matchingMeanings = useMemo(
    () => [...matchingSlice].sort((a, b) => a.viMeaning.localeCompare(b.viMeaning)),
    [matchingSlice]
  );

  const handleDrillChoice = async (chosen: VocabItem) => {
    if (!currentDrill) return;
    const ok = chosen.id === currentDrill.id;
    setDrillFeedback({
      ok,
      msg: ok
        ? `Chính xác! "${currentDrill.word}" (${currentDrill.ipa}) = ${currentDrill.viMeaning}`
        : `Chưa đúng! Đáp án chuẩn là "${currentDrill.word}" — ${currentDrill.viMeaning}`,
    });
    await fetch("/api/vocabulary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ vocabId: currentDrill.id, isCorrect: ok }),
    });
  };

  const handleDictationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentDrill || !userInput.trim()) return;
    const ok = userInput.trim().toLowerCase() === currentDrill.word.trim().toLowerCase();
    setDrillFeedback({
      ok,
      msg: ok
        ? `Chính xác 100%! ${currentDrill.word} (${currentDrill.ipa}) — ${currentDrill.viMeaning}`
        : `Chưa đúng chính tả! Bạn gõ "${userInput}", đáp án chuẩn là "${currentDrill.word}" (${currentDrill.ipa}).`,
    });
    await fetch("/api/vocabulary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ vocabId: currentDrill.id, isCorrect: ok }),
    });
  };

  const nextDrill = () => {
    setDrillFeedback(null);
    setUserInput("");
    setDrillIdx((i) => (i + 1 < vocab.length ? i + 1 : 0));
  };

  const handleMatchMeaning = (viItem: VocabItem) => {
    if (!selectedEnId) return;
    if (selectedEnId === viItem.id) {
      setMatchedIds((prev) => [...prev, viItem.id]);
      setSelectedEnId(null);
      fetch("/api/vocabulary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vocabId: viItem.id, isCorrect: true }),
      }).catch(() => {});
    } else {
      setSelectedEnId(null);
      setSrsToast("Chưa khớp nghĩa! Hãy thử ghép lại nhé.");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge="MODULE VI • SPACED REPETITION (10m → 1d → 3d → 7d → 14d)"
        title="Vocabulary Flashcards & Studio — 250 Từ cốt lõi & 330 Câu luyện"
        subtitle="Mỗi từ gồm IPA chuẩn, phiên âm tiếng Việt hỗ trợ (chỉ là công cụ phụ trợ, không thay thế IPA & phát âm chuẩn), collocations, word family, đồng/trái nghĩa và lịch ôn SRS chống học vẹt."
      />

      {/* Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <Card className="p-3.5 text-center">
          <p className="text-xs text-slate-500">Tổng từ vựng</p>
          <p className="text-xl font-bold">{stats.total}</p>
        </Card>
        <Card className="p-3.5 text-center">
          <p className="text-xs text-slate-500">Đã thuộc (≥3 chu kỳ)</p>
          <p className="text-xl font-bold text-emerald-600">{stats.mastered}</p>
        </Card>
        <Card className="p-3.5 text-center">
          <p className="text-xs text-slate-500">Đang ghi nhớ</p>
          <p className="text-xl font-bold text-indigo-600">{stats.learning}</p>
        </Card>
        <Card className="p-3.5 text-center">
          <p className="text-xs text-slate-500">Đến hạn ôn SRS</p>
          <p className="text-xl font-bold text-amber-600">{stats.dueCount}</p>
        </Card>
        <Card className="p-3.5 text-center">
          <p className="text-xs text-slate-500">Từ từng quên</p>
          <p className="text-xl font-bold text-rose-600">{stats.forgottenCount}</p>
        </Card>
      </div>

      {/* Filters & Learning Mode Tabs */}
      <Card className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => { setUnitFilter("all"); load("all", listMode); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${unitFilter === "all" ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800"}`}
            >
              All
            </button>
            {Array.from({ length: 10 }, (_, i) => String(i + 1)).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => { setUnitFilter(u); load(u, listMode); }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${unitFilter === u ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800"}`}
              >
                U{u}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["all", "Tất cả"],
                ["due", "Đến hạn SRS"],
                ["forgotten", "Ôn từ đã quên"],
                ["confusable", "Từ dễ nhầm"],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => { setListMode(k); load(unitFilter, k); }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                  listMode === k
                    ? "bg-teal-600 text-white border-teal-600"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          {(
            [
              ["FLASHCARDS", "Flashcards SRS"],
              ["EN_VI", "Anh → Việt"],
              ["VI_EN", "Việt → Anh"],
              ["LISTEN_CHOOSE", "Nghe & Chọn"],
              ["DICTATION", "Nghe & Viết lại"],
              ["MATCHING", "Ghép từ với nghĩa"],
              ["QUIZ_BANK", `Ngân hàng 330 câu (${quizQuestions.length})`],
            ] as const
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => { setTab(k); setDrillFeedback(null); setUserInput(""); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                tab === k ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </Card>

      {srsToast && (
        <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 text-xs font-medium text-indigo-800 dark:text-indigo-200 flex items-center justify-between">
          <span><Brain className="w-4 h-4 inline mr-1.5" />{srsToast}</span>
          <button type="button" onClick={() => setSrsToast(null)} className="text-xs underline">Đóng</button>
        </div>
      )}

      {loading ? (
        <LoadingState message="Đang tải kho từ vựng & lịch SRS..." />
      ) : error ? (
        <ErrorState message={error} onRetry={() => load()} />
      ) : tab === "QUIZ_BANK" ? (
        quizQuestions.length === 0 ? (
          <EmptyState title="Không có câu hỏi từ vựng" description="Chọn Unit khác để luyện tập." />
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Câu {qIdx + 1} / {quizQuestions.length} (Điền câu • Loại từ • Bẫy từ dễ nhầm)</p>
              <div className="flex gap-2">
                <button type="button" disabled={qIdx === 0} onClick={() => setQIdx((i) => i - 1)} className="px-3 py-1.5 rounded-lg border text-xs font-semibold disabled:opacity-40">Trước</button>
                <button type="button" disabled={qIdx >= quizQuestions.length - 1} onClick={() => setQIdx((i) => i + 1)} className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold disabled:opacity-40">Tiếp</button>
              </div>
            </div>
            <InteractiveQuestionCard question={quizQuestions[qIdx]} />
          </div>
        )
      ) : vocab.length === 0 ? (
        <EmptyState
          title="Danh sách trống theo bộ lọc hiện tại"
          description="Chưa có từ nào trong mục lọc này (ví dụ chưa có từ quên hoặc chưa đến hạn SRS). Hãy chọn 'Tất cả' để bắt đầu học Flashcards!"
          action={
            <button
              type="button"
              onClick={() => { setListMode("all"); load(unitFilter, "all"); }}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
            >
              Xem tất cả từ vựng
            </button>
          }
        />
      ) : tab === "FLASHCARDS" && currentCard ? (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Thẻ {cardIdx + 1} / {vocab.length} • Unit {currentCard.unitId}</span>
            <span>Trạng thái SRS: <strong>{currentCard.srs.status}</strong> (Đúng liên tiếp: {currentCard.srs.consecutiveCorrect})</span>
          </div>

          <div className="perspective-1000">
            <motion.div
              key={currentCard.id}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="preserve-3d relative min-h-[340px] cursor-pointer"
              onClick={() => setFlipped((f) => !f)}
            >
              {/* Front Face */}
              <div className="backface-hidden absolute inset-0 rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-white via-white to-teal-50/40 dark:from-[#131926] dark:via-[#131926] dark:to-teal-950/30 p-7 flex flex-col justify-between shadow-[0_14px_34px_-16px_rgba(15,23,42,0.14)]">
                <div className="flex items-center justify-between gap-2">
                  <ProvenanceBadge sourceType={currentCard.sourceType} />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speak(currentCard.word);
                    }}
                    className="motion-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 dark:bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-200/80 dark:border-teal-500/30 text-xs font-semibold hover:bg-teal-100"
                  >
                    <Volume2 className="w-4 h-4" />
                    Nghe phát âm chuẩn
                  </button>
                </div>

                <div className="py-6 text-center space-y-2.5">
                  <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {currentCard.partOfSpeech}
                  </span>
                  <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {currentCard.word}
                  </h2>
                  <p className="text-base font-mono font-semibold text-teal-700 dark:text-teal-400">
                    {currentCard.ipa}
                  </p>
                  <p className="text-xs text-slate-400">
                    Phiên âm hỗ trợ: {currentCard.viPhonetic}
                  </p>
                </div>

                <p className="text-center text-xs font-semibold text-teal-700 dark:text-teal-400 flex items-center justify-center gap-1.5">
                  <RotateCw className="w-3.5 h-3.5" />
                  Chạm vào thẻ để lật 3D xem nghĩa &amp; ví dụ
                </p>
              </div>

              {/* Back Face */}
              <div
                style={{ transform: "rotateY(180deg)" }}
                className="backface-hidden absolute inset-0 rounded-3xl border border-teal-300/80 dark:border-teal-700/60 bg-gradient-to-br from-[#0b1221] via-[#101c33] to-[#0f2930] text-white p-7 flex flex-col justify-between shadow-[0_18px_40px_-16px_rgba(11,18,33,0.65)] overflow-y-auto"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
                    {currentCard.word} · {currentCard.ipa}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speak(currentCard.word);
                    }}
                    className="motion-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-teal-200 border border-white/15 text-xs font-semibold hover:bg-white/15"
                  >
                    <Volume2 className="w-4 h-4" />
                    Nghe lại
                  </button>
                </div>

                <div className="text-left space-y-3 py-2">
                  <p className="text-2xl font-extrabold text-teal-300 text-center">{currentCard.viMeaning}</p>
                  <div className="p-3.5 rounded-xl bg-white/[0.07] border border-white/10 text-sm">
                    <p className="font-medium text-white">“{currentCard.exampleEn}”</p>
                    <p className="text-xs text-slate-300 mt-1">{currentCard.exampleVi}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                    {currentCard.collocations.length > 0 && (
                      <p><strong className="text-teal-300">Collocations:</strong> {currentCard.collocations.join(" · ")}</p>
                    )}
                    {currentCard.wordFamily.length > 0 && (
                      <p><strong className="text-teal-300">Word family:</strong> {currentCard.wordFamily.join(", ")}</p>
                    )}
                    {currentCard.synonyms.length > 0 && (
                      <p><strong className="text-teal-300">Đồng nghĩa:</strong> {currentCard.synonyms.join(", ")}</p>
                    )}
                    {currentCard.antonyms.length > 0 && (
                      <p><strong className="text-teal-300">Trái nghĩa:</strong> {currentCard.antonyms.join(", ")}</p>
                    )}
                  </div>
                  {currentCard.confusableNote && (
                    <p className="text-xs p-2.5 rounded-xl bg-amber-500/15 text-amber-200 border border-amber-400/30">
                      <strong>Phân biệt từ dễ nhầm:</strong> {currentCard.confusableNote}
                    </p>
                  )}
                </div>

                <p className="text-center text-[11px] text-slate-400">
                  Chạm để lật lại mặt trước hoặc chọn mức độ ghi nhớ bên dưới
                </p>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="motion-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#131926] text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <RotateCw className="w-3.5 h-3.5" />
              {flipped ? "Lật mặt trước" : "Lật 3D xem nghĩa"}
            </button>
            <button
              type="button"
              onClick={() => recordSrs(currentCard.id, false)}
              className="motion-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 shadow-xs"
            >
              <X className="w-3.5 h-3.5" />
              Chưa nhớ (Ôn lại sau 10 phút)
            </button>
            <button
              type="button"
              onClick={() => recordSrs(currentCard.id, true)}
              className="motion-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold hover:brightness-110 shadow-xs"
            >
              <Check className="w-3.5 h-3.5" />
              Nhớ tốt (Lên mốc SRS kế tiếp)
            </button>
          </div>
        </div>
      ) : tab === "MATCHING" ? (
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">Ghép từ tiếng Anh với nghĩa tiếng Việt ({matchedIds.length}/{matchingSlice.length})</h2>
            <button type="button" onClick={() => { setMatchedIds([]); setSelectedEnId(null); }} className="text-xs font-semibold text-indigo-600 hover:underline">
              Chơi lại bộ này
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              {matchingSlice.map((item) => {
                const done = matchedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={done}
                    onClick={() => setSelectedEnId(item.id)}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm font-semibold transition ${
                      done
                        ? "bg-emerald-50 border-emerald-300 text-emerald-700 opacity-60"
                        : selectedEnId === item.id
                        ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60"
                        : "border-slate-200 dark:border-slate-700 hover:border-indigo-300"
                    }`}
                  >
                    {item.word} <span className="text-xs font-mono text-slate-400">{item.ipa}</span>
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              {matchingMeanings.map((item) => {
                const done = matchedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={done || !selectedEnId}
                    onClick={() => handleMatchMeaning(item)}
                    className={`w-full text-left p-3.5 rounded-xl border text-sm transition ${
                      done
                        ? "bg-emerald-50 border-emerald-300 text-emerald-700 opacity-60"
                        : "border-slate-200 dark:border-slate-700 hover:border-teal-400 disabled:opacity-60"
                    }`}
                  >
                    {item.viMeaning}
                  </button>
                );
              })}
            </div>
          </div>
        </Card>
      ) : currentDrill ? (
        <Card className="p-6 max-w-2xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Luyện từ {drillIdx + 1} / {vocab.length} • Unit {currentDrill.unitId}</span>
            <button type="button" onClick={nextDrill} className="text-indigo-600 font-semibold hover:underline">
              Từ tiếp theo →
            </button>
          </div>

          {tab === "EN_VI" && (
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-xs text-slate-500 mb-1">Chọn nghĩa tiếng Việt đúng của từ:</p>
                <h2 className="text-3xl font-bold">{currentDrill.word}</h2>
                <p className="text-sm font-mono text-indigo-600">{currentDrill.ipa}</p>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {drillChoices.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleDrillChoice(c)}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-left text-sm font-medium hover:border-indigo-500"
                  >
                    {c.viMeaning}
                  </button>
                ))}
              </div>
            </div>
          )}

          {tab === "VI_EN" && (
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-xs text-slate-500 mb-1">Chọn từ tiếng Anh tương ứng với nghĩa:</p>
                <h2 className="text-2xl font-bold text-teal-700 dark:text-teal-300">{currentDrill.viMeaning}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {drillChoices.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleDrillChoice(c)}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-left text-sm font-semibold hover:border-indigo-500"
                  >
                    {c.word} <span className="text-xs font-normal text-slate-400">({c.partOfSpeech})</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {tab === "LISTEN_CHOOSE" && (
            <div className="space-y-4 text-center">
              <p className="text-xs text-slate-500">Bấm nghe phát âm và chọn từ vựng tương ứng:</p>
              <button
                type="button"
                onClick={() => speak(currentDrill.word)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700"
              >
                <Headphones className="w-5 h-5" />
                Phát âm từ vựng
              </button>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {drillChoices.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleDrillChoice(c)}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:border-indigo-500"
                  >
                    {c.word}
                  </button>
                ))}
              </div>
            </div>
          )}

          {tab === "DICTATION" && (
            <form onSubmit={handleDictationSubmit} className="space-y-4 text-center">
              <p className="text-xs text-slate-500">Nghe phát âm (gợi ý nghĩa: <strong>{currentDrill.viMeaning}</strong>) và gõ lại đúng chính tả:</p>
              <button
                type="button"
                onClick={() => speak(currentDrill.word)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700"
              >
                <Volume2 className="w-4 h-4" />
                Nghe lại từ
              </button>
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Gõ chính xác từ tiếng Anh..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              />
              <button type="submit" className="px-5 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700">
                Kiểm tra chính tả
              </button>
            </form>
          )}

          {drillFeedback && (
            <div
              className={`p-4 rounded-xl border text-sm flex items-center justify-between gap-3 ${
                drillFeedback.ok
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200"
                  : "bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/30 dark:text-rose-200"
              }`}
            >
              <span>{drillFeedback.msg}</span>
              <button type="button" onClick={nextDrill} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
                Tiếp tục
              </button>
            </div>
          )}
        </Card>
      ) : null}
    </div>
  );
}
