"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Typing from "@/components/ui/Typing";
import Photo3D from "@/components/ui/Photo3D";
import { IconGitHub, IconLinkedIn, IconMail, IconArrowRight, IconShield, IconReplay } from "@/components/ui/Icons";

interface HeroProps {
  onReplayIntro?: () => void;
}

export default function Hero({ onReplayIntro }: HeroProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const roles = [
    "Algorithms & Data Structures",
    "Java Backend Development",
    "Artificial Intelligence & Computer Science"
  ];

  return (
    <section id="home" className="relative flex min-h-[92vh] items-center justify-center pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 w-full">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-[1.2fr_420px] items-center gap-12 lg:gap-16">
          {/* Main Text Column */}
          <div className="flex flex-col items-start z-10 w-full text-left">
            {/* Engineering Brand Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-terracotta-500/30 bg-terracotta-950/40 px-4 py-2 text-xs font-mono font-semibold tracking-wider text-terracotta-300 shadow-glow"
            >
              <IconShield className="w-3.5 h-3.5 text-terracotta-400" />
              <span>SAÏDA, ALGERIA · COMPUTER SCIENCE</span>
            </motion.div>

            {/* Main Name & Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.08]"
            >
              Mahmoud Beneddine
            </motion.h1>

            {/* Dynamic Role Subtitle */}
            <div className="mt-3 max-w-2xl text-lg sm:text-xl lg:text-2xl font-semibold text-terracotta-400">
              Computer Science Student <span className="text-slate-400">|</span> Algorithms &amp; Backend Foundations
            </div>
            <div className="mt-2 h-8 text-sm sm:text-base font-mono text-slate-400 flex items-center">
              <Typing words={roles} typingMs={50} deletingMs={30} pauseMs={1400} />
            </div>

            {/* Concise Mission / Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="mt-6 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed"
            >
              I study Computer Science Engineering at <strong className="text-white font-semibold">Université Moulay Tahar de Saïda</strong>, Algeria.
              I’m building foundations in algorithms, databases, and software engineering, with a current learning direction in Java backend development.
            </motion.p>

            {/* Key Fact Pills */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="mt-6 flex flex-wrap gap-2.5 text-xs font-mono text-slate-400"
            >
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-sage-400" />
                Saïda, Algeria
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5">
                Artificial Intelligence & Computer Science
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5">
                Java Backend Learning
              </span>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={() => scrollTo("projects")}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-foreground px-7 py-3.5 text-sm font-bold text-background transition-all hover:opacity-90 active:scale-95 shadow-glow"
              >
                <span>Explore Projects</span>
                <IconArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all hover:border-terracotta-500/40 hover:bg-terracotta-500/10 hover:text-white active:scale-95"
              >
                Contact Me
              </button>

              {onReplayIntro && (
                <button
                  onClick={onReplayIntro}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/5 bg-transparent px-4 py-3 text-xs font-mono text-slate-400 transition-colors hover:border-white/20 hover:text-terracotta-300"
                  title="Replay 3D Signature Entrance"
                >
                  <IconReplay className="w-3.5 h-3.5" />
                  <span>Replay Intro</span>
                </button>
              )}
            </motion.div>

            {/* Verified Social Channels */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="mt-8 flex items-center gap-3"
            >
              <a
                href="https://github.com/MAHMOUD-BENEDDINE"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mahmoud Beneddine GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-terracotta-500/50 hover:bg-terracotta-500/10 hover:text-terracotta-300 hover:scale-105"
              >
                <IconGitHub className="w-5 h-5" />
              </a>

              <a
                href="https://www.linkedin.com/in/mahmoud-beneddine-64b078323/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mahmoud Beneddine LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-forest-500/50 hover:bg-forest-500/10 hover:text-forest-300 hover:scale-105"
              >
                <IconLinkedIn className="w-5 h-5" />
              </a>

              <a
                href="mailto:mahmoudbeneddine5@gmail.com"
                aria-label="Send Email to Mahmoud Beneddine"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-terracotta-500/50 hover:bg-terracotta-500/10 hover:text-terracotta-300 hover:scale-105"
              >
                <IconMail className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* 3D Photo Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.9 }}
            className="group relative flex w-full justify-center z-10"
          >
            <Image
              src="/stained-glass-mark.svg"
              alt=""
              aria-hidden="true"
              width={480}
              height={480}
              sizes="(max-width: 640px) 90vw, 480px"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square h-auto w-[min(112vw,480px)] max-w-full -translate-x-1/2 -translate-y-1/2 opacity-25 blur-[0.5px] transition-transform duration-1000 group-hover:rotate-12"
            />
            <Photo3D />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
