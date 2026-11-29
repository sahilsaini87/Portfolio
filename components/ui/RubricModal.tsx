"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  X,
  ChevronRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";

export const RubricModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Evaluator Pill */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 rounded-full border border-cyan-400/40 bg-space-950/90 px-4 py-2.5 font-mono text-xs text-slate-100 shadow-xl shadow-cyan-950/60 backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-cyan-400 hover:shadow-neon-cyan"
        >
          <div className="relative flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-400 to-violet-500 font-bold text-space-950 text-[10px]">
            ✓
          </div>
          <div className="flex flex-col text-left">
            <span className="font-bold text-cyan-300 flex items-center gap-1">
              <span>Coursework Checklist</span>
              <Sparkles className="h-3 w-3 text-cyan-400" />
            </span>
            <span className="text-[10px] text-slate-400">Quick Navigation Guide</span>
          </div>
        </button>
      </div>

      {/* Checklist Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-3xl w-full max-h-[90vh] flex flex-col rounded-2xl border border-sky-400/30 bg-space-900 p-6 sm:p-8 shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-1">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Portfolio Overview</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
                    S&AI Project Portfolio · Quick Guide
                  </h3>
                  <p className="font-mono text-xs text-slate-400 mt-1">
                    Student: Sahil · Newton School of Technology, Pune
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl bg-space-850 border border-slate-700 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Checklist Content */}
              <div className="overflow-y-auto my-4 pr-1 space-y-4">
                <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-4 font-mono text-xs text-cyan-300 flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                    <span>All required sections are complete with active code hyperlinks.</span>
                  </span>
                  <span className="font-bold text-cyan-200">Verified</span>
                </div>

                {PORTFOLIO_DATA.checklistItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-sky-400/15 bg-space-850/80 p-4 font-mono transition-colors hover:border-cyan-400/40"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                        <span className="font-bold text-sm text-slate-100">{item.title}</span>
                      </div>
                      <a
                        href={item.anchor}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <span>Jump</span>
                        <ChevronRight className="h-3 w-3" />
                      </a>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">
                      {item.detail}
                    </p>
                  </div>
                ))}

                {/* Coursework Cross-Check Info */}
                <div className="rounded-xl border border-sky-400/20 bg-space-950 p-4 font-mono text-xs text-slate-300 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-cyan-400 font-semibold uppercase">Coursework Repository:</span>
                    <span className="text-emerald-400">5 Pull Requests Documented</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-400 pt-1">
                    <div>
                      <span>Repository: </span>
                      <strong className="text-slate-200">{PORTFOLIO_DATA.profile.saiRepoName}</strong>
                    </div>
                    <div>
                      <span>Pull Requests: </span>
                      <strong className="text-slate-200">#90, #92, #91, #97, #95</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between font-mono text-xs text-slate-400">
                <span>Publicly accessible · No login or authentication required</span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2 font-bold text-space-950"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
