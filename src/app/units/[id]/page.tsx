"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Volume2,
  Play,
} from "lucide-react";
import {
  Card,
  ErrorState,
  InteractiveQuestionCard,
  LoadingState,
  MasteryStatusBadge,
  PracticeQuestionItem,
  ProvenanceBadge,
} from "@/components/ui/SharedUI";
import { AnimatedProgressBar, SpotlightCard, SPRING_SNAPPY } from "@/components/ui/MotionPrimitives";

interface UnitDetailPayload {
  unit: {
    id: number;
    title: string;
    vietnameseTitle: string;
    overview: string;
    objectives: string[];
    grammarSummary: string[];
    vocabThemes: string[];
  };
  mastery: {
    status: string;
    theoryCompleted: boolean;
    practiceCompleted: number;
    practiceRequired: number;
    miniTestScore: number | null;
    masteryTestScore: number | null;
    retestPassed: boolean;
    masteryScore: number;
    band: { label: string };
  };
  grammarTopics: Array<{
    id: string;
    code: string;
    title: string;
    vietnameseTitle: string;
    concept: string;
    formula: string;
    affirmativeForm: string;
    negativeForm: string;
    questionForm: string;
    vietnameseTraps: string[];
    examples: Array<{ en: string; vi: string }>;
    sourceType: string;
  }>;
  vocabulary: Array<{
    id: string;
    word: string;
    partOfSpeech: string;
    ipa: string;
    viPhonetic: string;
    viMeaning: string;
    exampleEn: string;
    exampleVi: string;
    sourceType: string;
  }>;
  readingPassages: Array<{ id: string; code: string; title: string; topic: string; difficulty: number; sourceType: string }>;
  listeningLessons: Array<{ id: string; code: string; title: string; format: string; scenarioVi: string }>;
  speakingTopics: Array<{ id: string; code: string; category: string; questionEn: string; questionVi: string }>;
  examTemplates: Array<{ id: string; code: string; title: string; examType: string; durationMinutes: number; passingScore: number }>;
  practiceQuestions: PracticeQuestionItem[];
  mistakes: Array<{
    id: string;
    topic: string;
    errorCategory: string;
    userWrongAnswer: string;
    correctAnswer: string;
    mistakeCount: number;
    resolved: boolean;
  }>;
}

type TabKey = "OVERVIEW" | "GRAMMAR" | "VOCABULARY" | "SKILLS" | "PRACTICE" | "TESTS_MISTAKES";

