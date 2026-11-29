"use client";

import React, { useState } from "react";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  Code2,
  Cpu,
  Wrench,
  ExternalLink,
  Filter,
  CheckCircle2,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Programming Languages",
    "Core Concepts & Problem Solving",
    "Developer Tools & Systems",
  ];

  const filteredSkills = PORTFOLIO_DATA.skills.filter((skill) => {
    if (selectedCategory === "All") return true;
    return skill.category === selectedCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Programming Languages":
        return Code2;
      case "Core Concepts & Problem Solving":
        return Cpu;
      default:
        return Wrench;
    }
  };

  return (
    <section id="skills" className="relative py-24 sm:py-32 overflow-hidden bg-space-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>02 / TECHNICAL SKILLS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-100">
              Applied Skills & <span className="text-gradient">Real Evidence.</span>
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl font-sans">
              A transparent breakdown of the programming languages, problem-solving techniques, and developer tools I use, each linked directly to real code or pull requests.
            </p>
          </div>

          <div className="rounded-xl border border-sky-400/20 bg-space-900/90 px-4 py-2.5 font-mono text-xs text-cyan-300">
            <span>Every skill supported by real project code</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 font-mono text-xs">
          <span className="text-slate-400 flex items-center gap-1 mr-2">
            <Filter className="h-3.5 w-3.5 text-cyan-400" />
            <span>Filter Category:</span>
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-3.5 py-1.5 rounded-lg border transition-all",
                selectedCategory === cat
                  ? "bg-cyan-500/20 text-cyan-300 font-semibold border-cyan-400/40 shadow-neon-cyan"
                  : "bg-space-850/60 text-slate-400 border-sky-400/10 hover:border-sky-400/30 hover:text-slate-200"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => {
            const Icon = getCategoryIcon(skill.category);
            return (
              <div key={skill.name} className="h-full">
                <TiltCard glowColor="cyan" className="p-6 flex flex-col justify-between h-full border-sky-400/15">
                  <div>
                    {/* Top Row: Category & Level */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-400">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="font-mono text-[11px] text-slate-400">
                          {skill.category}
                        </span>
                      </div>
                      <span className="rounded-full bg-space-900 border border-slate-800 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300 font-medium">
                        {skill.level}
                      </span>
                    </div>

                    {/* Skill Name */}
                    <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                      {skill.name}
                    </h3>

                    {/* Evidence Summary Box */}
                    <div className="mt-4 rounded-xl bg-space-950/80 border border-sky-400/15 p-3.5">
                      <div className="flex items-center justify-between mb-1.5 font-mono text-[10px] text-cyan-400 font-semibold uppercase tracking-wider">
                        <span>Where I Used It:</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans">
                        {skill.evidenceText}
                      </p>
                    </div>
                  </div>

                  {/* Direct Code Link */}
                  <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                    <a
                      href={skill.evidenceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <span>View Code Evidence</span>
                      <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                    </a>
                    <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      <span>Verified</span>
                    </span>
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
