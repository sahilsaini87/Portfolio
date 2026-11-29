"use client";

import React from "react";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  Code2,
  GitBranch,
  Terminal,
  Globe,
  Cpu,
  Sparkles,
  ArrowUpRight,
  Flame,
  BookOpen,
} from "lucide-react";

interface BentoArea {
  id: string;
  title: string;
  category: string;
  status: string;
  description: string;
  keywords: string[];
  icon: React.ElementType;
  glowColor: "cyan" | "violet" | "mixed";
  colSpan: string; // for bento layout
}

const bentoItems: BentoArea[] = [
  {
    id: "python",
    title: "Python Programming",
    category: "Language Mastery",
    status: "Daily Problem Sets",
    description:
      "Deepening fluency in Python internals: generator pipelines, dunder methods, abstract base classes, asynchronous asyncio paradigms, and competitive algorithmic challenges.",
    keywords: ["OOP", "Generators", "AsyncIO", "Type Hints", "PyTest", "Algorithms"],
    icon: Code2,
    glowColor: "cyan",
    colSpan: "lg:col-span-8",
  },
  {
    id: "git",
    title: "Git & GitHub",
    category: "Workflow",
    status: "Active Repositories",
    description:
      "Mastering clean commits, interactive rebasing, branch topologies, and open-source project structures.",
    keywords: ["Rebase", "Pull Requests", "CI/CD Actions", "Branching", "Collaboration"],
    icon: GitBranch,
    glowColor: "violet",
    colSpan: "lg:col-span-4",
  },
  {
    id: "linux",
    title: "Linux & Command Line",
    category: "Systems",
    status: "Terminal Daily",
    description:
      "Comfortable in Bash / Zsh environments: process management, stream redirection, piping, permissions, and shell scripting.",
    keywords: ["Bash", "Zsh", "Pipes & Grep", "Processes", "SSH", "Cron"],
    icon: Terminal,
    glowColor: "mixed",
    colSpan: "lg:col-span-4",
  },
  {
    id: "web",
    title: "Web Development",
    category: "Frontend & Fullstack",
    status: "Interactive Experiences",
    description:
      "Building modern web frontends using Next.js App Router, React 18, Tailwind CSS, TypeScript, and interactive WebGL / Three.js canvases.",
    keywords: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "WebGL"],
    icon: Globe,
    glowColor: "cyan",
    colSpan: "lg:col-span-4",
  },
  {
    id: "ai-ml",
    title: "Artificial Intelligence & ML",
    category: "Intelligence & Data",
    status: "Core Specialization",
    description:
      "Studying machine learning fundamentals: data pre-processing with Pandas/NumPy, cost functions, gradient descent optimization, and building intuition for neural architectures.",
    keywords: ["NumPy", "Pandas", "Scikit-Learn", "Gradient Descent", "Linear Algebra", "Supervised Learning"],
    icon: Cpu,
    glowColor: "violet",
    colSpan: "lg:col-span-4",
  },
];

export const Learning: React.FC = () => {
  return (
    <section id="learning" className="relative py-24 sm:py-32 overflow-hidden bg-space-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
            <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
            <span>06 / CURRENTLY LEARNING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-100">
            What I&apos;m Actively <span className="text-gradient">Exploring.</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl font-mono">
            // Bento-grid snapshot of active study tracks, experimental labs, and ongoing semester goals.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {bentoItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className={item.colSpan}>
                <TiltCard glowColor={item.glowColor} className="p-7 flex flex-col justify-between h-full">
                  <div>
                    {/* Bento Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-space-900 border border-sky-400/20 text-cyan-400 font-mono">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            {item.category}
                          </span>
                          <h3 className="text-xl font-bold text-slate-100">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/20 bg-space-900 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                        <Flame className="h-3 w-3 text-cyan-400" />
                        <span>{item.status}</span>
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Keyword Tags */}
                  <div className="mt-6 pt-4 border-t border-slate-800">
                    <div className="flex flex-wrap gap-1.5">
                      {item.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-md border border-sky-400/10 bg-space-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-cyan-400/30 hover:text-cyan-300"
                        >
                          #{kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
