import React from "react";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-sky-400/15 bg-space-950/95 py-12 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Identity & Status */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 font-mono font-bold text-xs">
                SB
              </div>
              <span className="font-mono text-base font-bold text-slate-100">
                {PORTFOLIO_DATA.profile.name} <span className="text-cyan-400 text-xs font-mono">// Portfolio</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed font-sans">
              First-year B.Tech Computer Science (AI & ML) student at Newton School of Technology, Pune. Demonstrating professional background, academic learning, and S&AI software engineering contributions.
            </p>
          </div>

          {/* Quick Jump Links */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-mono text-slate-400">
              <li>
                <a href="#about" className="hover:text-cyan-300 transition-colors">
                  01 / About Me
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-cyan-300 transition-colors">
                  02 / Technical Skills
                </a>
              </li>
              <li>
                <a href="#sai-contributions" className="hover:text-cyan-300 transition-colors font-semibold text-cyan-400/90">
                  03 / S&AI Contributions
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-cyan-300 transition-colors">
                  04 / Projects
                </a>
              </li>
              <li>
                <a href="#education" className="hover:text-cyan-300 transition-colors">
                  05 / Education & Achievements
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-cyan-300 transition-colors">
                  06 / Contact & Profiles
                </a>
              </li>
            </ul>
          </div>

          {/* Social / Connect */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">
              Profiles
            </h4>
            <ul className="space-y-2 text-xs font-mono text-slate-400">
              <li>
                <a
                  href={PORTFOLIO_DATA.profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-cyan-300 transition-colors"
                >
                  <Github className="h-3.5 w-3.5 text-cyan-400" />
                  <span>github.com/{PORTFOLIO_DATA.profile.githubUsername}</span>
                </a>
              </li>
              <li>
                <a
                  href={PORTFOLIO_DATA.profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-cyan-300 transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5 text-violet-400" />
                  <span>LinkedIn Profile</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                  className="flex items-center gap-2 hover:text-cyan-300 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-sky-400" />
                  <span>{PORTFOLIO_DATA.profile.email}</span>
                </a>
              </li>
              <li>
                <span className="text-slate-500">{PORTFOLIO_DATA.profile.institution}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.profile.name}. All contributions and code publicly accessible on GitHub.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Newton School of Technology, Pune</span>
            <a
              href="#"
              className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
