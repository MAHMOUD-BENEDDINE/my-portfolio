"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { IconCpu, IconShield, IconLayers, IconTerminal, IconAcademic, IconCheck } from "@/components/ui/Icons";

export default function About() {
  const engineeringValues = [
    {
      title: "Fundamentals Over Frameworks",
      desc: "Frameworks emerge and vanish. Understanding data structures, algorithms, memory models, and networking provides permanent leverage across any language or runtime.",
      icon: <IconCpu className="w-5 h-5 text-terracotta-400" />
    },
    {
      title: "Algorithmic Problem Solving",
      desc: "Approaching problems with mathematical clarity—formulating constraints, analyzing time/space trade-offs, and verifying edge cases before writing code.",
      icon: <IconLayers className="w-5 h-5 text-forest-400" />
    },
    {
      title: "Building Practical Software",
      desc: "I use coursework and personal projects to connect computer science concepts with desktop, networking, command-line, and mobile application ideas.",
      icon: <IconTerminal className="w-5 h-5 text-sage-400" />
    },
    {
      title: "Careful Problem Solving",
      desc: "I want to understand requirements, check assumptions, and consider input handling, errors, and privacy as I develop.",
      icon: <IconShield className="w-5 h-5 text-sage-400" />
    }
  ];

  return (
    <section id="about" className="scroll-mt-32 py-24 relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Engineering Mindset"
          title="About Me."
          subtitle="Computer Science student focused on building strong foundations and connecting coursework with practical software projects."
        />

        {/* Narrative Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr] items-start">
          {/* Main Biography Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-10 shadow-glass relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-terracotta-500/5 blur-[100px] pointer-events-none" />

            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-6">
              Engineering with purpose, precision, and rigor.
            </h3>

            <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              <p>
                My name is <strong className="text-white font-semibold">Mahmoud Beneddine</strong>, a Computer Science Engineering student at <strong className="text-white font-semibold">Université Moulay Tahar de Saïda</strong> in Algeria.
              </p>
              <p>
                My academic direction brings together Artificial Intelligence and Computer Science. I am interested in how algorithms, databases, operating systems, and networks support useful software.
              </p>
              <p>
                I am developing my software engineering foundations through coursework and projects, with a particular interest in Java backend development, Spring Boot, and practical applications of AI.
              </p>
              <p>
                My longer-term goals include contributing to open source, learning continuously, and exploring opportunities to work with international teams in Germany or Canada.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-4 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <IconAcademic className="w-4 h-4 text-terracotta-400" />
                <span>Université Moulay Tahar de Saïda</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-400" />
                <span>Algeria</span>
              </div>
            </div>
          </motion.div>

          {/* Core Values Stack */}
          <div className="space-y-4">
            {engineeringValues.map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-2xl border border-white/5 bg-surface p-6 shadow-glass hover:border-terracotta-500/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    {val.icon}
                  </div>
                  <h4 className="text-base font-bold text-white">
                    {val.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pl-12">
                  {val.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
