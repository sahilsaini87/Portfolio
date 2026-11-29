"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";

interface NavbarProps {
  motionActive: boolean;
  setMotionActive: React.Dispatch<React.SetStateAction<boolean>>;
}

const navItems = [
  { label: "About", href: "#about", tag: "01" },
  { label: "Skills", href: "#skills", tag: "02" },
  { label: "S&AI Contributions", href: "#sai-contributions", tag: "03", highlight: true },
  { label: "Projects", href: "#projects", tag: "04" },
  { label: "Education & Achievements", href: "#education", tag: "05" },
  { label: "Contact", href: "#contact", tag: "06" },
];

export const Navbar: React.FC<NavbarProps> = ({ motionActive, setMotionActive }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPos = window.scrollY + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "py-2.5 bg-space-950/85 backdrop-blur-xl border-b border-sky-400/15 shadow-lg shadow-black/50" : "py-4 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Monogram */}
          <a
            href="#"
            className="group flex items-center gap-3 transition-transform hover:scale-105"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 p-px shadow-inner">
              <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-space-850/90 font-mono text-sm font-bold text-cyan-400 group-hover:text-cyan-300">
                SB
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-pulse" />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-mono text-sm font-semibold tracking-wider text-slate-100 flex items-center gap-1.5">
                sahil
                <span className="text-cyan-400 text-xs font-mono">.portfolio</span>
              </span>
              <span className="text-[10px] text-slate-400 font-mono">B.Tech CSE (AI & ML)</span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center gap-1 rounded-full border border-sky-400/15 bg-space-800/60 p-1.5 backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 rounded-full flex items-center gap-1.5 font-mono",
                    isActive
                      ? "text-cyan-300 font-semibold"
                      : "text-slate-400 hover:text-slate-200 hover:bg-white/5",
                    item.highlight && !isActive && "text-cyan-400/90"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-400/30"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="text-[10px] text-cyan-400/80">{item.tag}</span>
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Controls: 3D Motion Toggle & GitHub */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setMotionActive(!motionActive)}
              title={motionActive ? "Disable 3D Effects" : "Enable 3D Effects"}
              className={cn(
                "hidden sm:flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs transition-all",
                motionActive
                  ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.2)]"
                  : "border-slate-700 bg-space-800/80 text-slate-400 hover:text-slate-200"
              )}
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>3D: {motionActive ? "ON" : "OFF"}</span>
            </button>

            <a
              href={PORTFOLIO_DATA.profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-1.5 font-mono text-xs font-semibold text-space-950 shadow-md shadow-cyan-500/20 transition-all hover:scale-105"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-space-800/80 text-slate-300"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[65px] z-40 border-b border-sky-400/20 bg-space-950/95 px-6 py-6 backdrop-blur-2xl xl:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-2.5 font-mono text-sm text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-300 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-xs text-cyan-400">{item.tag}</span>
                    <span>{item.label}</span>
                  </span>
                  <span className="text-xs text-slate-500">→</span>
                </a>
              ))}
              <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => setMotionActive(!motionActive)}
                  className="flex items-center gap-2 rounded-lg border border-sky-400/20 bg-space-850 px-3 py-2 font-mono text-xs text-slate-300"
                >
                  <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                  <span>3D: {motionActive ? "ON" : "OFF"}</span>
                </button>
                <a
                  href={PORTFOLIO_DATA.profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2 font-mono text-xs font-semibold text-space-950"
                >
                  GitHub Profile
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
