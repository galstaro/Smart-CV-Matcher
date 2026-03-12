"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Brain } from "lucide-react";
import { AnalysisResult } from "@/types/analysis";
import UploadForm from "@/components/UploadForm";
import AnalysisResults from "@/components/AnalysisResults";

export default function Home() {
  const [result, setResult] = useState<AnalysisResult | null>(null);

  return (
    <div className="min-h-screen bg-[#0f172a] relative overflow-x-hidden">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute -top-20 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-violet-900/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 mb-5">
            <Brain className="w-4 h-4 text-violet-400" />
            <span className="text-sm text-violet-300 font-medium">Powered by GPT-4o</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-3 tracking-tight">
            Smart{" "}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              CV Matcher
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Upload your CV and paste a job description to get an AI-powered match score,
            gap analysis, and tailored rewrite suggestions.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mt-5">
            {["Match Score", "Keyword Analysis", "Gap Analysis", "CV Rewrites"].map((f) => (
              <span
                key={f}
                className="text-xs text-slate-400 bg-slate-800/60 border border-slate-700/50 px-3 py-1 rounded-full"
              >
                <Sparkles className="w-3 h-3 inline mr-1 text-violet-400" />
                {f}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Main content */}
        <AnimatePresence mode="wait">
          {result ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <AnalysisResults result={result} onReset={() => setResult(null)} />
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <UploadForm onResult={setResult} />
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-center text-xs text-slate-600 mt-10">
          Your data is sent directly to OpenAI and is not stored.
        </p>
      </div>
    </div>
  );
}
