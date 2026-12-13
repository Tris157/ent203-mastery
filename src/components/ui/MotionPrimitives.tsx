"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, animate, useMotionTemplate } from "framer-motion";

export const SPRING_SNAPPY = { type: "spring" as const, stiffness: 380, damping: 30 };
export const SPRING_GENTLE = { type: "spring" as const, stiffness: 220, damping: 26 };

/**
 * Interactive card with real pointer-tracking radial spotlight glow + spring hover lift.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(37, 99, 235, 0.11)",
  hoverLift = true,
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  hoverLift?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const [hovered, setHovered] = useState(false);

  const background = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={hoverLift ? { y: -3 } : undefined}
      transition={SPRING_SNAPPY}
      className={`relative overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#131926] shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.16)] dark:hover:shadow-[0_16px_32px_-14px_rgba(0,0,0,0.6)] transition-shadow duration-300 ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{ background, opacity: hovered ? 1 : 0 }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Spring count-up number for honest live KPIs & scores.
 */
export function AnimatedCounter({
  value,
  suffix = "",
  className = "",
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value]);

  return (
    <span className={`tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
}

/**
 * Animated SVG Radial Mastery Gauge (Apple/Brilliant-inspired glowing progress ring).
 */
export function RadialMasteryRing({
  score,
  size = 136,
  strokeWidth = 11,
  label = "Sẵn sàng FE",
}: {
  score: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(100, score));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center select-none" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 drop-shadow-[0_0_12px_rgba(20,184,166,0.28)]">
        <defs>
          <linearGradient id="ent203RingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#ent203RingGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: targetOffset }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <div className="flex items-baseline gap-0.5">
          <AnimatedCounter value={clamped} className="text-3xl font-extrabold text-white tracking-tight" />
          <span className="text-xs font-semibold text-teal-200/80">/100</span>
        </div>
        <span className="text-[11px] font-medium text-slate-300 mt-0.5">{label}</span>
      </div>
    </div>
  );
}

/**
 * Spring animated horizontal progress bar with subtle moving sheen when progress > 0.
 */
export function AnimatedProgressBar({
  percent,
  barClass = "bg-gradient-to-r from-teal-500 to-blue-600",
  heightClass = "h-2",
  trackClass = "bg-slate-200/80 dark:bg-slate-800",
}: {
  percent: number;
  barClass?: string;
  heightClass?: string;
  trackClass?: string;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div className={`w-full rounded-full overflow-hidden ${heightClass} ${trackClass}`}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className={`h-full rounded-full relative overflow-hidden ${barClass}`}
      >
        {clamped > 4 && (
          <span
            aria-hidden="true"
            className="hero-cta-shimmer absolute inset-0 opacity-35"
          />
        )}
      </motion.div>
    </div>
  );
}
