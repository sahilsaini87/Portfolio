"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  GitPullRequest,
  ExternalLink,
  Github,
  CheckCircle2,
  FileCode,
  Terminal,
  HelpCircle,
  Lightbulb,
  ArrowUpRight,
  Filter,
} from "lucide-react";
import { PORTFOLIO_DATA, SaiPullRequest } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export const SaiContributions: React.FC = () => {
  const [selectedPR, setSelectedPR] = useState<SaiPullRequest | null>(null);
  const [filterTag, setFilterTag] = useState<string>("All");

  const filterOptions = [
    "All",
    "Boundary Testing",
    "Python Dictionaries",
    "Decimal",
    "List Comprehension",
    "Exception Handling",
  ];

  const filteredPRs = PORTFOLIO_DATA.saiContributions.filter((pr) => {
    if (filterTag === "All") return true;
    return pr.tags.some((t) => t.toLowerCase().includes(filterTag.toLowerCase()));
  });

  return (
    <section id="sai-contributions" className="relative py-24 sm:py-32 overflow-hidden bg-space-950/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>03 / S&AI OPEN-SOURCE CONTRIBUTIONS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-100">
              Open-Source Coursework <span className="text-gradient">Pull Requests.</span>
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl font-sans">
              Real open-source pull requests submitted to the official S&AI Python curriculum. Each task includes clear descriptions, what the code does in plain words, and direct links to GitHub.
            </p>
          </div>

          {/* Repository Info Card */}
          <div className="rounded-2xl border border-cyan-400/30 bg-space-900/90 p-4 sm:p-5 backdrop-blur-md self-start lg:self-auto shadow-neon-cyan">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/30 text-cyan-400">
                <Github className="h-6 w-6" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                  S&AI Organization Repository
                </span>
                <a
                  href={PORTFOLIO_DATA.profile.saiRepoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-sm sm:text-base font-bold text-cyan-300 hover:text-cyan-200 flex items-center gap-1.5 transition-colors"
                >
                  <span>{PORTFOLIO_DATA.profile.saiRepoName}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10 font-mono text-xs">
          <span className="text-slate-400 flex items-center gap-1 mr-2">
            <Filter className="h-3.5 w-3.5 text-cyan-400" />
            <span>Filter by Topic:</span>
          </span>
          {filterOptions.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilterTag(tag)}
              className={cn(
                "px-3 py-1.5 rounded-lg border transition-all",
                filterTag === tag
                  ? "bg-cyan-500/20 text-cyan-300 font-semibold border-cyan-400/40 shadow-neon-cyan"
                  : "bg-space-850/60 text-slate-400 border-sky-400/10 hover:border-sky-400/30 hover:text-slate-200"
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Pull Requests List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredPRs.map((pr) => (
            <div key={pr.taskId} className="h-full">
              <TiltCard glowColor="cyan" className="p-7 flex flex-col justify-between h-full border-sky-400/20">
                <div>
                  {/* Top Bar with Task ID & Status */}
                  <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-cyan-400/15 border border-cyan-400/30 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">
                        {pr.taskId}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {pr.taskNumberLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/10 border border-emerald-400/30 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300 font-medium">
                        <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                        <span>PR #{pr.prNumber}</span>
                      </span>
                    </div>
                  </div>

                  {/* Task Title */}
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {pr.taskTitle}
                  </h3>

                  {/* Plain Language Explanation (Beginner Friendly) */}
                  <div className="mt-4 rounded-xl bg-space-950/80 border border-sky-400/15 p-4">
                    <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
                      <Lightbulb className="h-3.5 w-3.5 text-yellow-400" />
                      <span>In Plain Words (What We Built):</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                      {pr.simpleWhatWeDid}
                    </p>
                  </div>

                  {/* The Rule & Specification */}
                  <div className="mt-3 rounded-xl bg-space-900/60 border border-slate-800/80 p-3.5">
                    <h4 className="font-mono text-[11px] text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Terminal className="h-3 w-3 text-violet-400" />
                      <span>Task Requirement & Expected Output:</span>
                    </h4>
                    <p className="text-xs text-slate-300 font-mono leading-relaxed">
                      {pr.goalAndContract}
                    </p>
                  </div>

                  {/* Why this matters */}
                  <div className="mt-3 text-xs text-slate-400 font-sans leading-relaxed">
                    <strong className="text-slate-300">Why it matters: </strong>
                    {pr.whyItMatters}
                  </div>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pr.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-space-900 border border-slate-800 font-mono text-[10px] text-slate-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Direct Action Links */}
                <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={pr.prUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-4 py-2 font-mono text-xs font-bold text-space-950 shadow-md hover:scale-105 active:scale-95 transition-all"
                  >
                    <GitPullRequest className="h-3.5 w-3.5" />
                    <span>View Pull Request #{pr.prNumber} →</span>
                  </a>

                  <div className="flex items-center gap-2">
                    <a
                      href={pr.issueUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono text-slate-400 hover:text-cyan-300 transition-colors flex items-center gap-1"
                    >
                      <span>Task Issue</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <span className="text-slate-600">·</span>
                    <button
                      onClick={() => setSelectedPR(pr)}
                      className="text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
                    >
                      View Code Details
                    </button>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>

      {/* Code Details Modal */}
      <AnimatePresence>
        {selectedPR && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-2xl border border-sky-400/30 bg-space-900 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="font-mono text-xs text-cyan-400 font-bold">
                    {selectedPR.taskId} · PULL REQUEST #{selectedPR.prNumber}
                  </span>
                  <h3 className="text-xl font-bold text-slate-100 mt-1">
                    {selectedPR.taskTitle}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedPR(null)}
                  className="p-1.5 rounded-lg bg-space-850 text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="my-5 space-y-4 font-sans text-xs text-slate-300">
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase text-cyan-400 mb-2">
                    Files Changed in this Pull Request:
                  </h4>
                  <div className="space-y-1.5 font-mono text-xs">
                    {selectedPR.filesModified.map((file) => (
                      <div
                        key={file}
                        className="rounded-lg bg-space-950 border border-slate-800 p-2.5 text-cyan-300 flex items-center justify-between"
                      >
                        <span className="flex items-center gap-2">
                          <FileCode className="h-3.5 w-3.5 text-slate-400" />
                          <span>{file}</span>
                        </span>
                        <span className="text-[10px] text-emerald-400 font-semibold">Included</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold uppercase text-violet-400 mb-1">
                    Automated Unittest Command:
                  </h4>
                  <div className="bg-space-950 p-3 rounded-lg border border-slate-800 font-mono text-[11px] text-slate-200">
                    {selectedPR.testCommand}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold uppercase text-yellow-400 mb-1">
                    Plain Language Summary:
                  </h4>
                  <p className="bg-space-950/70 p-3.5 rounded-xl border border-slate-800 leading-relaxed">
                    {selectedPR.simpleWhatWeDid}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3 font-mono text-xs">
                <button
                  onClick={() => setSelectedPR(null)}
                  className="px-4 py-2 rounded-lg bg-space-800 text-slate-300 hover:bg-space-700"
                >
                  Close
                </button>
                <a
                  href={selectedPR.prUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-cyan-400 font-bold text-space-950 hover:bg-cyan-300 flex items-center gap-1.5"
                >
                  <span>Open PR #{selectedPR.prNumber} on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
