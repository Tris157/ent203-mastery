"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Lock, Unlock, Play, Clock, AlertCircle, History } from "lucide-react";
import { Card, ErrorState, LoadingState, PageHeader } from "@/components/ui/SharedUI";

interface ExamTemplateRow {
  id: string;
  code: string;
  title: string;
  examType: string;
  unitId: number | null;
  description: string;
  isSimulatedNotice: string;
  durationMinutes: number;
  totalQuestions: number;
  passingScore: number;
  listeningMaxReplays: number;
  difficulty: number;
  requiresMasteryGate: boolean;
  locked: boolean;
}

interface ExamAttemptRow {
  id: string;
  code: string;
  title: string;
  examType: string;
  passingScore: number;
  status: string;
  startedAt: string;
  submittedAt: string | null;
  timeSpentSec: number;
  totalScore: number | null;
  correctCount: number | null;
  wrongCount: number | null;
  unansweredCount: number | null;
}

interface ExamsPayload {
  unlockStatus: {
    unlocked: boolean;
    unitsMastered: number;
    unresolvedMistakes: number;
    requirements: Array<{ key: string; labelVi: string; met: boolean; current: string; target: string }>;
  };
  activeAttempt: { id: string; title: string; expiresAt: string } | null;
  templates: ExamTemplateRow[];
  attempts: ExamAttemptRow[];
}

