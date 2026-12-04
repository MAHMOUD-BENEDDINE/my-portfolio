"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { IconAcademic, IconShield } from "@/components/ui/Icons";

export default function AcademicJourney() {
  const academicPillars = [
    {
      title: "Programming & Paradigms",
      focus: "Programming fundamentals, advanced programming, and object-oriented programming."
    },
    {
      title: "Algorithms & Data Structures",
      focus: "Data structures and algorithms, algorithm analysis, and dynamic programming."
    },
    {
      title: "Systems & Networking",
      focus: "Operating systems, memory management, and computer networks."
    },
    {
      title: "Database Management",
      focus: "Database management systems, SQL, and relational database modeling."
    },
    {
      title: "Software Engineering & UML",
      focus: "Software engineering, UML, and system design."
    },
    {
      title: "Linear Programming & Artificial Intelligence",
      focus: "Linear programming, the Simplex method, and artificial intelligence."
    }
  ];

  return (
    <section id="academic" className="scroll-mt-32 py-24 relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Academic Background"
          title="Academic Journey."
          subtitle="Computer Science Engineering studies at Université de Saida, Algeria. These subjects represent academic development, not professional specialization."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.4fr] items-start">
          {/* Institution Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-8 md:p-10 shadow-glass"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-terracotta-500/30 bg-terracotta-950/40 text-terracotta-400 mb-6">
              <IconAcademic className="w-8 h-8" />
            </div>

            <span className="inline-block rounded-full border border-terracotta-500/30 bg-terracotta-950/30 px-3 py-1 text-xs font-mono font-medium text-terracotta-300 mb-3">
              Current Studies
            </span>

            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Computer Science Engineering
            </h3>
            
            <p className="mt-2 text-base font-semibold text-terracotta-400">
              Université de Saida
            </p>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Saïda, Algeria
            </p>

            <div className="mt-6 pt-6 border-t border-white/5 space-y-4 text-sm text-slate-300 leading-relaxed">
              <p>
                I study Computer Science Engineering (Informatique), with academic work across programming, computer science foundations, databases, networks, operating systems, and software engineering.
              </p>
              <p>
                My goal is to connect theoretical computer science with practical software projects while continuing to build strong foundations.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <IconShield className="w-4 h-4 text-terracotta-400" />
                <span className="uppercase tracking-wider font-semibold">Learning Direction</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-slate-300">
                An engineering degree is a starting point; curiosity, study, and practical experimentation remain part of the journey.
              </p>
            </div>
          </motion.div>

          {/* Academic Pillars Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {academicPillars.map((p, idx) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-2xl border border-white/5 bg-surface p-6 shadow-glass hover:border-terracotta-500/30 transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-terracotta-500/20 text-terracotta-400 text-xs font-mono">
                    {idx + 1}
                  </span>
                  <h4 className="text-base font-bold text-white">
                    {p.title}
                  </h4>
                </div>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                  {p.focus}
                </p>

              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
