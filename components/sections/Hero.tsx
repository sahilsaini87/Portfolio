"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, Sparkles, Code2, Cpu, GitPullRequest } from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";

const HeroScene = dynamic(() => import("@/components/canvas/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[#06080F]">
      <div className="absolute inset-0 bg-radial-gradient opacity-30" />
    </div>
  ),
});

interface HeroProps {
  motionActive: boolean;
}

const roles = [
  "Python Developer",
  "AI/ML Explorer",
  "Software Engineer",
  "S&AI Contributor",
];

const floatingTags = [
  { label: "S&AI Open-Source Contributions", icon: GitPullRequest, highlight: true },
  { label: "Python Programming", icon: Code2 },
  { label: "Data Structures", icon: Cpu },
  { label: "Software Engineering", icon: Terminal },
];

export const Hero: React.FC<HeroProps> = ({ motionActive }) => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTarget = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 45 : 95;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentTarget.length) {
          setDisplayedText(currentTarget.slice(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentTarget.slice(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <section className="relative min-h-[94vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {motionActive && <HeroScene />}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center">
        {/* Top Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-space-850/80 px-4 py-1.5 backdrop-blur-md shadow-neon-cyan"
        >
          <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-xs text-cyan-200 tracking-wide">
            First-year engineering student · {PORTFOLIO_DATA.profile.institution}
          </span>
        </motion.div>

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 flex items-center gap-2 text-sm font-mono text-cyan-400 tracking-widest uppercase"
        >
          <Terminal className="h-4 w-4" />
          <span>{PORTFOLIO_DATA.profile.name} // Portfolio</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-3 max-w-4xl font-extrabold tracking-tight text-slate-100 text-4xl sm:text-6xl lg:text-7xl leading-[1.1]"
        >
          Building Intelligent Things.{" "}
          <span className="text-gradient block sm:inline">Exploring What’s Possible.</span>
        </motion.h1>

        {/* Typewriter Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-5 flex items-center justify-center font-mono text-lg sm:text-2xl text-slate-300"
        >
          <span className="text-cyan-400 font-semibold mr-2">{">"}</span>
          <span className="font-medium text-cyan-300 min-h-[32px] inline-block">
            {displayedText}
          </span>
          <span className="inline-block w-2.5 h-6 ml-1 bg-cyan-400 animate-pulse" />
        </motion.div>

        {/* Bio Summary */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed font-normal"
        >
          First-year B.Tech Computer Science (AI & ML) student at Newton School of Technology, Pune.
          Focused on building strong foundations in Python, software engineering, and machine
          intelligence.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#sai-contributions"
            className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-7 py-3.5 font-mono text-sm font-bold text-space-950 shadow-neon-cyan transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <GitPullRequest className="h-4 w-4" />
            <span>S&AI Pull Requests</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-sky-400/20 bg-space-800/80 px-7 py-3.5 font-mono text-sm font-medium text-slate-200 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/50 hover:bg-space-700/80 hover:text-white hover:scale-105 active:scale-95 shadow-glass-card"
          >
            <span>Explore Projects</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-space-900/80 px-6 py-3.5 font-mono text-sm font-medium text-slate-400 hover:text-slate-200 hover:border-slate-500 transition-all"
          >
            <span>Contact Me</span>
          </a>
        </motion.div>

        {/* Floating Glass Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5 max-w-3xl"
        >
          {floatingTags.map((tag) => {
            const Icon = tag.icon;
            return (
              <div
                key={tag.label}
                className={`group flex items-center gap-2 rounded-full border px-4 py-2 backdrop-blur-md text-xs font-mono transition-all duration-300 ${
                  tag.highlight
                    ? "border-cyan-400/50 bg-cyan-500/10 text-cyan-200 shadow-neon-cyan"
                    : "border-sky-400/15 bg-space-850/60 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-300"
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-cyan-400 transition-transform group-hover:scale-110" />
                <span>{tag.label}</span>
              </div>
            );
          })}
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-space-900 to-transparent" />
    </section>
  );
};
