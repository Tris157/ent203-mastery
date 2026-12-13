"use client";

import React, { useEffect, useState } from "react";
import { Bot, Send, Trash2, Lock, Sparkles, User } from "lucide-react";
import { Card, ErrorState, LoadingState, PageHeader } from "@/components/ui/SharedUI";

interface ChatMsg {
  id: string;
  role: "USER" | "ASSISTANT";
  mode: string;
  content: string;
  provider: string;
  createdAt: string;
}

const QUICK_PROMPTS = [
  { label: "Phân tích các lỗi sai của tôi", mode: "RETEACH", text: "Hãy phân tích và giảng lại dễ hiểu tất cả các lỗi sai hiện có trong Mistake Book của tôi." },
  { label: "Lập kế hoạch ôn thi ENT203", mode: "PLAN", text: "Dựa trên trình độ hiện tại và ngày thi của tôi, hãy lập kế hoạch ôn thi ENT203 hiệu quả nhất." },
  { label: "Giảng Present Perfect (Unit 1)", mode: "EXPLAIN", text: "Giải thích từ mất gốc thì Present Perfect Unit 1 và cách phân biệt với Quá khứ đơn." },
  { label: "Phân biệt used to vs be used to (U6)", mode: "EXPLAIN", text: "Phân biệt used to, didn't use to, be used to và get used to kèm câu hỏi Yes/No phủ định Unit 6." },
  { label: "Hướng dẫn Passive Voice (Unit 8)", mode: "EXPLAIN", text: "Giải thích Passive Voice Unit 8, động từ nội động không chia bị động và phân biệt by/with." },
  { label: "Tạo Mini Quiz 3 câu (Unit 10)", mode: "TUTOR", text: "Tạo bài kiểm tra mini quiz 3 câu Unit 10 cho tôi tự kiểm chứng!" },
];

export default function AiTeacherPage() {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [examLocked, setExamLocked] = useState(false);
  const [externalConfigured, setExternalConfigured] = useState(false);
  const [input, setInput] = useState("");
  const [selectedUnit, setSelectedUnit] = useState<string>("all");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ai-teacher");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải AI Teacher");
      setMessages(json.messages || []);
      setExamLocked(Boolean(json.examLocked));
      setExternalConfigured(Boolean(json.externalConfigured));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi kết nối");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const sendMessage = async (text: string, mode = "TUTOR") => {
    if (!text.trim() || sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/ai-teacher", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text.trim(),
          mode,
          unitId: selectedUnit === "all" ? null : Number(selectedUnit),
        }),
      });
      const json = await res.json();
      if (res.status === 423) {
        setExamLocked(true);
        alert(json.reply?.content || "AI Teacher đang khóa trong phiên thi!");
        return;
      }
      if (!res.ok) throw new Error(json.error || "Không thể gửi câu hỏi");
      setMessages((prev) => [...prev, json.userMessage, json.assistantMessage]);
      setInput("");
    } catch (e) {
      alert(e instanceof Error ? e.message : "Lỗi gửi tin nhắn");
    } finally {
      setSending(false);
    }
  };

  const clearHistory = async () => {
    await fetch("/api/ai-teacher", { method: "DELETE" });
    setMessages([]);
  };

  if (loading) return <LoadingState message="Đang khởi động Giáo viên Tiếng Anh cá nhân..." />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <div className="space-y-6">
      <PageHeader
        badge={externalConfigured ? "AI TEACHER • API BACKEND CONNECTED" : "AI TEACHER • CHẾ ĐỘ NỘI BỘ ĐÃ KIỂM ĐỊNH (OFFLINE READY)"}
        title="AI Teacher — Giáo viên Tiếng Anh Cá nhân ENT203"
        subtitle="Giảng bài bằng tiếng Việt từ mất gốc đến nâng cao, chẩn đoán lỗi sai cũ từ Mistake Book, so sánh tiến bộ và lập kế hoạch ôn thi — hoạt động ổn định kể cả khi chưa cấu hình API key ngoài."
        actions={
          messages.length > 0 && (
            <button
              type="button"
              onClick={clearHistory}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Xóa lịch sử chat
            </button>
          )
        }
      />

      {examLocked && (
        <Card className="p-5 border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 flex items-start gap-3">
          <Lock className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="text-sm text-rose-900 dark:text-rose-200">
            <strong>AI Teacher đang tạm khóa vì bạn có bài thi đang diễn ra!</strong>
            <p className="text-xs mt-1">
              Theo quy chế trung thực thi cử, AI Teacher không hỗ trợ hoặc giải thích đáp án trong khi một bài kiểm tra/Mock Test đang ở trạng thái IN_PROGRESS. Hãy hoàn thành và nộp bài trước!
            </p>
          </div>
        </Card>
      )}

      {/* Quick Pedagogical Actions */}
      <Card className="p-4 space-y-2.5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <p className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            Gợi ý hỏi nhanh AI Teacher
          </p>
          <select
            aria-label="Chọn Unit ngữ cảnh"
            value={selectedUnit}
            onChange={(e) => setSelectedUnit(e.target.value)}
            className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          >
            <option value="all">Ngữ cảnh: Toàn bộ Unit 1–10</option>
            {Array.from({ length: 10 }, (_, i) => (
              <option key={i + 1} value={String(i + 1)}>
                Tập trung Unit {i + 1}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((qp) => (
            <button
              key={qp.label}
              type="button"
              disabled={examLocked || sending}
              onClick={() => sendMessage(qp.text, qp.mode)}
              className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800 text-xs font-semibold hover:bg-indigo-100 disabled:opacity-40"
            >
              {qp.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Chat Stream */}
      <Card className="p-5 flex flex-col min-h-[420px] max-h-[65vh]">
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {messages.length === 0 ? (
            <div className="py-12 text-center space-y-2 text-slate-500">
              <Bot className="w-10 h-10 mx-auto text-indigo-500" />
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                Bắt đầu trò chuyện với AI Teacher ENT203
              </p>
              <p className="text-xs max-w-md mx-auto">
                Đặt câu hỏi về bất kỳ chủ điểm ngữ pháp Unit 1–10 nào, yêu cầu giảng lại lỗi sai trong Mistake Book, hoặc nhờ lập lộ trình ôn tập cá nhân.
              </p>
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 ${m.role === "USER" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "ASSISTANT" && (
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap leading-relaxed ${
                    m.role === "USER"
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  }`}
                >
                  {m.content}
                  {m.role === "ASSISTANT" && (
                    <p className="mt-2 text-[10px] opacity-60 font-mono">Engine: {m.provider}</p>
                  )}
                </div>
                {m.role === "USER" && (
                  <div className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex gap-2"
        >
          <input
            type="text"
            value={input}
            disabled={examLocked || sending}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              examLocked
                ? "AI Teacher bị khóa trong phiên thi..."
                : "Hỏi AI Teacher (VD: Phân biệt would like và would rather, Phân tích lỗi sai của tôi...)"
            }
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
          />
          <button
            type="submit"
            disabled={examLocked || sending || !input.trim()}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            Gửi
          </button>
        </form>
      </Card>
    </div>
  );
}