export default function UnitDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const unitId = params.id;

  const [data, setData] = useState<UnitDetailPayload | null>(null);
  const [tab, setTab] = useState<TabKey>("OVERVIEW");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [markingTheory, setMarkingTheory] = useState(false);
  const [qIdx, setQIdx] = useState(0);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/units/${unitId}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải dữ liệu Unit");
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi kết nối");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [unitId]);

  const toggleTheoryComplete = async () => {
    if (!data) return;
    setMarkingTheory(true);
    try {
      const res = await fetch(`/api/units/${unitId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theoryCompleted: !data.mastery.theoryCompleted }),
      });
      if (res.ok) await load();
    } finally {
      setMarkingTheory(false);
    }
  };

  const launchUnitExam = async (examTemplateId: string) => {
    const res = await fetch("/api/exams/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ examTemplateId }),
    });
    const json = await res.json();
    if (!res.ok) {
      alert(json.error || "Không thể khởi chạy bài kiểm tra.");
      return;
    }
    router.push(`/mock-tests/${json.attemptId}`);
  };

  const speakWord = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  };

  if (loading) return <LoadingState message={`Đang tải chi tiết Unit ${unitId}...`} />;
  if (error || !data) return <ErrorState message={error || "Không tìm thấy Unit"} onRetry={load} />;

  const unresolvedCount = data.mistakes.filter((m) => !m.resolved).length;

  const guidedSteps: Array<{
    num: string;
    label: string;
    done: boolean;
    targetTab: TabKey;
    hint: string;
  }> = [
    {
      num: "1",
      label: "Học Ngữ pháp & Từ vựng",
      done: data.mastery.theoryCompleted,
      targetTab: "GRAMMAR",
      hint: `${data.grammarTopics.length} ngữ pháp · ${data.vocabulary.length} từ`,
    },
    {
      num: "2",
      label: "Luyện Đọc · Nghe · Nói",
      done: data.mastery.theoryCompleted && data.mastery.practiceCompleted > 0,
      targetTab: "SKILLS",
      hint: `${data.readingPassages.length} đọc · ${data.listeningLessons.length} nghe`,
    },
    {
      num: "3",
      label: `Thực hành (${data.mastery.practiceCompleted}/${data.mastery.practiceRequired})`,
      done: data.mastery.practiceCompleted >= data.mastery.practiceRequired,
      targetTab: "PRACTICE",
      hint: "Tối thiểu 10 câu có sửa lỗi",
    },
    {
      num: "4",
      label: "Mini & Mastery Test ≥90%",
      done: (data.mastery.masteryTestScore ?? 0) >= 90 && unresolvedCount === 0,
      targetTab: "TESTS_MISTAKES",
      hint: unresolvedCount > 0 ? `Còn ${unresolvedCount} lỗi tồn` : "Chốt điểm mở Unit sau",
    },
  ];

  const tabs: Array<{ key: TabKey; label: string }> = [
    { key: "OVERVIEW", label: "Tổng quan" },
    { key: "GRAMMAR", label: `Ngữ pháp (${data.grammarTopics.length})` },
    { key: "VOCABULARY", label: `Từ vựng (${data.vocabulary.length})` },
    { key: "SKILLS", label: "Đọc · Nghe · Nói" },
    { key: "PRACTICE", label: `Thực hành (${data.practiceQuestions.length})` },
    { key: "TESTS_MISTAKES", label: `Kiểm tra & Lỗi (${unresolvedCount})` },
  ];

  return (
    <div className="space-y-6">
      <Link
        href="/units"
        className="group inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-150 group-hover:-translate-x-0.5" />
        Tất cả Unit 1–10
      </Link>

      {/* Rich Atmospheric Unit Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0b1221] text-white p-6 sm:p-7 border border-slate-800 shadow-lg">
        <div aria-hidden="true" className="hero-orb-a pointer-events-none absolute -top-24 -right-12 w-72 h-72 rounded-full bg-teal-500/20 blur-3xl" />
        <div aria-hidden="true" className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30">
                Top Notch 2 • Unit {data.unit.id}
              </span>
              <MasteryStatusBadge status={data.mastery.status} score={data.mastery.masteryScore} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Unit {data.unit.id}: {data.unit.title}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              {data.unit.vietnameseTitle} — {data.unit.overview}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheoryComplete}
              disabled={markingTheory}
              className={`motion-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border ${
                data.mastery.theoryCompleted
                  ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-200"
                  : "bg-white/10 border-white/20 text-white hover:bg-white/15"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {data.mastery.theoryCompleted ? "Đã học xong lý thuyết" : "Đánh dấu đã học lý thuyết"}
            </button>
            <div className="w-full sm:w-48">
              <div className="flex justify-between text-[11px] text-slate-300 mb-1 tabular-nums">
                <span>Tiến độ Mastery Unit</span>
                <strong className="text-teal-300">{data.mastery.masteryScore}%</strong>
              </div>
              <AnimatedProgressBar
                percent={data.mastery.masteryScore}
                heightClass="h-2"
                trackClass="bg-white/15"
                barClass="bg-gradient-to-r from-teal-400 to-sky-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Guided 4-Step Study Sequence Bar */}
      <Card className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x-0 sm:divide-x divide-slate-200/80 dark:divide-slate-800 overflow-hidden">
        {guidedSteps.map((s) => (
          <button
            key={s.num}
            type="button"
            onClick={() => setTab(s.targetTab)}
            className={`p-4 text-left transition-colors duration-150 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-start gap-2.5 ${
              tab === s.targetTab ? "bg-teal-50/70 dark:bg-teal-500/10" : ""
            }`}
          >
            {s.done ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            ) : (
              <span className="w-5 h-5 rounded-md bg-gradient-to-br from-teal-500 to-blue-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                {s.num}
              </span>
            )}
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{s.label}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{s.hint}</p>
            </div>
          </button>
        ))}
      </Card>

      {/* Magnetic Sliding Pill Tab Bar (layoutId) */}
      <div
        role="tablist"
        aria-label="Các phần học trong Unit"
        className="flex gap-1.5 overflow-x-auto p-1.5 rounded-2xl bg-slate-200/60 dark:bg-[#0e1422] border border-slate-200/80 dark:border-slate-800"
      >
        {tabs.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setTab(t.key)}
              className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                active
                  ? "text-white"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="unit-detail-active-tab"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 shadow-xs"
                />
              )}
              <span className="relative z-10">{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Smooth Animated Tab Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          {tab === "OVERVIEW" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Mục tiêu học tập (Learning Objectives)
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  {data.unit.objectives.map((o) => (
                    <li key={o} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{o}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800">
                  <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                    Trọng tâm ngữ pháp &amp; từ vựng
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {[...data.unit.grammarSummary, ...data.unit.vocabThemes].join(" · ")}
                  </p>
                </div>
              </Card>

              <Card className="p-6 space-y-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Điều kiện đạt Mastery Unit {data.unit.id}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Hoàn tất đủ 5 tiêu chí thực chất dưới đây để mở khóa Unit kế tiếp:
                  </p>
                </div>
                <ul className="divide-y divide-slate-200/80 dark:divide-slate-800 text-sm">
                  {[
                    {
                      label: "1. Học xong lý thuyết Unit",
                      met: data.mastery.theoryCompleted,
                      value: data.mastery.theoryCompleted ? "Đạt" : "Chưa xong",
                    },
                    {
                      label: "2. Hoàn thành bài tập thực hành",
                      met: data.mastery.practiceCompleted >= data.mastery.practiceRequired,
                      value: `${data.mastery.practiceCompleted}/${data.mastery.practiceRequired} câu`,
                    },
                    {
                      label: "3. Điểm Mini Test",
                      met: (data.mastery.miniTestScore ?? 0) >= 80,
                      value: data.mastery.miniTestScore !== null ? `${data.mastery.miniTestScore}%` : "Chưa làm",
                    },
                    {
                      label: "4. Điểm Mastery Test (≥90%)",
                      met: (data.mastery.masteryTestScore ?? 0) >= 90,
                      value: data.mastery.masteryTestScore !== null ? `${data.mastery.masteryTestScore}%` : "Chưa làm",
                    },
                    {
                      label: "5. Xóa sạch lỗi sai & Retest câu mới",
                      met: unresolvedCount === 0,
                      value: unresolvedCount === 0 ? "Sạch lỗi" : `${unresolvedCount} lỗi tồn`,
                    },
                  ].map((row) => (
                    <li key={row.label} className="py-3 flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                        {row.met ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0" />
                        )}
                        {row.label}
                      </span>
                      <strong className="text-xs font-bold tabular-nums text-slate-900 dark:text-white">
                        {row.value}
                      </strong>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          )}

          {tab === "GRAMMAR" && (
            <div className="space-y-5">
              {data.grammarTopics.map((g) => (
                <Card key={g.id} className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <span className="text-xs font-mono font-bold text-teal-700 dark:text-teal-400">{g.code}</span>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">{g.title}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{g.vietnameseTitle}</p>
                    </div>
                    <ProvenanceBadge sourceType={g.sourceType} />
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-300 max-w-[70ch] leading-relaxed">{g.concept}</p>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0e1422] border border-slate-200/80 dark:border-slate-800 font-mono text-xs space-y-1.5 text-slate-800 dark:text-slate-200">
                    <p><strong className="font-sans text-teal-700 dark:text-teal-400">Công thức:</strong> {g.formula}</p>
                    <p><strong className="font-sans text-slate-500">(+):</strong> {g.affirmativeForm}</p>
                    <p><strong className="font-sans text-slate-500">(-):</strong> {g.negativeForm}</p>
                    <p><strong className="font-sans text-slate-500">(?):</strong> {g.questionForm}</p>
                  </div>

                  {g.vietnameseTraps.length > 0 && (
                    <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/60 text-xs space-y-1">
                      <p className="font-bold text-amber-900 dark:text-amber-300">Bẫy người Việt thường mắc:</p>
                      {g.vietnameseTraps.map((t) => (
                        <p key={t} className="text-amber-900/90 dark:text-amber-200/90 leading-relaxed">• {t}</p>
                      ))}
                    </div>
                  )}

                  <div>
                    <Link
                      href={`/grammar?unitId=${data.unit.id}`}
                      className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
                    >
                      Mở bài giảng chi tiết &amp; 8 dạng bài tập trong Grammar Academy →
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {tab === "VOCABULARY" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {data.vocabulary.length} từ vựng chuẩn hóa kèm IPA, phiên âm hỗ trợ, ví dụ và phát âm.
                </p>
                <Link
                  href={`/vocabulary?unitId=${data.unit.id}`}
                  className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
                >
                  Luyện Flashcards 3D &amp; SRS Unit {data.unit.id} →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {data.vocabulary.map((v) => (
                  <SpotlightCard key={v.id} spotlightColor="rgba(13, 148, 136, 0.13)" className="p-4">
                    <div className="flex flex-col justify-between gap-2 h-full">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-base text-slate-900 dark:text-white">{v.word}</span>
                            <span className="text-xs text-slate-500 dark:text-slate-400 italic">{v.partOfSpeech}</span>
                          </div>
                          <p className="text-xs text-teal-700 dark:text-teal-400 font-mono mt-0.5">
                            {v.ipa} <span className="text-slate-400 font-sans">({v.viPhonetic})</span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakWord(v.word)}
                          aria-label={`Phát âm ${v.word}`}
                          className="motion-btn w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-500/15 border border-teal-200/70 dark:border-teal-500/30 flex items-center justify-center hover:bg-teal-100 dark:hover:bg-teal-500/25 shrink-0"
                        >
                          <Volume2 className="w-4 h-4 text-teal-700 dark:text-teal-300" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{v.viMeaning}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        “{v.exampleEn}” — {v.exampleVi}
                      </p>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          )}

          {tab === "SKILLS" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <SpotlightCard spotlightColor="rgba(14, 165, 233, 0.12)" className="p-5">
                <div className="flex flex-col justify-between gap-4 h-full">
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Reading Lab ({data.readingPassages.length} bài)
                    </h3>
                    <ul className="divide-y divide-slate-200/80 dark:divide-slate-800">
                      {data.readingPassages.map((p) => (
                        <li key={p.id} className="py-2.5 space-y-1">
                          <p className="text-[11px] font-mono text-sky-600 dark:text-sky-400">{p.code}</p>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">{p.title}</p>
                          <ProvenanceBadge sourceType={p.sourceType} />
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={`/reading?unitId=${data.unit.id}`}
                    className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    Mở toàn bộ bài đọc Unit {data.unit.id} →
                  </Link>
                </div>
              </SpotlightCard>

              <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.12)" className="p-5">
                <div className="flex flex-col justify-between gap-4 h-full">
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Listening Lab ({data.listeningLessons.length} bài)
                    </h3>
                    <ul className="divide-y divide-slate-200/80 dark:divide-slate-800">
                      {data.listeningLessons.map((l) => (
                        <li key={l.id} className="py-2.5 space-y-1">
                          <p className="text-[11px] font-mono text-amber-600 dark:text-amber-400">
                            {l.code} · {l.format}
                          </p>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">{l.title}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{l.scenarioVi}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={`/listening?unitId=${data.unit.id}`}
                    className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    Mở phòng luyện nghe Unit {data.unit.id} →
                  </Link>
                </div>
              </SpotlightCard>

              <SpotlightCard spotlightColor="rgba(244, 63, 94, 0.12)" className="p-5">
                <div className="flex flex-col justify-between gap-4 h-full">
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Speaking &amp; Posters ({data.speakingTopics.length} mục)
                    </h3>
                    <ul className="divide-y divide-slate-200/80 dark:divide-slate-800">
                      {data.speakingTopics.slice(0, 5).map((s) => (
                        <li key={s.id} className="py-2.5 space-y-1">
                          <p className="text-[11px] font-bold text-rose-600 dark:text-rose-400">{s.category}</p>
                          <p className="text-xs font-semibold text-slate-900 dark:text-white line-clamp-2">
                            {s.questionEn}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={`/speaking?unitId=${data.unit.id}`}
                    className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    Mở Speaking Simulator Unit {data.unit.id} →
                  </Link>
                </div>
              </SpotlightCard>
            </div>
          )}

          {tab === "PRACTICE" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                  Câu <strong>{qIdx + 1}</strong> / {data.practiceQuestions.length} · Hoàn thành ≥10 câu để đủ điều kiện Mastery
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={qIdx === 0}
                    onClick={() => setQIdx((i) => Math.max(0, i - 1))}
                    className="motion-btn px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131926] text-xs font-semibold disabled:opacity-40"
                  >
                    Câu trước
                  </button>
                  <button
                    type="button"
                    disabled={qIdx >= data.practiceQuestions.length - 1}
                    onClick={() => setQIdx((i) => Math.min(data.practiceQuestions.length - 1, i + 1))}
                    className="motion-btn px-3.5 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 text-white text-xs font-bold hover:brightness-110 disabled:opacity-40"
                  >
                    Câu tiếp theo
                  </button>
                </div>
              </div>
              {data.practiceQuestions[qIdx] && (
                <InteractiveQuestionCard
                  question={data.practiceQuestions[qIdx]}
                  onAnswered={() => {
                    fetch(`/api/units/${unitId}`)
                      .then((r) => r.json())
                      .then((j) => setData(j))
                      .catch(() => {});
                  }}
                />
              )}
            </div>
          )}

          {tab === "TESTS_MISTAKES" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <ClipboardCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Kiểm tra đánh giá Unit {data.unit.id}
                  </h2>
                </div>
                <ul className="divide-y divide-slate-200/80 dark:divide-slate-800">
                  {data.examTemplates.map((tpl) => (
                    <li key={tpl.id} className="py-3.5 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wide text-teal-700 dark:text-teal-400">
                          {tpl.examType}
                        </p>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{tpl.title}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                          {tpl.durationMinutes} phút · Đạt ≥{tpl.passingScore}%
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => launchUnitExam(tpl.id)}
                        className="motion-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 text-white text-xs font-bold hover:brightness-110 shrink-0"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Làm bài
                      </button>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-500" />
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      Tổng kết lỗi sai Unit {data.unit.id}
                    </h2>
                  </div>
                  <Link href="/mistakes" className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline">
                    Mở Fix My Weaknesses →
                  </Link>
                </div>
                {data.mistakes.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
                    Chưa có lỗi sai nào trong Unit {data.unit.id}.
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-200/80 dark:divide-slate-800 max-h-80 overflow-y-auto">
                    {data.mistakes.map((m) => (
                      <li key={m.id} className="py-3 text-xs space-y-1">
                        <div className="flex justify-between gap-2">
                          <span className="font-bold text-slate-900 dark:text-white">{m.topic}</span>
                          <span className={m.resolved ? "text-emerald-600 font-semibold" : "text-rose-600 font-semibold"}>
                            {m.resolved ? "Đã khắc phục" : `Sai ${m.mistakeCount} lần`}
                          </span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400">
                          Sai: <span className="text-rose-600 line-through">{m.userWrongAnswer}</span> → Chuẩn:{" "}
                          <strong className="text-emerald-600 dark:text-emerald-400">{m.correctAnswer}</strong>
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