export default function MockTestCenterPage() {
  const router = useRouter();
  const [data, setData] = useState<ExamsPayload | null>(null);
  const [tab, setTab] = useState<"FINAL_MOCK" | "DIAGNOSTIC" | "MASTERY_TEST" | "MINI_TEST" | "HISTORY">("FINAL_MOCK");
  const [startingId, setStartingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/exams");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải Mock Test Center");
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

  const handleStart = async (tpl: ExamTemplateRow) => {
    setStartingId(tpl.id);
    try {
      const res = await fetch("/api/exams/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ examTemplateId: tpl.id }),
      });
      const json = await res.json();
      if (!res.ok) {
        alert(json.error || "Không thể mở bài thi.");
        return;
      }
      router.push(`/mock-tests/${json.attemptId}`);
    } finally {
      setStartingId(null);
    }
  };

  if (loading) return <LoadingState message="Đang kiểm tra cổng mở khóa Mock Test..." />;
  if (error || !data) return <ErrorState message={error || "Không tải được dữ liệu"} onRetry={load} />;

  const filteredTemplates = data.templates.filter((t) => t.examType === tab);

  return (
    <div className="space-y-6">
      <PageHeader
        badge="MODULE XIII • STRICT EXAM ENGINE & MASTERY GATE"
        title="Mock Test Center — Trung tâm Thi thử ENT203"
        subtitle="Gồm 1 Diagnostic Test đầu vào, 10 Mini Test, 10 Unit Mastery Test và 5 bộ Final Mock Test mô phỏng mới 100% (chỉ mở khóa sau khi hoàn thành chuẩn Mastery ≥90% cả 10 Unit)."
      />

      {/* Transparent Simulation Disclaimer */}
      <div className="p-3.5 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 text-xs text-sky-900 dark:text-sky-200 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-sky-600" />
        <p>
          <strong>Công bố minh bạch:</strong> Do chưa có bộ đề Final Exam chính thức lưu hành của Đại học FPT, toàn bộ 5 bộ Final Mock Test trên nền tảng là <strong>đề thi mô phỏng tự biên soạn hoàn toàn mới</strong> bám sát giáo trình Top Notch 2 (Unit 1–10), không dùng lại nguyên xi câu luyện tập đã học thuộc và không khẳng định là đề thi thật.
        </p>
      </div>

      {/* Resume Active Exam Banner */}
      {data.activeAttempt && (
        <Card className="p-4 border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-amber-900 dark:text-amber-200">
              Bạn đang có phiên thi chưa nộp: {data.activeAttempt.title}
            </p>
            <p className="text-xs text-amber-800 dark:text-amber-300">
              Các đáp án đã chọn và đồng hồ vẫn được bảo toàn an toàn trên máy chủ.
            </p>
          </div>
          <Link
            href={`/mock-tests/${data.activeAttempt.id}`}
            className="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-700"
          >
            Quay lại phòng thi →
          </Link>
        </Card>
      )}

      {/* Final Mock Mastery Unlock Gate */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            {data.unlockStatus.unlocked ? (
              <Unlock className="w-5 h-5 text-emerald-600" />
            ) : (
              <Lock className="w-5 h-5 text-rose-500" />
            )}
            <h2 className="text-base font-bold">
              Cổng điều kiện mở khóa 5 đề Final Mock Test ({data.unlockStatus.unlocked ? "ĐÃ MỞ KHÓA" : "ĐANG KHÓA"})
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Diagnostic Test, Mini Test & Unit Mastery Test luôn mở để bạn đánh giá từng chặng.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {data.unlockStatus.requirements.map((req) => (
            <div
              key={req.key}
              className={`p-3 rounded-xl border text-xs flex items-start justify-between gap-2 ${
                req.met
                  ? "bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800"
                  : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700"
              }`}
            >
              <div className="flex items-start gap-2">
                <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${req.met ? "text-emerald-600" : "text-slate-400"}`} />
                <span>{req.labelVi}</span>
              </div>
              <strong className="font-mono shrink-0">{req.current}</strong>
            </div>
          ))}
        </div>
      </Card>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["FINAL_MOCK", "5 Bộ Final Mock Test"],
            ["DIAGNOSTIC", "Diagnostic Đầu vào"],
            ["MASTERY_TEST", "10 Unit Mastery Test (≥90%)"],
            ["MINI_TEST", "10 Unit Mini Test"],
            ["HISTORY", `Lịch sử thi (${data.attempts.length})`],
          ] as const
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
              tab === k
                ? "bg-indigo-600 text-white"
                : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {tab === "HISTORY" ? (
        <Card className="p-6">
          <h3 className="text-base font-bold mb-4 flex items-center gap-2">
            <History className="w-4 h-4 text-indigo-600" />
            Lịch sử tất cả bài thi đã làm
          </h3>
          {data.attempts.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">Bạn chưa làm bài kiểm tra nào.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-slate-500 border-b border-slate-200 dark:border-slate-800">
                    <th className="py-2 pr-3">Đề thi</th>
                    <th className="py-2 px-3">Trạng thái</th>
                    <th className="py-2 px-3">Điểm</th>
                    <th className="py-2 px-3">Đúng / Sai / Bỏ trống</th>
                    <th className="py-2 pl-3 text-right">Hành động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {data.attempts.map((a) => (
                    <tr key={a.id}>
                      <td className="py-2.5 pr-3 font-semibold">{a.title}</td>
                      <td className="py-2.5 px-3 text-xs">{a.status}</td>
                      <td className="py-2.5 px-3 font-bold text-indigo-600">
                        {a.totalScore !== null ? `${a.totalScore}%` : "Đang làm"}
                      </td>
                      <td className="py-2.5 px-3 text-xs">
                        {a.correctCount ?? "-"} / {a.wrongCount ?? "-"} / {a.unansweredCount ?? "-"}
                      </td>
                      <td className="py-2.5 pl-3 text-right">
                        <Link href={`/mock-tests/${a.id}`} className="text-xs font-semibold text-indigo-600 hover:underline">
                          {a.status === "IN_PROGRESS" ? "Tiếp tục thi →" : "Xem báo cáo →"}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTemplates.map((tpl) => (
            <Card key={tpl.id} className="p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-indigo-600">{tpl.code}</span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {tpl.durationMinutes} phút • {tpl.totalQuestions} câu
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{tpl.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{tpl.description}</p>
                <p className="text-[11px] text-slate-500">
                  Chuẩn đạt: <strong>≥{tpl.passingScore}%</strong> • Nghe tối đa: <strong>{tpl.listeningMaxReplays} lượt</strong> • Độ khó {tpl.difficulty}/5
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                {tpl.locked ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600">
                    <Lock className="w-4 h-4" />
                    Cần đạt Mastery Gate 90% để mở khóa
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                    <Unlock className="w-4 h-4" />
                    Sẵn sàng thi nghiêm túc
                  </span>
                )}
                <button
                  type="button"
                  disabled={tpl.locked || startingId === tpl.id}
                  onClick={() => handleStart(tpl)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 disabled:opacity-40"
                >
                  <Play className="w-3.5 h-3.5" />
                  {startingId === tpl.id ? "Đang tạo đề..." : "Bắt đầu thi"}
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
