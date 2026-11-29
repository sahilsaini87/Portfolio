"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  GraduationCap,
  Calendar,
  MapPin,
  ChevronDown,
  BookOpen,
  Award,
  Sparkles,
  School,
  ExternalLink,
  Trophy,
  CheckCircle2,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export const Education: React.FC = () => {
  const [showSecondary, setShowSecondary] = useState(false);
  const { education, priorEducation, achievements } = PORTFOLIO_DATA.educationAndAchievements;

  return (
    <section id="education" className="relative py-24 sm:py-32 overflow-hidden bg-space-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>05 / EDUCATION & ACHIEVEMENTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-100">
              Academic Background & <span className="text-gradient">Certifications.</span>
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl font-sans">
              Degree studies at Newton School of Technology, Pune, along with professional certifications and coursework credentials.
            </p>
          </div>
        </div>

        {/* Primary Degree Card */}
        <div className="max-w-5xl mx-auto space-y-12">
          <TiltCard glowColor="cyan" className="p-8 sm:p-10 border-sky-400/25">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-slate-800">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 border border-cyan-400/30 text-cyan-400 font-mono">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 font-mono text-[11px] text-cyan-300 mb-2">
                    <Sparkles className="h-3 w-3" />
                    <span>Undergraduate Degree · In Progress</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100">
                    {education.institution}
                  </h3>
                  <p className="mt-1 text-base sm:text-lg font-mono text-cyan-300 font-semibold">
                    {education.degree}
                  </p>
                </div>
              </div>

              {/* Time & Location Badge */}
              <div className="flex sm:flex-col sm:items-end justify-between gap-2 font-mono text-xs text-slate-400">
                <span className="flex items-center gap-1.5 rounded-md bg-space-900 border border-slate-800 px-3 py-1.5 text-slate-200">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{education.duration}</span>
                </span>
                <span className="flex items-center gap-1.5 text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-violet-400" />
                  <span>{education.location}</span>
                </span>
              </div>
            </div>

            {/* Coursework & Pedagogy */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <BookOpen className="h-4 w-4 text-cyan-400" />
                  <span>Key Coursework</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((subject) => (
                    <span
                      key={subject}
                      className="rounded-lg border border-sky-400/15 bg-space-900/80 px-3 py-1.5 font-mono text-xs text-slate-300"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <Award className="h-4 w-4 text-violet-400" />
                  <span>Program Focus</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans bg-space-950/60 p-4 rounded-xl border border-slate-800">
                  {education.description}
                </p>
              </div>
            </div>

            {/* Expandable Class XII */}
            <div className="mt-8 pt-6 border-t border-slate-800">
              <button
                onClick={() => setShowSecondary(!showSecondary)}
                className="w-full flex items-center justify-between text-xs font-mono text-slate-400 hover:text-cyan-300 transition-colors py-2"
              >
                <span className="flex items-center gap-2">
                  <School className="h-4 w-4 text-cyan-400" />
                  <span>Prior Education · Senior Secondary / Class XII (PCM)</span>
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    showSecondary && "rotate-180 text-cyan-400"
                  )}
                />
              </button>

              <AnimatePresence>
                {showSecondary && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden mt-3 pt-3 border-t border-slate-800/60"
                  >
                    <div className="rounded-xl bg-space-900/90 border border-slate-800 p-4 font-mono text-xs text-slate-300 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <span className="font-semibold text-slate-100">
                          {priorEducation.degree} · {priorEducation.stream}
                        </span>
                        <span className="text-slate-400">{priorEducation.duration}</span>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed font-sans">
                        {priorEducation.details}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </TiltCard>

          {/* Verified Certifications Grid */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                <Trophy className="h-4 w-4" />
                <span>Verified Certifications & Credentials</span>
              </h3>
              <span className="font-mono text-xs text-slate-400">
                Completed with Verified Credentials
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((item) => (
                <div key={item.title} className="h-full">
                  <TiltCard glowColor="violet" className="p-6 flex flex-col justify-between h-full border-sky-400/15">
                    <div>
                      {/* Top Bar with Category & Date */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="rounded-full bg-violet-500/10 border border-violet-400/30 px-2.5 py-0.5 font-mono text-[10px] text-violet-300 font-semibold">
                          {item.category}
                        </span>
                        <span className="font-mono text-xs text-slate-400 flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-cyan-400" />
                          <span>{item.date}</span>
                        </span>
                      </div>

                      {/* Title */}
                      <h4 className="text-base sm:text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                        {item.title}
                      </h4>
                      <p className="font-mono text-xs text-cyan-400/80 mt-0.5">
                        {item.organization}
                      </p>

                      {/* Description */}
                      <p className="mt-3 text-xs text-slate-300 leading-relaxed font-sans">
                        {item.description}
                      </p>

                      {/* Credential ID */}
                      {item.credentialId && (
                        <div className="mt-3 font-mono text-[10px] text-slate-500">
                          Credential ID: <span className="text-slate-300">{item.credentialId}</span>
                        </div>
                      )}
                    </div>

                    {/* Verification Link */}
                    <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between">
                      <a
                        href={item.verificationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <span>View Credential</span>
                        <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                      </a>
                      <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Verified</span>
                      </span>
                    </div>
                  </TiltCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
