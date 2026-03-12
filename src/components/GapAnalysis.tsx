"use client";

import { motion } from "framer-motion";
import { AlertTriangle, AlertCircle, Info } from "lucide-react";
import { GapItem } from "@/types/analysis";

interface GapAnalysisProps {
  gaps: GapItem[];
}

const severityConfig = {
  High:   { icon: AlertTriangle, color: "text-red-400",    bg: "bg-red-500/10 border-red-500/20",    badge: "bg-red-500/20 text-red-300" },
  Medium: { icon: AlertCircle,   color: "text-amber-400",  bg: "bg-amber-500/10 border-amber-500/20", badge: "bg-amber-500/20 text-amber-300" },
  Low:    { icon: Info,          color: "text-blue-400",   bg: "bg-blue-500/10 border-blue-500/20",   badge: "bg-blue-500/20 text-blue-300" },
};

export default function GapAnalysis({ gaps }: GapAnalysisProps) {
  const sorted = [...gaps].sort((a, b) => {
    const order = { High: 0, Medium: 1, Low: 2 };
    return order[a.severity] - order[b.severity];
  });

  return (
    <div className="space-y-3">
      {sorted.map((gap, i) => {
        const cfg = severityConfig[gap.severity];
        const Icon = cfg.icon;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`flex gap-4 p-4 rounded-xl border ${cfg.bg}`}
          >
            <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${cfg.color}`} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-semibold text-slate-200">{gap.category}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${cfg.badge}`}>
                  {gap.severity}
                </span>
              </div>
              <p className="text-sm text-slate-400 mt-1">{gap.description}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
