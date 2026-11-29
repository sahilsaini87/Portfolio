"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  BrainCircuit,
  Compass,
  GraduationCap,
  MapPin,
  Calendar,
  Sparkles,
  Terminal,
  Camera,
  Layers,
  Briefcase,
  CheckCircle2,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";

export const About: React.FC = () => {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [isEditingAvatar, setIsEditingAvatar] = useState(false);
  const [tempUrl, setTempUrl] = useState("");

  const handleApplyAvatar = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempUrl.trim()) {
      setAvatarUrl(tempUrl.trim());
      setIsEditingAvatar(false);
    }
  };

  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
            <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
            <span>01 / ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-100">
            Curious mind,{" "}
            <span className="text-gradient">learning from first principles.</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl font-mono">
            // Rigorous computer science foundation, mathematical logic, and software engineering.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: 3D-Framed Avatar & Quick Metadata Card */}
          <div className="lg:col-span-5 w-full">
            <TiltCard glowColor="cyan" className="p-8">
              {/* Profile Avatar Container */}
              <div className="relative mx-auto w-48 h-48 sm:w-56 sm:h-56 rounded-2xl p-1 bg-gradient-to-tr from-cyan-400 via-sky-500 to-violet-600 shadow-neon-cyan">
                <div className="relative h-full w-full rounded-[14px] bg-space-950/90 overflow-hidden flex flex-col items-center justify-center border border-sky-400/20">
                  {avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={avatarUrl}
                      alt="Sahil"
                      className="h-full w-full object-cover"
                      onError={() => setAvatarUrl(null)}
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-4">
                      <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-600/30 border border-cyan-400/30 text-cyan-300 font-mono text-3xl font-black shadow-inner">
                        SB
                        <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] animate-pulse" />
                      </div>
                      <span className="mt-3 font-mono text-xs font-semibold text-slate-200">
                        {PORTFOLIO_DATA.profile.name}
                      </span>
                      <span className="text-[11px] font-mono text-cyan-400/80">
                        @{PORTFOLIO_DATA.profile.institution}
                      </span>
                    </div>
                  )}

                  <button
                    onClick={() => setIsEditingAvatar(!isEditingAvatar)}
                    title="Change profile avatar URL"
                    className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-space-800/90 border border-sky-400/30 text-slate-300 hover:text-cyan-300 transition-colors shadow-md"
                  >
                    <Camera className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {isEditingAvatar && (
                <form onSubmit={handleApplyAvatar} className="mt-4 pt-3 border-t border-slate-800 flex gap-2">
                  <input
                    type="url"
                    placeholder="Enter image URL..."
                    value={tempUrl}
                    onChange={(e) => setTempUrl(e.target.value)}
                    className="flex-1 bg-space-900 border border-sky-400/30 rounded-lg px-2.5 py-1 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-400"
                  />
                  <button
                    type="submit"
                    className="px-2.5 py-1 bg-cyan-400 text-space-950 font-mono text-xs font-bold rounded-lg hover:bg-cyan-300"
                  >
                    Set
                  </button>
                </form>
              )}

              {/* Quick Metadata Block */}
              <div className="mt-8 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Degree & Year</span>
                  </span>
                  <span className="text-slate-200 font-medium">B.Tech CSE (AI & ML) · Year 1</span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-violet-400" />
                    <span>Institution</span>
                  </span>
                  <span className="text-slate-200 font-medium">{PORTFOLIO_DATA.profile.institution}</span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-sky-400" />
                    <span>Cohort / Graduation</span>
                  </span>
                  <span className="text-slate-200 font-medium">Class of 2030 (Expected June)</span>
                </div>

                <div className="flex items-center justify-between py-2">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Status</span>
                  </span>
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active Engineering Student
                  </span>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right Column: Bio Paragraph + Highlight Cards */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-2xl border border-sky-400/25 bg-space-800/60 p-6 sm:p-8 backdrop-blur-md shadow-xl shadow-cyan-950/20">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                  <Terminal className="h-4 w-4" />
                  <span>Academic Background & Career Focus</span>
                </h3>
              </div>

              <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-sans">
                {PORTFOLIO_DATA.profile.bioParagraph}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                <div className="flex items-start gap-2 text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block text-[11px]">Degree Program:</span>
                    <strong className="text-slate-100">B.Tech CSE (AI & ML) · Year 1</strong>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block text-[11px]">Professional Objective:</span>
                    <strong className="text-slate-100">Software Engineering Internships</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <TiltCard glowColor="cyan" className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 mb-3">
                    <BrainCircuit className="h-4 w-4" />
                  </div>
                  <h4 className="font-mono text-xs font-bold text-slate-100 uppercase tracking-wide">
                    Technical Focus
                  </h4>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed font-sans">
                    Python scripting, modular design, clean unit testing, and problem solving.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-mono text-cyan-400 flex items-center justify-between">
                  <span>Track</span>
                  <span>AI & ML</span>
                </div>
              </TiltCard>

              <TiltCard glowColor="violet" className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-400/10 border border-violet-400/30 text-violet-400 mb-3">
                    <Layers className="h-4 w-4" />
                  </div>
                  <h4 className="font-mono text-xs font-bold text-slate-100 uppercase tracking-wide">
                    Academic Track
                  </h4>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed font-sans">
                    Hands-on project-first learning curriculum at Newton School of Technology, Pune.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-mono text-violet-400 flex items-center justify-between">
                  <span>2026 – 2030</span>
                  <span>Cohort</span>
                </div>
              </TiltCard>

              <TiltCard glowColor="mixed" className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400/10 border border-sky-400/30 text-sky-400 mb-3">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <h4 className="font-mono text-xs font-bold text-slate-100 uppercase tracking-wide">
                    Target Roles
                  </h4>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed font-sans">
                    Software Development Engineer Intern, Python Developer, and Tech Collaborator.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-mono text-sky-400 flex items-center justify-between">
                  <span>Opportunities</span>
                  <span>Summer 2027</span>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
