"use client";

import React, { useEffect, useState } from "react";
import {
  Shield,
  CheckCircle2,
  Plus,
  Download,
  Upload,
  Database,
  FileWarning,
  LogIn,
  Trash2,
} from "lucide-react";
import { Card, LoadingState, PageHeader } from "@/components/ui/SharedUI";

interface AdminOverview {
  admin: { name: string; email: string };
  stats: Record<string, number>;
  sourceDocuments: Array<{
    id: string;
    code: string;
    filename: string;
    title: string;
    pageCount: number;
    levelAlignment: string;
    auditStatus: string;
    errorsFound: number;
    notes: string;
  }>;
  revisions: Array<{
    id: string;
    entityType: string;
    action: string;
    summary: string;
    createdAt: string;
  }>;
  pendingQuestions: Array<{
    id: string;
    code: string;
    unitId: number;
    skill: string;
    prompt: string;
    correctAnswer: string;
    explanationVi: string;
    verificationStatus: string;
    published: boolean;
  }>;
  units: Array<{ id: number; title: string; vietnameseTitle: string; masteryThreshold: number }>;
  examTemplates: Array<{
    id: string;
    code: string;
    title: string;
    examType: string;
    durationMinutes: number;
    passingScore: number;
    requiresMasteryGate: boolean;
  }>;
}

