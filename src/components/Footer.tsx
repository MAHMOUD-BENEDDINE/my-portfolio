"use client";

import React from "react";
import Image from "next/image";
import { SECTIONS, SectionId } from "@/lib/sections";
import { IconGitHub, IconLinkedIn, IconMail, IconShield } from "@/components/ui/Icons";

export default function Footer() {
  const scrollTo = (id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-background py-16 text-slate-400 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4 pb-12 border-b border-white/5">
          {/* Identity Column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <Image src="/stained-glass-mark.svg" alt="" width={38} height={38} sizes="36px" className="h-9 w-9 rounded-full" />
              <span className="text-lg font-bold tracking-tight text-white">
                Mahmoud Beneddine
              </span>
            </div>

            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Computer Science Engineering student at <strong className="text-white font-medium">Université Moulay Tahar de Saïda</strong>, Algeria. Focused on foundational computing, robust backend engineering, and reliable software architecture.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-terracotta-500/30 bg-terracotta-950/30 px-3.5 py-1 text-xs font-mono font-semibold tracking-wider text-terracotta-300">
              <IconShield className="w-3.5 h-3.5 text-terracotta-400" />
              <span>Computer Science Student</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-300 mb-4">
              Sections
            </h4>
            <ul className="space-y-2 text-sm">
              {SECTIONS.slice(0, 5).map((sec) => (
                <li key={sec.id}>
                  <button
                    onClick={() => scrollTo(sec.id)}
                    className="hover:text-terracotta-300 transition-colors"
                  >
                    {sec.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Secondary Links & Socials */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-300 mb-4">
              Connect & Verify
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://github.com/MAHMOUD-BENEDDINE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <IconGitHub className="w-4 h-4 text-slate-400" />
                  <span>GitHub Repository</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/mahmoud-beneddine-64b078323/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <IconLinkedIn className="w-4 h-4 text-forest-400" />
                  <span>LinkedIn Profile</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:mahmoudbeneddine5@gmail.com"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <IconMail className="w-4 h-4 text-terracotta-400" />
                  <span>Email Directly</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div className="max-w-3xl text-center leading-relaxed sm:text-right">
            © 2026 Mahmoud Beneddine. Engineered with Next.js 14, TypeScript & Tailwind CSS.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="text-slate-400 hover:text-terracotta-300 transition-colors flex items-center gap-1"
            >
              <span>Back to Top</span>
              <span>↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
