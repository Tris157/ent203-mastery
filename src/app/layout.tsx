import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "ENT203 MASTERY – LEARN, PRACTICE & PASS | Top Notch 2 (FPT University)",
  description:
    "Hệ thống học tập thích ứng (Adaptive Learning) và luyện thi kết thúc Level ENT203 – Top Notch 2 (Units 1–10) tại Đại học FPT.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning className={beVietnam.variable}>
      <body className="font-sans min-h-screen bg-[#f5f7fb] text-slate-900 dark:bg-[#090d16] dark:text-slate-100">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