export default function AdminManagementPage() {
  const [data, setData] = useState<AdminOverview | null>(null);
  const [needsLogin, setNeedsLogin] = useState(false);
  const [email, setEmail] = useState("admin@ent203.fpt.local");
  const [password, setPassword] = useState("");
  const [loginErr, setLoginErr] = useState<string | null>(null);
  const [tab, setTab] = useState<"MODERATION" | "CREATE" | "EXAMS_UNITS" | "AUDIT" | "IMPORT_BACKUP">("MODERATION");
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // New Question Form
  const [newQ, setNewQ] = useState({
    unitId: 1,
    skill: "GRAMMAR",
    questionType: "MCQ",
    prompt: "",
    optA: "",
    optB: "",
    optC: "",
    optD: "",
    correctAnswer: "",
    explanationVi: "",
    formulaRef: "",
    difficulty: 2,
  });

  // Import & Restore Textareas
  const [importEntity, setImportEntity] = useState<"vocabulary" | "questions">("vocabulary");
  const [importFormat, setImportFormat] = useState<"json" | "csv">("json");
  const [importPayload, setImportPayload] = useState("");
  const [restorePayload, setRestorePayload] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview");
      if (res.status === 401 || res.status === 403) {
        setNeedsLogin(true);
        setData(null);
        return;
      }
      const json = await res.json();
      setNeedsLogin(false);
      setData(json);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginErr(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const json = await res.json();
    if (!res.ok) {
      setLoginErr(json.error || "Đăng nhập thất bại");
      return;
    }
    if (json.user?.role !== "ADMIN") {
      setLoginErr("Tài khoản này không có quyền Quản trị viên (ADMIN).");
      return;
    }
    setPassword("");
    await load();
  };

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    const options =
      newQ.questionType === "MCQ"
        ? [newQ.optA, newQ.optB, newQ.optC, newQ.optD].map((s) => s.trim()).filter(Boolean)
        : undefined;
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entityType: "QUESTION",
        unitId: Number(newQ.unitId),
        skill: newQ.skill,
        questionType: newQ.questionType,
        prompt: newQ.prompt,
        options,
        correctAnswer: newQ.correctAnswer,
        explanationVi: newQ.explanationVi,
        formulaRef: newQ.formulaRef,
        difficulty: Number(newQ.difficulty),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setStatusMsg(`Lỗi: ${json.error}`);
      return;
    }
    setStatusMsg(json.noticeVi || "Đã tạo câu hỏi vào hàng chờ kiểm duyệt!");
    setNewQ({ ...newQ, prompt: "", optA: "", optB: "", optC: "", optD: "", correctAnswer: "", explanationVi: "" });
    setTab("MODERATION");
    await load();
  };

  const approveQuestion = async (id: string) => {
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entityType: "QUESTION", id, action: "APPROVE_PUBLISH" }),
    });
    const json = await res.json();
    setStatusMsg(res.ok ? "Đã duyệt & xuất bản câu hỏi vào ngân hàng thi!" : `Lỗi: ${json.error}`);
    await load();
  };

  const deleteQuestion = async (id: string) => {
    if (!confirm("Xác nhận xóa câu hỏi này?")) return;
    await fetch(`/api/admin/content?entityType=QUESTION&id=${encodeURIComponent(id)}`, { method: "DELETE" });
    setStatusMsg("Đã xóa câu hỏi.");
    await load();
  };

  const updateTemplate = async (id: string, patch: Record<string, unknown>) => {
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entityType: "EXAM_TEMPLATE", id, action: "UPDATE", data: patch }),
    });
    if (res.ok) {
      setStatusMsg("Đã cập nhật cấu hình đề thi!");
      await load();
    }
  };

  const updateUnitThreshold = async (unitId: number, masteryThreshold: number) => {
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entityType: "UNIT", id: unitId, action: "UPDATE", data: { masteryThreshold } }),
    });
    if (res.ok) {
      setStatusMsg(`Đã cập nhật ngưỡng Mastery Unit ${unitId} = ${masteryThreshold}%`);
      await load();
    }
  };

  const handleImport = async () => {
    setStatusMsg(null);
    const res = await fetch("/api/admin/import-export", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: importEntity, format: importFormat, payload: importPayload }),
    });
    const json = await res.json();
    setStatusMsg(res.ok ? `Import thành công ${json.imported} bản ghi (bỏ qua ${json.skipped}).` : `Lỗi: ${json.error}`);
    await load();
  };

  const handleRestore = async () => {
    setStatusMsg(null);
    try {
      const parsed = JSON.parse(restorePayload);
      const res = await fetch("/api/admin/backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      });
      const json = await res.json();
      setStatusMsg(
        res.ok
          ? `Khôi phục thành công: ${json.restoredUnits} Units, ${json.restoredTemplates} Đề thi, ${json.restoredVocab} Từ vựng.`
          : `Lỗi khôi phục: ${json.error}`
      );
      await load();
    } catch {
      setStatusMsg("Lỗi: Chuỗi JSON Backup không hợp lệ.");
    }
  };

  if (loading) return <LoadingState message="Đang xác thực quyền Quản trị viên..." />;

  if (needsLogin || !data) {
    return (
      <div className="max-w-md mx-auto py-12">
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Admin Management Login</h1>
              <p className="text-xs text-slate-500">Bắt buộc xác thực vai trò ADMIN cho mọi thao tác quản trị</p>
            </div>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Admin Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu Admin..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              />
            </div>
            {loginErr && <p className="text-xs text-rose-600 font-semibold">{loginErr}</p>}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700"
            >
              <LogIn className="w-4 h-4" />
              Đăng nhập Quản trị viên
            </button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        badge={`ADMIN CMS • ${data.admin.email}`}
        title="Admin Management — Quản trị Nội dung & Kiểm duyệt"
        subtitle="Thêm/sửa/xóa nội dung, kiểm duyệt câu hỏi trước khi xuất bản (cấm câu thiếu đáp án/giải thích vào đề thi), điều chỉnh điều kiện mở khóa, Import/Export JSON-CSV và Backup/Restore dữ liệu."
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          ["Units", data.stats.units],
          ["Grammar Topics", data.stats.grammarTopics],
          ["Vocabulary", data.stats.vocabulary],
          ["Tổng Câu hỏi", data.stats.questions],
          ["Chờ duyệt xuất bản", data.stats.pendingQuestions],
        ].map(([lbl, val]) => (
          <Card key={String(lbl)} className="p-4 text-center">
            <p className="text-xs text-slate-500">{lbl}</p>
            <p className="text-2xl font-bold">{val}</p>
          </Card>
        ))}
      </div>

      {statusMsg && (
        <div className="p-3.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold text-indigo-900 dark:text-indigo-200">
          {statusMsg}
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["MODERATION", `Kiểm duyệt câu hỏi (${data.pendingQuestions.length})`],
            ["CREATE", "Thêm câu hỏi mới"],
            ["EXAMS_UNITS", "Cấu hình Đề thi & Ngưỡng mở khóa"],
            ["AUDIT", `Báo cáo kiểm định tài liệu (${data.sourceDocuments.length})`],
            ["IMPORT_BACKUP", "Import / Export & Backup / Restore"],
          ] as const
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${
              tab === k ? "bg-indigo-600 text-white" : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {/* TAB 1: MODERATION QUEUE */}
      {tab === "MODERATION" && (
        <Card className="p-6 space-y-4">
          <h2 className="text-base font-bold">Hàng chờ kiểm duyệt trước khi xuất bản vào chế độ thi</h2>
          {data.pendingQuestions.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              Tất cả câu hỏi trong ngân hàng đều đã được kiểm định (`VERIFIED` & `published=true`).
            </p>
          ) : (
            <div className="space-y-3">
              {data.pendingQuestions.map((q) => (
                <div key={q.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="space-y-1">
                    <span className="font-mono font-bold text-indigo-600">
                      {q.code} • Unit {q.unitId} • {q.skill} • {q.verificationStatus}
                    </span>
                    <p className="text-sm font-semibold">{q.prompt}</p>
                    <p>Đáp án: <strong>{q.correctAnswer}</strong> — Giải thích: {q.explanationVi}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => approveQuestion(q.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Duyệt & Xuất bản
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteQuestion(q.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-600 text-white font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Xóa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-bold mb-2">Nhật ký chỉnh sửa gần nhất (Content Revisions)</h3>
            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              {data.revisions.slice(0, 10).map((r) => (
                <p key={r.id}>
                  <span className="font-mono font-bold text-indigo-600">[{r.action}]</span> {r.summary} (
                  {new Date(r.createdAt).toLocaleString("vi-VN")})
                </p>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* TAB 2: CREATE QUESTION (GOES TO PENDING REVIEW!) */}
      {tab === "CREATE" && (
        <Card className="p-6 max-w-2xl">
          <h2 className="text-base font-bold mb-1 flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-indigo-600" />
            Thêm câu hỏi mới (Vào hàng chờ kiểm duyệt trước khi xuất bản)
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Bắt buộc nhập đủ đáp án chuẩn và giải thích tiếng Việt; câu hỏi mới ở trạng thái `PENDING_REVIEW` cho đến khi Admin duyệt.
          </p>
          <form onSubmit={handleCreateQuestion} className="space-y-3 text-xs">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="font-semibold block mb-1">Unit (1–10)</label>
                <input type="number" min={1} max={10} value={newQ.unitId} onChange={(e) => setNewQ({ ...newQ, unitId: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg border dark:bg-slate-800" />
              </div>
              <div>
                <label className="font-semibold block mb-1">Kỹ năng</label>
                <select value={newQ.skill} onChange={(e) => setNewQ({ ...newQ, skill: e.target.value })} className="w-full px-3 py-2 rounded-lg border dark:bg-slate-800">
                  <option value="GRAMMAR">GRAMMAR</option>
                  <option value="VOCABULARY">VOCABULARY</option>
                  <option value="READING">READING</option>
                  <option value="LISTENING">LISTENING</option>
                </select>
              </div>
              <div>
                <label className="font-semibold block mb-1">Dạng câu hỏi</label>
                <select value={newQ.questionType} onChange={(e) => setNewQ({ ...newQ, questionType: e.target.value })} className="w-full px-3 py-2 rounded-lg border dark:bg-slate-800">
                  <option value="MCQ">MCQ</option>
                  <option value="FILL_BLANK">FILL_BLANK</option>
                  <option value="ERROR_CORRECTION">ERROR_CORRECTION</option>
                  <option value="TRANSFORMATION">TRANSFORMATION</option>
                </select>
              </div>
            </div>

            <div>
              <label className="font-semibold block mb-1">Nội dung câu hỏi *</label>
              <textarea required rows={2} value={newQ.prompt} onChange={(e) => setNewQ({ ...newQ, prompt: e.target.value })} className="w-full px-3 py-2 rounded-lg border dark:bg-slate-800" />
            </div>

            {newQ.questionType === "MCQ" && (
              <div className="grid grid-cols-2 gap-2">
                <input placeholder="Option A" value={newQ.optA} onChange={(e) => setNewQ({ ...newQ, optA: e.target.value })} className="px-3 py-2 rounded-lg border dark:bg-slate-800" />
                <input placeholder="Option B" value={newQ.optB} onChange={(e) => setNewQ({ ...newQ, optB: e.target.value })} className="px-3 py-2 rounded-lg border dark:bg-slate-800" />
                <input placeholder="Option C" value={newQ.optC} onChange={(e) => setNewQ({ ...newQ, optC: e.target.value })} className="px-3 py-2 rounded-lg border dark:bg-slate-800" />
                <input placeholder="Option D" value={newQ.optD} onChange={(e) => setNewQ({ ...newQ, optD: e.target.value })} className="px-3 py-2 rounded-lg border dark:bg-slate-800" />
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold block mb-1">Đáp án chuẩn *</label>
                <input required value={newQ.correctAnswer} onChange={(e) => setNewQ({ ...newQ, correctAnswer: e.target.value })} className="w-full px-3 py-2 rounded-lg border dark:bg-slate-800" />
              </div>
              <div>
                <label className="font-semibold block mb-1">Công thức tham chiếu</label>
                <input value={newQ.formulaRef} onChange={(e) => setNewQ({ ...newQ, formulaRef: e.target.value })} className="w-full px-3 py-2 rounded-lg border dark:bg-slate-800" />
              </div>
            </div>

            <div>
              <label className="font-semibold block mb-1">Giải thích tiếng Việt *</label>
              <textarea required rows={2} value={newQ.explanationVi} onChange={(e) => setNewQ({ ...newQ, explanationVi: e.target.value })} className="w-full px-3 py-2 rounded-lg border dark:bg-slate-800" />
            </div>

            <button type="submit" className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700">
              Lưu vào hàng chờ kiểm duyệt
            </button>
          </form>
        </Card>
      )}

      {/* TAB 3: EXAM TEMPLATES & UNIT THRESHOLDS */}
      {tab === "EXAMS_UNITS" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card className="p-5 space-y-3">
            <h2 className="text-base font-bold">Điều chỉnh ngưỡng Mastery Unit 1–10</h2>
            {data.units.map((u) => (
              <div key={u.id} className="flex items-center justify-between gap-2 text-xs p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
                <span><strong>Unit {u.id}:</strong> {u.title}</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold">{u.masteryThreshold}%</span>
                  <button type="button" onClick={() => updateUnitThreshold(u.id, u.masteryThreshold === 90 ? 85 : 90)} className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 font-semibold">
                    Đổi 85%/90%
                  </button>
                </div>
              </div>
            ))}
          </Card>

          <Card className="p-5 space-y-3">
            <h2 className="text-base font-bold">Cấu hình 5 Đề Final Mock & Thời gian</h2>
            {data.examTemplates.filter((t) => t.examType === "FINAL_MOCK" || t.examType === "DIAGNOSTIC").map((t) => (
              <div key={t.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-2">
                <p className="font-bold">{t.code} — {t.title}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <span>Thời gian: <strong>{t.durationMinutes}p</strong></span>
                  <span>Chuẩn đạt: <strong>{t.passingScore}%</strong></span>
                  <button
                    type="button"
                    onClick={() => updateTemplate(t.id, { durationMinutes: t.durationMinutes === 45 ? 60 : 45 })}
                    className="px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 font-semibold"
                  >
                    Đổi 45p/60p
                  </button>
                  <button
                    type="button"
                    onClick={() => updateTemplate(t.id, { requiresMasteryGate: !t.requiresMasteryGate })}
                    className="px-2.5 py-1 rounded bg-amber-50 text-amber-800 font-semibold"
                  >
                    Cổng Mastery: {t.requiresMasteryGate ? "ĐANG BẬT" : "TẮT"}
                  </button>
                </div>
              </div>
            ))}
          </Card>
        </div>
      )}

      {/* TAB 4: SOURCE AUDIT REPORTS */}
      {tab === "AUDIT" && (
        <Card className="p-6 space-y-3">
          <h2 className="text-base font-bold flex items-center gap-2">
            <FileWarning className="w-5 h-5 text-amber-500" />
            Báo cáo kiểm định 10 tài liệu nguồn (DOCUMENT_AUDIT & CORRECTION_LOG)
          </h2>
          <div className="space-y-3">
            {data.sourceDocuments.map((d) => (
              <div key={d.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <strong className="text-sm">{d.title}</strong>
                  <div className="flex gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono">{d.pageCount} trang</span>
                    <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 font-semibold">{d.levelAlignment}</span>
                    <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">{d.auditStatus} ({d.errorsFound} lỗi)</span>
                  </div>
                </div>
                <p className="text-slate-600 dark:text-slate-400">{d.notes}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* TAB 5: IMPORT / EXPORT & BACKUP / RESTORE */}
      {tab === "IMPORT_BACKUP" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card className="p-5 space-y-4 text-xs">
            <h2 className="text-base font-bold flex items-center gap-1.5">
              <Download className="w-4 h-4 text-indigo-600" />
              Export & Import JSON / CSV
            </h2>
            <div className="flex flex-wrap gap-2">
              <a href="/api/admin/import-export?entity=vocabulary&format=json" className="px-3 py-2 rounded-lg bg-indigo-600 text-white font-semibold">
                Export Vocab (JSON)
              </a>
              <a href="/api/admin/import-export?entity=vocabulary&format=csv" className="px-3 py-2 rounded-lg bg-teal-600 text-white font-semibold">
                Export Vocab (CSV)
              </a>
              <a href="/api/admin/import-export?entity=questions&format=json" className="px-3 py-2 rounded-lg bg-slate-800 text-white font-semibold">
                Export Questions (JSON)
              </a>
              <a href="/api/admin/import-export?entity=questions&format=csv" className="px-3 py-2 rounded-lg border font-semibold">
                Export Questions (CSV)
              </a>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <p className="font-bold">Import dữ liệu mới:</p>
              <div className="flex gap-2">
                <select value={importEntity} onChange={(e) => setImportEntity(e.target.value as "vocabulary" | "questions")} className="px-2.5 py-1.5 rounded-lg border dark:bg-slate-800">
                  <option value="vocabulary">Vocabulary</option>
                  <option value="questions">Questions (Vào hàng chờ duyệt)</option>
                </select>
                <select value={importFormat} onChange={(e) => setImportFormat(e.target.value as "json" | "csv")} className="px-2.5 py-1.5 rounded-lg border dark:bg-slate-800">
                  <option value="json">JSON</option>
                  <option value="csv">CSV</option>
                </select>
              </div>
              <textarea
                rows={4}
                value={importPayload}
                onChange={(e) => setImportPayload(e.target.value)}
                placeholder='Dán JSON (ví dụ: [{"unitId":1,"word":"etiquette","viMeaning":"phép lịch sự"}]) hoặc CSV...'
                className="w-full p-2.5 rounded-xl border dark:bg-slate-800 font-mono"
              />
              <button type="button" onClick={handleImport} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold">
                <Upload className="w-3.5 h-3.5" /> Chạy Import
              </button>
            </div>
          </Card>

          <Card className="p-5 space-y-4 text-xs">
            <h2 className="text-base font-bold flex items-center gap-1.5">
              <Database className="w-4 h-4 text-teal-600" />
              Backup & Restore toàn bộ CSDL
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Tải xuống bản sao lưu JSON chuẩn `schemaVersion 1.0.0` toàn bộ hệ thống và khôi phục an toàn khi cần.
            </p>
            <a
              href="/api/admin/backup"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-600 text-white font-semibold"
            >
              <Download className="w-4 h-4" /> Tải bản sao lưu (Backup JSON)
            </a>
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <p className="font-bold">Khôi phục từ tệp Backup JSON:</p>
              <textarea
                rows={5}
                value={restorePayload}
                onChange={(e) => setRestorePayload(e.target.value)}
                placeholder='Dán nội dung tệp ent203-backup-*.json vào đây...'
                className="w-full p-2.5 rounded-xl border dark:bg-slate-800 font-mono"
              />
              <button type="button" onClick={handleRestore} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 text-white font-semibold">
                Khôi phục dữ liệu (Restore)
              </button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
