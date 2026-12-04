import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

const coursework = [
  {
    title: "Application Exercises",
    topics: ["Library management application", "Task management application"]
  },
  {
    title: "Languages & Compilers",
    topics: ["NFA lexical analysis", "LL(1) grammar analysis", "Compiler design exercises"]
  },
  {
    title: "Core Computer Science",
    topics: ["Oracle SQL exercises", "Linear programming", "Simplex method", "Data structures and algorithms"]
  }
];

export default function AcademicWork() {
  return (
    <section id="academic-work" className="scroll-mt-32 py-24 relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Coursework & Exploration"
          title="Academic Work."
          subtitle="Exercises and technical explorations are presented separately from public repositories and professional production work."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {coursework.map((group, index) => (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-8 shadow-glass"
            >
              <span className="font-mono text-xs tracking-widest text-terracotta-400">
                0{index + 1}
              </span>
              <h3 className="mt-3 text-xl font-bold text-white">{group.title}</h3>
              <ul className="mt-5 space-y-3">
                {group.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-400" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
