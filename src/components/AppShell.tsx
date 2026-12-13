"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  LayoutDashboard,
  Map,
  Layers,
  BookOpen,
  Brain,
  FileText,
  Headphones,
  Mic,
  Bot,
  AlertTriangle,
  Dumbbell,
  ClipboardCheck,
  BarChart3,
  Zap,
  Settings,
  Shield,
  Sun,
  Moon,
  Menu,
  X,
  GraduationCap,
  Lock,
  Compass,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  shortTitle: string;
  icon: React.ComponentType<{ className?: string }>;
  group: "DAILY" | "SKILLS" | "EXAM" | "FOOTER";
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Hôm nay & Tổng quan", shortTitle: "Tổng quan học tập", icon: LayoutDashboard, group: "DAILY" },
  { href: "/guide", label: "Cách học từng bước", shortTitle: "Hướng dẫn học từng bước", icon: Compass, group: "DAILY" },
  { href: "/roadmap", label: "Lộ trình 10 Unit", shortTitle: "Lộ trình Adaptive", icon: Map, group: "DAILY" },
  { href: "/units", label: "Bài học Units 1–10", shortTitle: "Giáo trình Unit 1–10", icon: Layers, group: "DAILY" },
  { href: "/mistakes", label: "Sổ tay lỗi sai", shortTitle: "Sổ tay lỗi sai", icon: AlertTriangle, group: "DAILY" },

  { href: "/grammar", label: "Ngữ pháp (Grammar)", shortTitle: "Grammar Academy", icon: BookOpen, group: "SKILLS" },
  { href: "/vocabulary", label: "Từ vựng (Vocab SRS)", shortTitle: "Vocabulary SRS", icon: Brain, group: "SKILLS" },
  { href: "/reading", label: "Đọc hiểu (Reading)", shortTitle: "Reading Lab", icon: FileText, group: "SKILLS" },
  { href: "/listening", label: "Nghe hiểu (Listening)", shortTitle: "Listening Lab", icon: Headphones, group: "SKILLS" },
  { href: "/speaking", label: "Luyện nói (Speaking)", shortTitle: "Speaking Simulator", icon: Mic, group: "SKILLS" },

  { href: "/practice", label: "Luyện tập tổng hợp", shortTitle: "Practice Arena", icon: Dumbbell, group: "EXAM" },
  { href: "/mock-tests", label: "Ngân hàng Đề & Mock", shortTitle: "Ngân hàng Đề Top Notch 2 & Mock", icon: ClipboardCheck, group: "EXAM" },
  { href: "/cram", label: "Ôn cấp tốc (Cram)", shortTitle: "Cram Mode", icon: Zap, group: "EXAM" },
  { href: "/ai-teacher", label: "Gia sư AI", shortTitle: "AI Teacher", icon: Bot, group: "EXAM" },

  { href: "/analytics", label: "Phân tích", shortTitle: "Exam Analytics", icon: BarChart3, group: "FOOTER" },
  { href: "/settings", label: "Cài đặt", shortTitle: "Cài đặt học tập", icon: Settings, group: "FOOTER" },
  { href: "/admin", label: "Admin", shortTitle: "Admin CMS", icon: Shield, group: "FOOTER" },
];

const GROUP_LABELS: Record<Exclude<NavItem["group"], "FOOTER">, string> = {
  DAILY: "Học mỗi ngày",
  SKILLS: "5 Kỹ năng ENT203",
  EXAM: "Luyện thi & Tăng tốc",
};

