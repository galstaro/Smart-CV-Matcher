"use client";

import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";

interface KeywordBadgesProps {
  found: string[];
  missing: string[];
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};
const item = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

export default function KeywordBadges({ found, missing }: KeywordBadgesProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Found */}
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <h3 className="font-semibold text-slate-200">Keywords Found</h3>
          <span className="ml-auto text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">
            {found.length}
          </span>
        </div>
        <motion.div
          className="flex flex-wrap gap-2"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {found.map((kw) => (
            <motion.span
              key={kw}
              variants={item}
              className="text-xs bg-emerald-500/15 text-emerald-300 border border-emerald-500/20 px-2.5 py-1 rounded-full"
            >
              {kw}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Missing */}
      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50">
        <div className="flex items-center gap-2 mb-4">
          <XCircle className="w-5 h-5 text-red-400" />
          <h3 className="font-semibold text-slate-200">Keywords Missing</h3>
          <span className="ml-auto text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">
            {missing.length}
          </span>
        </div>
        <motion.div
          className="flex flex-wrap gap-2"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {missing.map((kw) => (
            <motion.span
              key={kw}
              variants={item}
              className="text-xs bg-red-500/15 text-red-300 border border-red-500/20 px-2.5 py-1 rounded-full"
            >
              {kw}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
