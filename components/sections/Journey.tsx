"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Code2,
  GitBranch,
  Terminal,
  Cpu,
  Sparkles,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Milestone {
  number: string;
  tag: string;
  title: string;
  description: string;
  details: string[];
  techPills: string[];
  icon: React.ElementType;
}

const milestones: Milestone[] = [
  {
    number: "01",
    tag: "Foundation",
    title: "Beginning engineering journey in CSE (AI & ML)",
    description:
      "Stepping into Newton School of Technology, Pune. Setting high aspirations for software architecture, computational thinking, and machine intelligence.",
    details: [
      "Immersed into first-principles computer science concepts.",
      "Developing daily coding discipline and structured problem-solving habits.",
      "Engaging with a vibrant cohort of builders and peer innovators.",
    ],
    techPills: ["CS Fundamentals", "Discrete Math", "Computational Logic"],
    icon: Compass,
  },
  {
    number: "02",
    tag: "First Code",
    title: "Learning Python and programming fundamentals",
    description:
      "Writing my first Python scripts, mastering control flow, modular functions, object-oriented concepts, and memory models.",
    details: [
      "Built CLI scripts, math solvers, and interactive terminal games.",
      "Explored standard library tools (sys, os, math, collections, itertools).",
      "Gained deep appreciation for Python's readability and expressive power.",
    ],
    techPills: ["Python 3", "OOP", "Control Flow", "File I/O"],
    icon: Code2,
  },
  {
    number: "03",
    tag: "Developer Workflow",
    title: "Exploring Git, GitHub, and Linux/CLI",
    description:
      "Transitioning from writing isolated code to industry-standard developer environments: terminal navigation, bash scripts, Git branching, and GitHub workflows.",
    details: [
      "Mastered git commit hygiene, branch isolation, and merge resolution.",
      "Adopted Linux shell scripting, environment variables, and SSH keys.",
      "Configured VS Code with high-efficiency debugger configurations.",
    ],
    techPills: ["Git", "GitHub", "Linux Bash", "VS Code"],
    icon: GitBranch,
  },
  {
    number: "04",
    tag: "Building",
    title: "Working on college projects and web interfaces",
    description:
      "Applying programming knowledge into real projects: interactive web interfaces, algorithmic coursework repositories, and utility tools.",
    details: [
      "Engineered full-stack responsive web interfaces using modern frameworks.",
      "Created structured coursework repositories with comprehensive documentation.",
      "Iterated based on code reviews and mentor feedback.",
    ],
    techPills: ["Next.js", "Web Interfaces", "Responsive Design", "APIs"],
    icon: Terminal,
  },
  {
    number: "05",
    tag: "Direction",
    title: "Exploring Artificial Intelligence and Machine Learning",
    description:
      "Venturing into data manipulation with NumPy/Pandas, linear regression models, and the theoretical underpinnings of neural networks.",
    details: [
      "Hands-on exploratory data analysis (EDA) and dataset cleaning.",
      "Studying loss functions, gradient descent, and training dynamics.",
      "Charting roadmap toward deep learning, transformers, and autonomous AI agents.",
    ],
    techPills: ["Machine Learning", "Data Analysis", "NumPy", "Neural Networks"],
    icon: Cpu,
  },
];

export const Journey: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<number>(0);

  return (
    <section id="journey" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
            <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
            <span>05 / MY JOURNEY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-100">
            How I&apos;m Growing <span className="text-gradient">Into Engineering.</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl font-mono">
            // A chronological progression of milestones, mindset shifts, and continuous skill elevation.
          </p>
        </div>

        {/* Vertical Progression Line with Glowing Nodes */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-6 sm:left-8 top-6 bottom-6 w-0.5 bg-gradient-to-b from-cyan-400 via-sky-500 to-violet-600 opacity-30" />

          {/* Milestone List */}
          <div className="space-y-8 sm:space-y-12">
            {milestones.map((milestone, idx) => {
              const Icon = milestone.icon;
              const isSelected = selectedMilestone === idx;

              return (
                <div
                  key={milestone.number}
                  className="relative flex items-start gap-6 sm:gap-10 group"
                  onClick={() => setSelectedMilestone(idx)}
                >
                  {/* Glowing Milestone Node */}
                  <div className="relative z-10 flex h-12 w-12 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl border border-sky-400/30 bg-space-950/90 backdrop-blur-md shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:border-cyan-400">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-400 transition-transform group-hover:rotate-6" />
                    <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-400 font-mono text-[9px] font-bold text-space-950">
                      {milestone.number}
                    </span>
                  </div>

                  {/* Milestone Card Content */}
                  <div
                    className={cn(
                      "flex-1 rounded-2xl border p-6 sm:p-7 backdrop-blur-md transition-all duration-300 cursor-pointer",
                      isSelected
                        ? "border-sky-400/40 bg-space-850/90 shadow-xl shadow-cyan-950/50"
                        : "border-sky-400/15 bg-space-800/60 hover:border-sky-400/30 hover:bg-space-850/70"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
                        <Sparkles className="h-3 w-3" />
                        <span>Step {milestone.number} · {milestone.tag}</span>
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        Milestone
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                      {milestone.title}
                    </h3>

                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                      {milestone.description}
                    </p>

                    {/* Milestone Detailed Bullets */}
                    <div className="mt-4 space-y-2 pt-3 border-t border-slate-800/70">
                      {milestone.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-400">
                          <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Pills */}
                    <div className="mt-5 flex flex-wrap gap-2 pt-2">
                      {milestone.techPills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-lg border border-sky-400/15 bg-space-900 px-2.5 py-1 font-mono text-[11px] text-cyan-300"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