function getCurrentPageTitle(pathname: string): string {
  if (/^\/units\/\d+$/.test(pathname)) {
    const id = pathname.split("/")[2];
    return `Unit ${id} • Top Notch 2`;
  }
  const exact = NAV_ITEMS.find((i) => i.href === pathname);
  if (exact) return exact.shortTitle;
  const prefix = NAV_ITEMS.find((i) => i.href !== "/" && pathname.startsWith(`${i.href}/`));
  return prefix ? prefix.shortTitle : "ENT203 Mastery";
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isStrictExamRoute = /^\/mock-tests\/[^/]+$/.test(pathname);

  useEffect(() => {
    const saved = localStorage.getItem("ent203_theme");
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldDark = saved ? saved === "dark" : prefersDark;
    setDark(shouldDark);
    document.documentElement.classList.toggle("dark", shouldDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("ent203_theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  if (isStrictExamRoute) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen flex flex-col bg-[#f5f7fb] dark:bg-[#090d16]">
          <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0e1422]/95 backdrop-blur px-4 sm:px-6 h-14 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-600 to-orange-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight text-slate-900 dark:text-slate-100">
                  Chế độ Thi Nghiêm Túc — ENT203
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Lý thuyết &amp; AI Teacher tạm khóa trong phiên thi
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Đổi giao diện Sáng/Tối"
              className="motion-btn w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
          </header>
          <main id="main-content" className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              {children}
            </motion.div>
          </main>
        </div>
      </MotionConfig>
    );
  }

  const isNavActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const renderSidebarContent = (layoutPrefix: string, onSelect?: () => void) => (
    <>
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800/80 shrink-0">
        <Link href="/" onClick={onSelect} className="group flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 via-teal-600 to-blue-600 text-white flex items-center justify-center shrink-0 shadow-[0_4px_14px_-4px_rgba(13,148,136,0.6)] transition-transform duration-200 group-hover:scale-105 group-hover:rotate-[-3deg]">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold tracking-tight text-slate-900 dark:text-white truncate">
              ENT203 Mastery
            </p>
            <p className="text-[11px] font-medium text-teal-700 dark:text-teal-400 truncate">
              Top Notch 2 • FPT FE
            </p>
          </div>
        </Link>
        {onSelect && (
          <button
            type="button"
            onClick={onSelect}
            aria-label="Đóng menu"
            className="motion-btn p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav aria-label="Điều hướng học tập" className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {(["DAILY", "SKILLS", "EXAM"] as const).map((group) => (
          <div key={group}>
            <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {GROUP_LABELS[group]}
            </p>
            <ul className="space-y-1">
              {NAV_ITEMS.filter((i) => i.group === group).map((item) => {
                const Icon = item.icon;
                const active = isNavActive(item.href);
                return (
                  <li key={item.href} className="relative">
                    <Link
                      href={item.href}
                      onClick={onSelect}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13.5px] transition-colors duration-150 ${
                        active
                          ? "text-white font-semibold"
                          : "text-slate-600 dark:text-slate-300 font-medium hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/90 dark:hover:bg-slate-800/70"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={`${layoutPrefix}-nav-pill`}
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 shadow-[0_6px_16px_-6px_rgba(13,148,136,0.65)]"
                        />
                      )}
                      <Icon
                        className={`relative z-10 w-4 h-4 shrink-0 transition-transform duration-150 ${
                          active
                            ? "text-white"
                            : "text-slate-400 dark:text-slate-500 group-hover:translate-x-0.5 group-hover:text-teal-600 dark:group-hover:text-teal-400"
                        }`}
                      />
                      <span className="relative z-10 truncate">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="px-3 py-3 border-t border-slate-200/80 dark:border-slate-800/80 shrink-0 bg-slate-50/70 dark:bg-[#0b101b]">
        <div className="grid grid-cols-3 gap-1">
          {NAV_ITEMS.filter((i) => i.group === "FOOTER").map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onSelect}
                aria-current={active ? "page" : undefined}
                className={`motion-btn flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-lg text-[11px] font-medium ${
                  active
                    ? "bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300 font-semibold"
                    : "text-slate-500 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );

  const pageTitle = getCurrentPageTitle(pathname);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex bg-[#f5f7fb] dark:bg-[#090d16]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-teal-600 focus:text-white focus:text-sm focus:font-semibold"
        >
          Bỏ qua menu tới nội dung chính
        </a>

        {/* Crisp Floating-Feel Desktop Sidebar */}
        <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 border-r border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0e1422] z-20 shadow-[2px_0_16px_-8px_rgba(15,23,42,0.06)]">
          {renderSidebarContent("desktop")}
        </aside>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <div className="fixed inset-0 z-50 lg:hidden flex">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
                onClick={() => setMobileOpen(false)}
                aria-hidden="true"
              />
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", stiffness: 360, damping: 34 }}
                className="relative w-72 max-w-[85vw] bg-white dark:bg-[#0e1422] h-full flex flex-col shadow-2xl border-r border-slate-200 dark:border-slate-800"
              >
                {renderSidebarContent("mobile", () => setMobileOpen(false))}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Main Workspace */}
        <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
          <header className="sticky top-0 z-10 h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-[#090d16]/85 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Mở menu điều hướng"
                className="motion-btn lg:hidden w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-teal-500 shrink-0" aria-hidden="true" />
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                  {pageTitle}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/guide"
                className="motion-btn hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-teal-800 dark:text-teal-300 border border-teal-200/90 dark:border-teal-800/70 bg-teal-50/90 dark:bg-teal-950/40 hover:bg-teal-100/80 dark:hover:bg-teal-900/40"
              >
                <Compass className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                Cách học từng bước
              </Link>
              <Link
                href="/cram"
                className="motion-btn hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-amber-800 dark:text-amber-300 border border-amber-200/90 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/40 hover:bg-amber-100/80 dark:hover:bg-amber-900/40"
              >
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                Ôn cấp tốc
              </Link>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Chuyển đổi giao diện Sáng / Tối"
                className="motion-btn group w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131926] flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                {dark ? (
                  <Sun className="w-4 h-4 text-amber-400 transition-transform duration-300 group-hover:rotate-45" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-600 transition-transform duration-300 group-hover:-rotate-12" />
                )}
              </button>
            </div>
          </header>

          <main id="main-content" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-7 sm:py-8">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {children}
            </motion.div>
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
