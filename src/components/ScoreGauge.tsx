"use client";

import { motion } from "framer-motion";

interface ScoreGaugeProps {
  score: number;
  level: string;
}

const levelColors: Record<string, { stroke: string; text: string; bg: string }> = {
  Excellent: { stroke: "#10b981", text: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  Good:      { stroke: "#3b82f6", text: "text-blue-400",    bg: "bg-blue-500/10 border-blue-500/20" },
  Fair:      { stroke: "#f59e0b", text: "text-amber-400",   bg: "bg-amber-500/10 border-amber-500/20" },
  Poor:      { stroke: "#ef4444", text: "text-red-400",     bg: "bg-red-500/10 border-red-500/20" },
};

export default function ScoreGauge({ score, level }: ScoreGaugeProps) {
  const colors = levelColors[level] ?? levelColors.Fair;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (score / 100) * circumference;

  return (
    <div className={`flex flex-col items-center justify-center p-6 rounded-2xl border ${colors.bg}`}>
      <div className="relative w-44 h-44">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
          {/* Track */}
          <circle
            cx="80" cy="80" r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="12"
          />
          {/* Progress */}
          <motion.circle
            cx="80" cy="80" r={radius}
            fill="none"
            stroke={colors.stroke}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className={`text-4xl font-bold ${colors.text}`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {score}%
          </motion.span>
          <span className="text-xs text-slate-400 mt-1 uppercase tracking-widest">Match</span>
        </div>
      </div>
      <motion.div
        className={`mt-3 text-lg font-semibold ${colors.text}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {level} Match
      </motion.div>
    </div>
  );
}
