"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, TrendingUp, Tags, AlertTriangle, Pencil, RotateCcw } from "lucide-react";
import { AnalysisResult } from "@/types/analysis";
import ScoreGauge from "./ScoreGauge";
import KeywordBadges from "./KeywordBadges";
import GapAnalysis from "./GapAnalysis";
import RewriteSuggestions from "./RewriteSuggestions";

interface AnalysisResultsProps {
  result: AnalysisResult;
  onReset: () => void;
}

const tabs = [
  { id: "overview",   label: "Overview",     icon: TrendingUp },
  { id: "keywords",   label: "Keywords",     icon: Tags },
  { id: "gaps",       label: "Gap Analysis", icon: AlertTriangle },
  { id: "rewrites",   label: "Rewrites",     icon: Pencil },
];

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50 text-center">
      <div className={`text-4xl font-bold ${color}`}>{value}</div>
      <div className="text-sm text-slate-400 mt-1">{label}</div>
    </div>
  );
}

function TabbedSections({ result }: { result: AnalysisResult }) {
  const [active, setActive] = useState("keywords");

  return (
    <div>
      <div className="flex gap-1 bg-slate-800/60 rounded-xl p-1 border border-slate-700/40 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all flex-1 justify-center
                ${active === tab.id
                  ? "bg-slate-700 text-slate-100 shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
                }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5">
        {active === "overview" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard label="Keywords Found"   value={result.keywords.found.length}   color="text-emerald-400" />
            <StatCard label="Keywords Missing" value={result.keywords.missing.length} color="text-red-400" />
            <StatCard label="Gaps Identified"  value={result.gapAnalysis.length}      color="text-amber-400" />
          </div>
        )}
        {active === "keywords" && (
          <KeywordBadges found={result.keywords.found} missing={result.keywords.missing} />
        )}
        {active === "gaps" && <GapAnalysis gaps={result.gapAnalysis} />}
        {active === "rewrites" && <RewriteSuggestions suggestions={result.rewriteSuggestions} />}
      </div>
    </div>
  );
}

export default function AnalysisResults({ result, onReset }: AnalysisResultsProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-100">Analysis Results</h2>
        <button
          onClick={onReset}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors px-3 py-1.5 rounded-lg hover:bg-slate-800"
        >
          <RotateCcw className="w-4 h-4" />
          New Analysis
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-5">
        <ScoreGauge score={result.matchScore} level={result.matchLevel} />
        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
          <p className="text-slate-300 leading-relaxed">{result.summary}</p>
          <div className="mt-4 pt-4 border-t border-slate-700/50">
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-semibold text-slate-200">Your Strengths</span>
            </div>
            <ul className="space-y-1.5">
              {result.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="text-amber-400 mt-1">•</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <TabbedSections result={result} />
    </motion.div>
  );
}
