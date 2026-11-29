"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  Mail,
  Github,
  Linkedin,
  Send,
  Copy,
  Check,
  Terminal,
  MessageSquare,
  ExternalLink,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/portfolio-data";

export const Contact: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");

  const contactChannels = [
    {
      name: "Professional Email",
      value: PORTFOLIO_DATA.profile.email,
      href: `mailto:${PORTFOLIO_DATA.profile.email}`,
      label: "Direct Email",
      icon: Mail,
      note: "Primary Contact",
      color: "cyan" as const,
    },
    {
      name: "GitHub Profile",
      value: `github.com/${PORTFOLIO_DATA.profile.githubUsername}`,
      href: PORTFOLIO_DATA.profile.githubUrl,
      label: "Code & Contributions",
      icon: Github,
      note: "Public Repositories & PRs",
      color: "violet" as const,
    },
    {
      name: "LinkedIn Network",
      value: "linkedin.com/in/sahil-example",
      href: PORTFOLIO_DATA.profile.linkedinUrl,
      label: "Professional Profile",
      icon: Linkedin,
      note: "Career & Tech Network",
      color: "mixed" as const,
    },
  ];

  const handleCopy = (value: string, index: number) => {
    navigator.clipboard.writeText(value);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus("error");
      return;
    }

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#22D3EE", "#818CF8", "#38BDF8", "#F8FAFC"],
      });
    } catch {
      // Fallback
    }

    const mailtoSubject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Message from ${formData.name.trim()}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );

    window.open(`mailto:${PORTFOLIO_DATA.profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`);

    setFormStatus("success");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>06 / CONTACT & PROFILES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-100">
              Get in Touch & <span className="text-gradient">Connect.</span>
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl font-sans">
              Feel free to reach out for engineering questions, collaborations, or internship opportunities.
            </p>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Direct Channel Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-sky-400/15 bg-space-800/50 p-6 backdrop-blur-md mb-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400 flex items-center gap-2 mb-2">
                <Terminal className="h-4 w-4" />
                <span>Direct Contact Channels</span>
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                You can reach me directly via email or check out my code and background on GitHub and LinkedIn.
              </p>
            </div>

            {contactChannels.map((channel, idx) => {
              const Icon = channel.icon;
              const isCopied = copiedIndex === idx;

              return (
                <div key={channel.name}>
                  <TiltCard glowColor={channel.color} className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-space-900 border border-sky-400/20 text-cyan-400">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            {channel.label}
                          </span>
                          <h4 className="font-mono text-sm font-bold text-slate-100">
                            {channel.name}
                          </h4>
                          <span className="font-mono text-xs text-cyan-300 break-all block">
                            {channel.value}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleCopy(channel.value, idx)}
                          title="Copy details"
                          className="p-2.5 rounded-lg bg-space-900 border border-slate-700 text-slate-400 hover:text-cyan-300 hover:border-cyan-400 transition-colors"
                        >
                          {isCopied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                        </button>
                        <a
                          href={channel.href}
                          target="_blank"
                          rel="noreferrer"
                          title={`Open ${channel.name}`}
                          className="p-2.5 rounded-lg bg-space-900 border border-slate-700 text-slate-400 hover:text-cyan-300 hover:border-cyan-400 transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              );
            })}
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <TiltCard glowColor="cyan" className="p-8 sm:p-10 border-sky-400/25">
              <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 mb-2">
                <MessageSquare className="h-4 w-4" />
                <span>SEND DIRECT MESSAGE</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-100">
                Send a Message
              </h3>
              <p className="mt-1 font-mono text-xs text-slate-400">
                Type your message below to prepare a direct email draft.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-mono text-xs font-semibold text-slate-300 mb-2">
                      Your Name <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-sky-400/20 bg-space-900/90 px-4 py-3 font-mono text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs font-semibold text-slate-300 mb-2">
                      Your Email <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-sky-400/20 bg-space-900/90 px-4 py-3 font-mono text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs font-semibold text-slate-300 mb-2">
                    Subject / Topic
                  </label>
                  <input
                    type="text"
                    placeholder="Project Inquiry / Tech Discussion"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full rounded-xl border border-sky-400/20 bg-space-900/90 px-4 py-3 font-mono text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs font-semibold text-slate-300 mb-2">
                    Message Body <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Type your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-sky-400/20 bg-space-900/90 px-4 py-3 font-mono text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <div className="font-mono text-xs">
                    {formStatus === "success" && (
                      <span className="text-emerald-400 flex items-center gap-1.5">
                        <Check className="h-4 w-4" />
                        <span>Email draft prepared! Thank you.</span>
                      </span>
                    )}
                    {formStatus === "error" && (
                      <span className="text-rose-400">
                        Please fill in all required fields.
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-7 py-3 font-mono text-xs font-bold text-space-950 shadow-neon-cyan transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>Send Email Draft</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
};
