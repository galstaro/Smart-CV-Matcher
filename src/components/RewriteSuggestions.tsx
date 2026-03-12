"use client";

import { motion } from "framer-motion";
import { ArrowRight, Lightbulb } from "lucide-react";
import { RewriteSuggestion } from "@/types/analysis";

interface RewriteSuggestionsProps {
  suggestions: RewriteSuggestion[];
}

export default function RewriteSuggestions({ suggestions }: RewriteSuggestionsProps) {
  return (
    <div className="space-y-4">
      {suggestions.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden"
        >
          {/* Reason header */}
          <div className="flex items-start gap-2 px-4 py-3 bg-violet-500/10 border-b border-violet-500/20">
            <Lightbulb className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
            <p className="text-xs text-violet-300">{s.reason}</p>
          </div>

          {/* Before / After */}
          <div className="p-4 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-start">
            <div>
              <span className="text-xs text-slate-500 uppercase tracking-widest block mb-1.5">Before</span>
              <p className="text-sm text-slate-400 bg-slate-900/50 rounded-lg p-3 border border-slate-700/30">
                {s.original}
              </p>
            </div>
            <div className="hidden md:flex items-center justify-center mt-7">
              <ArrowRight className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <span className="text-xs text-emerald-500 uppercase tracking-widest block mb-1.5">After</span>
              <p className="text-sm text-emerald-300 bg-emerald-500/5 rounded-lg p-3 border border-emerald-500/20">
                {s.suggested}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
