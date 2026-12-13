"use client";

import React, { useEffect, useState } from "react";
import { Save, Volume2, LogIn, LogOut, CheckCircle2 } from "lucide-react";
import { Card, ErrorState, LoadingState, PageHeader } from "@/components/ui/SharedUI";

export default function SettingsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("LEARNER");
  const [targetExamDate, setTargetExamDate] = useState("");
  const [dailyGoalMins, setDailyGoalMins] = useState(45);
  const [themePreference, setThemePreference] = useState<"light" | "dark" | "system">("system");
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  // Account Switcher Login
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [authMsg, setAuthMsg] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/settings");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lỗi tải cài đặt");
      setName(json.settings.name || "");
      setEmail(json.settings.email || "");
      setRole(json.settings.role || "LEARNER");
      setTargetExamDate(json.settings.targetExamDate || "");
      setDailyGoalMins(json.settings.dailyGoalMins || 45);
      setThemePreference(json.settings.themePreference || "system");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi kết nối");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(null);
    const res = await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        targetExamDate: targetExamDate || null,
        dailyGoalMins: Number(dailyGoalMins),
        themePreference,
      }),
    });
    if (res.ok) {
      setSavedMsg("Đã lưu cài đặt học tập thành công!");
      if (themePreference === "dark") {
        localStorage.setItem("ent203_theme", "dark");
        document.documentElement.classList.add("dark");
      } else if (themePreference === "light") {
        localStorage.setItem("ent203_theme", "light");
        document.documentElement.classList.remove("dark");
      } else {
        localStorage.removeItem("ent203_theme");
      }
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthMsg(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: loginEmail, password: loginPassword }),
    });
    const json = await res.json();
    if (!res.ok) {
      setAuthMsg(`Lỗi: ${json.error || "Đăng nhập thất bại"}`);
      return;
    }
    setAuthMsg(`Đăng nhập thành công với vai trò ${json.user.role} (${json.user.email})!`);
    setLoginPassword("");
    await load();
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthMsg("Đã đăng xuất khỏi phiên hiện tại (quay về tài khoản tự học mặc định).");
    await load();
  };

  const testTts = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance("Welcome to ENT203 Mastery! Your browser audio pronunciation is working smoothly.");
      u.lang = "en-US";
      window.speechSynthesis.speak(u);
    } else {
      alert("Trình duyệt không hỗ trợ Web Speech TTS.");
    }
  };

  if (loading) return <LoadingState message="Đang tải cài đặt cá nhân..." />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader
        badge="PREFERENCES & ACCOUNT"
        title="Settings — Cài đặt Học tập & Tài khoản"
        subtitle="Tùy chỉnh mục tiêu ngày thi, thời lượng học mỗi ngày, giao diện Sáng/Tối, kiểm tra âm thanh TTS và chuyển đổi phiên đăng nhập Học viên / Quản trị viên."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Study Preferences */}
        <Card className="p-6">
          <h2 className="text-base font-bold mb-4">Hồ sơ & Mục tiêu học tập</h2>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Tên hiển thị</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Ngày dự kiến thi kết thúc Level ENT203</label>
              <input
                type="date"
                value={targetExamDate}
                onChange={(e) => setTargetExamDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Mục tiêu luyện tập mỗi ngày (phút)</label>
              <input
                type="number"
                min={10}
                max={360}
                value={dailyGoalMins}
                onChange={(e) => setDailyGoalMins(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Giao diện hiển thị</label>
              <select
                value={themePreference}
                onChange={(e) => setThemePreference(e.target.value as "light" | "dark" | "system")}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              >
                <option value="system">Theo hệ thống</option>
                <option value="light">Light Mode (Sáng)</option>
                <option value="dark">Dark Mode (Tối)</option>
              </select>
            </div>

            {savedMsg && (
              <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> {savedMsg}
              </p>
            )}

            <div className="flex gap-2">
              <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700">
                <Save className="w-4 h-4" /> Lưu cài đặt
              </button>
              <button type="button" onClick={testTts} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs font-semibold">
                <Volume2 className="w-4 h-4" /> Thử giọng đọc TTS
              </button>
            </div>
          </form>
        </Card>

        {/* Session Auth Switcher */}
        <Card className="p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold">Phiên đăng nhập & Quyền truy cập</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Tài khoản hiện tại: <strong>{email}</strong> • Vai trò: <strong className="text-indigo-600">{role}</strong>
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Email</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@ent203.fpt.local hoặc student@ent203.fpt.local"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Mật khẩu</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Nhập mật khẩu..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              />
            </div>
            {authMsg && <p className="text-xs font-medium text-indigo-700 dark:text-indigo-300">{authMsg}</p>}
            <div className="flex gap-2">
              <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-semibold">
                <LogIn className="w-4 h-4" /> Đăng nhập
              </button>
              <button type="button" onClick={handleLogout} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-semibold">
                <LogOut className="w-4 h-4" /> Đăng xuất
              </button>
            </div>
          </form>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-400 space-y-1">
            <p className="font-bold text-slate-800 dark:text-slate-200">Tài khoản mặc định môi trường Local (Xem README / .env.example):</p>
            <p>• Học viên: <code>student@ent203.fpt.local</code> / <code>Student@2026!</code></p>
            <p>• Quản trị viên: <code>admin@ent203.fpt.local</code> / <code>ENT203Admin@2026!</code></p>
          </div>
        </Card>
      </div>
    </div>
  );
}
