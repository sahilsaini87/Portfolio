"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  Code2,
  ExternalLink,
  Github,
  X,
  CheckCircle2,
  FileText,
  UserCheck,
} from "lucide-react";
import { PORTFOLIO_DATA, ProjectDetail } from "@/lib/portfolio-data";

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);

  return (
    <section id="projects" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>04 / FEATURED PROJECTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-100">
              Technical Projects & <span className="text-gradient">Implementations.</span>
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl font-sans">
              Detailed breakdowns of projects covering the problem solved, how the software was architected, the technologies used, and my individual contribution.
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {PORTFOLIO_DATA.projects.map((project, index) => (
            <div key={project.id}>
              <TiltCard glowColor="cyan" className="p-8 sm:p-10 border-sky-400/25">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="rounded-full bg-cyan-400/10 border border-cyan-400/30 px-3 py-0.5 font-mono text-xs font-bold text-cyan-300">
                        {project.badge}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        Project 0{index + 1} // {project.category}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100">
                      {project.title}
                    </h3>
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-space-900 border border-slate-700 px-4 py-2 font-mono text-xs font-semibold text-slate-200 hover:text-cyan-300 hover:border-cyan-400 transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      <span>Code Repository</span>
                    </a>
                    <a
                      href={project.docsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-4 py-2 font-mono text-xs font-bold text-space-950 shadow-md hover:scale-105 transition-all"
                    >
                      <FileText className="h-4 w-4" />
                      <span>README Docs</span>
                    </a>
                  </div>
                </div>

                {/* Structured Fields in Simple Language */}
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Left Column: Problem & Solution */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2">
                        <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
                        <span>Problem Statement:</span>
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed font-sans bg-space-950/60 p-4 rounded-xl border border-slate-800/80">
                        {project.problemStatement}
                      </p>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-violet-400 mb-2">
                        <span className="flex h-1.5 w-1.5 rounded-full bg-violet-400" />
                        <span>Solution Architecture:</span>
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed font-sans bg-space-950/60 p-4 rounded-xl border border-slate-800/80">
                        {project.solutionArchitecture}
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Individual Role & Tech Stack */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>Individual Contribution:</span>
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed font-sans bg-space-950/60 p-4 rounded-xl border border-slate-800/80">
                        {project.individualContribution}
                      </p>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-sky-400 mb-2">
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Tech Stack:</span>
                      </h4>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-sky-400/20 bg-space-900 px-3 py-1 font-mono text-xs text-cyan-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Key Features:
                      </h4>
                      <ul className="space-y-1.5">
                        {project.features.map((feat, fIdx) => (
                          <li key={fIdx} className="text-xs text-slate-300 flex items-start gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="text-slate-500">Documented code with unit testing</span>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
                  >
                    <span>Inspect Architecture Summary</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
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
                    PROJECT ARCHITECTURE SUMMARY
                  </span>
                  <h3 className="text-2xl font-bold text-slate-100 mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-lg bg-space-850 text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="my-5 space-y-4 text-xs font-sans text-slate-300">
                <div>
                  <h4 className="font-mono text-xs font-bold text-cyan-400 uppercase mb-1">
                    Problem Statement:
                  </h4>
                  <p className="bg-space-950 p-3.5 rounded-lg border border-slate-800">
                    {selectedProject.problemStatement}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold text-violet-400 uppercase mb-1">
                    Solution Architecture:
                  </h4>
                  <p className="bg-space-950 p-3.5 rounded-lg border border-slate-800">
                    {selectedProject.solutionArchitecture}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold text-emerald-400 uppercase mb-1">
                    Individual Contribution:
                  </h4>
                  <p className="bg-space-950 p-3.5 rounded-lg border border-slate-800">
                    {selectedProject.individualContribution}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3 font-mono text-xs">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg bg-space-800 text-slate-300 hover:bg-space-700"
                >
                  Close
                </button>
                <a
                  href={selectedProject.docsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-cyan-400 font-bold text-space-950 hover:bg-cyan-300 flex items-center gap-1.5"
                >
                  <span>Open README on GitHub</span>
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
