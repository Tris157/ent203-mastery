"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Card, EmptyState, ErrorState, LoadingState, PageHeader } from "@/components/ui/SharedUI";

interface AnalyticsPayload {
  summary: {
    overallProgramProgress: number;
    unitsMastered: number;
    avgMasteryScore: number;
    unresolvedMistakes: number;
    resolvedMistakes: number;
    totalAnswers: number;
    distinctQuestionsAnswered: number;
    totalStudyMinutes: number;
    completedExamsCount: number;
  };
  skillMastery: {
    GRAMMAR: number;
    VOCABULARY: number;
    READING: number;
    LISTENING: number;
    SPEAKING: number;
    speakingStatus: string;
  };
  examReadiness: {
    score: number;
    band: { label: string };
    disclaimerVi: string;
  };
  unitProgress: Array<{
    unitId: number;
    title: string;
    status: string;
    masteryScore: number;
    miniTestScore: number | null;
    masteryTestScore: number | null;
    practiceCompleted: number;
  }>;
  progressChart: Array<{ index: number; date: string; title: string; score: number }>;
}

export default function ExamAnalyticsPage() {
  const [data, setData] = useState<AnalyticsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/dashboard");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải Exam Analytics");
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi kết nối");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingState message="Đang tính toán phân tích năng lực thực tế..." />;
  if (error || !data) return <ErrorState message={error || "Không có dữ liệu"} onRetry={load} />;

  const radarData = [
    { skill: "Grammar", score: data.skillMastery.GRAMMAR },
    { skill: "Vocabulary", score: data.skillMastery.VOCABULARY },
    { skill: "Reading", score: data.skillMastery.READING },
    { skill: "Listening", score: data.skillMastery.LISTENING },
    { skill: "Speaking", score: data.skillMastery.SPEAKING },
  ];

  const unitBarData = data.unitProgress.map((u) => ({
    unit: `U${u.unitId}`,
    mastery: u.masteryScore,
  }));

  const weakestUnits = [...data.unitProgress].sort((a, b) => a.masteryScore - b.masteryScore).slice(0, 3);

  return (
    <div className="space-y-6">
      <PageHeader
        badge="MODULE XIV • REAL ASSESSMENT ANALYTICS"
        title="Exam Analytics — Phân tích Năng lực & Độ sẵn sàng Thi"
        subtitle="100% số liệu trích xuất từ lịch sử làm bài, Sổ tay lỗi sai và các bài kiểm tra thật trong cơ sở dữ liệu — tuyệt đối không dùng số liệu giả."
      />

      {/* Readiness Banner */}
      <Card className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase text-indigo-600">Exam Readiness Index (Thực tế)</span>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-extrabold">{data.examReadiness.score}/100</span>
            <span className="text-sm font-semibold px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
              {data.examReadiness.band.label}
            </span>
          </div>
          <p className="text-xs text-slate-500 max-w-2xl">{data.examReadiness.disclaimerVi}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-center shrink-0">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <p className="text-[11px] text-slate-500">Câu đã làm</p>
            <p className="text-lg font-bold">{data.summary.distinctQuestionsAnswered}</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <p className="text-[11px] text-slate-500">Bài thi đã nộp</p>
            <p className="text-lg font-bold">{data.summary.completedExamsCount}</p>
          </div>
        </div>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-6">
          <h2 className="text-base font-bold mb-1">Biểu đồ Radar 5 Kỹ năng ENT203</h2>
          <p className="text-xs text-slate-500 mb-3">Mục tiêu mở khóa Final Mock Test: đạt ≥90% ở mọi kỹ năng.</p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="skill" tick={{ fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar name="Mastery %" dataKey="score" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.35} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-base font-bold mb-1">Phân bố Mastery theo 10 Unit (%)</h2>
          <p className="text-xs text-slate-500 mb-3">Phát hiện ngay những Unit còn rỗng kiến thức để ưu tiên ôn tập.</p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={unitBarData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                <XAxis dataKey="unit" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="mastery" name="Mastery %" fill="#0d9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Priority Weak Units */}
      <Card className="p-6 space-y-4">
        <h2 className="text-base font-bold">3 Unit cần ưu tiên cải thiện nhất hiện tại</h2>
        {data.summary.totalAnswers === 0 ? (
          <EmptyState
            title="Chưa có dữ liệu làm bài"
            description="Hãy bắt đầu với Diagnostic Test hoặc Practice Arena để hệ thống phân tích điểm mạnh/yếu chính xác của riêng bạn."
            action={
              <Link href="/mock-tests" className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold">
                Vào Mock Test Center
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {weakestUnits.map((u) => (
              <div key={u.unitId} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-indigo-600">Unit {u.unitId}</span>
                  <span className="text-sm font-extrabold text-rose-600">{u.masteryScore}%</span>
                </div>
                <p className="text-sm font-bold">{u.title}</p>
                <p className="text-xs text-slate-500">
                  Bài tập đã làm: {u.practiceCompleted} câu • Mastery Test: {u.masteryTestScore ?? "Chưa làm"}%
                </p>
                <Link
                  href={`/units/${u.unitId}`}
                  className="inline-block text-xs font-semibold text-indigo-600 hover:underline pt-1"
                >
                  Ôn ngay Unit {u.unitId} →
                </Link>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
