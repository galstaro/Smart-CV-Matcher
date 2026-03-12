"use client";

import { useState, useRef, DragEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, Sparkles, X, Loader2, BriefcaseIcon } from "lucide-react";
import { AnalysisResult } from "@/types/analysis";

interface UploadFormProps {
  onResult: (result: AnalysisResult) => void;
}

export default function UploadForm({ onResult }: UploadFormProps) {
  const [cvText, setCvText] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [jdText, setJdText] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    const allowed = ["application/pdf", "text/plain"];
    if (!allowed.includes(file.type) && !file.name.endsWith(".pdf") && !file.name.endsWith(".txt")) {
      setError("Only PDF or TXT files are supported.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("File must be under 5 MB.");
      return;
    }
    setCvFile(file);
    setCvText("");
    setError("");
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleSubmit = async () => {
    if (!cvText.trim() && !cvFile) {
      setError("Please provide your CV as text or upload a file.");
      return;
    }
    if (!jdText.trim()) {
      setError("Please paste the job description.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("jdText", jdText);
      if (cvFile) {
        formData.append("cvFile", cvFile);
      } else {
        formData.append("cvText", cvText);
      }

      const res = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error ?? "Analysis failed");
      onResult(data as AnalysisResult);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* CV Section */}
      <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-violet-400" />
          <h2 className="font-semibold text-slate-200">Your CV / Resume</h2>
        </div>

        {/* Drag-and-drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => !cvFile && fileInputRef.current?.click()}
          className={`
            relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all mb-4
            ${isDragging
              ? "border-violet-500 bg-violet-500/10"
              : cvFile
              ? "border-emerald-500/50 bg-emerald-500/5 cursor-default"
              : "border-slate-600 hover:border-slate-500 hover:bg-slate-700/30"
            }
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
          <AnimatePresence mode="wait">
            {cvFile ? (
              <motion.div
                key="file"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center gap-3"
              >
                <FileText className="w-8 h-8 text-emerald-400" />
                <div className="text-left">
                  <p className="text-sm font-medium text-emerald-300">{cvFile.name}</p>
                  <p className="text-xs text-slate-400">{(cvFile.size / 1024).toFixed(1)} KB</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); setCvFile(null); }}
                  className="ml-auto p-1 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Upload className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                <p className="text-sm text-slate-400">
                  Drop your PDF or TXT here, or{" "}
                  <span className="text-violet-400 underline underline-offset-2">browse</span>
                </p>
                <p className="text-xs text-slate-500 mt-1">Max 5 MB</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Divider */}
        {!cvFile && (
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 h-px bg-slate-700" />
            <span className="text-xs text-slate-500">or paste text</span>
            <div className="flex-1 h-px bg-slate-700" />
          </div>
        )}

        {!cvFile && (
          <textarea
            value={cvText}
            onChange={(e) => setCvText(e.target.value)}
            placeholder="Paste your CV text here…"
            rows={8}
            className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-sm text-slate-300 placeholder-slate-600 resize-none focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-transparent transition-all"
          />
        )}
      </div>

      {/* JD Section */}
      <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6">
        <div className="flex items-center gap-2 mb-4">
          <BriefcaseIcon className="w-5 h-5 text-blue-400" />
          <h2 className="font-semibold text-slate-200">Job Description</h2>
        </div>
        <textarea
          value={jdText}
          onChange={(e) => setJdText(e.target.value)}
          placeholder="Paste the full job description here…"
          rows={10}
          className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-sm text-slate-300 placeholder-slate-600 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
        />
      </div>

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3"
          >
            <X className="w-4 h-4 shrink-0" />
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit */}
      <motion.button
        onClick={handleSubmit}
        disabled={loading}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-2xl transition-all shadow-lg shadow-violet-500/20"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Analyzing with GPT-4o…
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Analyze Match
          </>
        )}
      </motion.button>
    </div>
  );
}
