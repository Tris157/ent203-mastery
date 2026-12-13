"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Zap, Printer, ArrowRight, AlertTriangle } from "lucide-react";
import { Card, ErrorState, LoadingState, PageHeader } from "@/components/ui/SharedUI";

interface CramPayload {
  horizons: Array<{ id: string; labelVi: string; totalMinutes: number; summaryVi: string }>;
  horizon: { id: string; labelVi: string; totalMinutes: number; summaryVi: string };
  learnerSnapshot: {
    weakUnits: Array<{ unitId: number; title: string; masteryScore: number }>;
    weakestSkill: { skill: string; score: number };
    unresolvedMistakeCount: number;
    dueVocabCount: number;
    latestExamScore: number | null;
    latestExamTitle: string | null;
  };
  blocks: Array<{
    order: number;
    titleVi: string;
    minutes: number;
    priority: string;
    reasonVi: string;
    actionHref: string;
    actionLabelVi: string;
  }>;
  formulaSheet: Array<{
    code: string;
    unitId: number;
    title: string;
    vietnameseTitle: string;
    isBooster: boolean;
    formula: string;
    affirmativeForm: string;
    negativeForm: string;
    questionForm: string;
    signals: string[];
    traps: string[];
  }>;
}

export default function CramModePage() {
  const [horizon, setHorizon] = useState("1h");
  const [data, setData] = useState<CramPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async (h = horizon) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/cram?horizon=${h}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải Cram Mode");
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi kết nối");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load("1h");
  }, []);

  if (loading) return <LoadingState message="Đang lập kế hoạch ôn thi cấp tốc theo điểm yếu thực tế..." />;
  if (error || !data) return <ErrorState message={error || "Không tải được Cram Mode"} onRetry={() => load()} />;

  return (
    <div className="space-y-6">
      <PageHeader
        badge="MODULE XV • 8 CHẾ ĐỘ ÔN THI CẤP TỐC & TỔNG HỢP CÔNG THỨC"
        title="Cram Mode — Ôn thi Cấp tốc Thông minh"
        subtitle="Tự động lập kế hoạch ưu tiên thẳng vào lỗi sai chưa khắc phục, Unit điểm thấp nhất và từ vựng sắp quên thay vì bắt đọc lại toàn bộ giáo trình."
        actions={
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:bg-slate-50"
          >
            <Printer className="w-4 h-4" />
            In bảng công thức Unit 1–10
          </button>
        }
      />

      {/* 8 Time Horizon Selector */}
      <Card className="p-4 no-print space-y-3">
        <p className="text-xs font-bold uppercase text-slate-500">Chọn thời gian còn lại trước giờ thi ENT203:</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {data.horizons.map((h) => (
            <button
              key={h.id}
              type="button"
              onClick={() => {
                setHorizon(h.id);
                load(h.id);
              }}
              className={`px-3 py-2.5 rounded-xl text-xs font-bold transition border ${
                horizon === h.id
                  ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                  : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-amber-400"
              }`}
            >
              {h.labelVi}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          <Zap className="w-3.5 h-3.5 inline text-amber-500 mr-1" />
          <strong>Chiến lược ({data.horizon.labelVi}):</strong> {data.horizon.summaryVi}
        </p>
      </Card>

      {/* Personalized Priority Plan */}
      <div className="space-y-3 no-print">
        <h2 className="text-base font-bold">Lộ trình ưu tiên dành riêng cho bạn ({data.horizon.labelVi})</h2>
        {data.blocks.map((b) => (
          <Card key={b.order} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                  {b.order}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    b.priority === "CRITICAL"
                      ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                      : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                  }`}
                >
                  {b.priority} • {b.minutes} phút
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{b.titleVi}</h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 pl-8">{b.reasonVi}</p>
            </div>
            <Link
              href={b.actionHref}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 shrink-0"
            >
              {b.actionLabelVi}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Card>
        ))}
      </div>

      {/* Printable Quick Grammar Formula Cheat Sheet (Units 1–10) */}
      <Card className="p-6 space-y-4">
        <div id="formula-sheet" className="border-b border-slate-200 dark:border-slate-800 pb-3">
          <h2 className="text-lg font-bold">Bảng Tổng hợp Công thức Grammar Unit 1–10 (Xem nhanh trước giờ thi)</h2>
          <p className="text-xs text-slate-500">
            Toàn bộ {data.formulaSheet.length} công thức chuẩn đã kiểm định (sửa sạch lỗi Studocu), kèm dấu hiệu nhận biết & bẫy mất điểm.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.formulaSheet.map((f) => (
            <div key={f.code} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs break-inside-avoid">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  Unit {f.unitId} • {f.code} {f.isBooster ? "(Booster)" : ""}
                </span>
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{f.vietnameseTitle}</p>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 font-mono text-[11px] space-y-0.5">
                <p><strong>Core:</strong> {f.formula}</p>
                <p><strong>(+):</strong> {f.affirmativeForm}</p>
                <p><strong>(-):</strong> {f.negativeForm}</p>
                <p><strong>(?):</strong> {f.questionForm}</p>
              </div>
              {f.signals.length > 0 && (
                <p><strong>Dấu hiệu:</strong> {f.signals.slice(0, 6).join(", ")}</p>
              )}
              {f.traps[0] && (
                <p className="text-rose-700 dark:text-rose-300 flex items-start gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{f.traps[0]}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
