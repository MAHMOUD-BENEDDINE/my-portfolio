"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  IconTerminal,
  IconDatabase,
  IconShield,
  IconCpu,
  IconSparkles,
  IconServer
} from "@/components/ui/Icons";

const focusAreas = [
  {
    title: "Java Backend Development",
    category: "Software Engineering",
    icon: <IconServer className="w-5 h-5 text-terracotta-400" />,
    topics: ["Java backend development", "Spring Boot", "REST API design"]
  },
  {
    title: "Databases",
    category: "Data Systems",
    icon: <IconDatabase className="w-5 h-5 text-forest-400" />,
    topics: ["PostgreSQL", "Database design", "Relational modeling"]
  },
  {
    title: "Computer Science Foundations",
    category: "Academic Development",
    icon: <IconCpu className="w-5 h-5 text-terracotta-400" />,
    topics: ["Data structures and algorithms", "Algorithm analysis", "Computer science fundamentals"]
  },
  {
    title: "Systems & Networking",
    category: "Technical Foundations",
    icon: <IconTerminal className="w-5 h-5 text-sage-400" />,
    topics: ["Linux and Bash", "Computer networking", "Networking fundamentals"]
  },
  {
    title: "Artificial Intelligence",
    category: "Area of Interest",
    icon: <IconSparkles className="w-5 h-5 text-sage-400" />,
    topics: ["Artificial intelligence", "Machine learning", "AI applications in software engineering"]
  },
  {
    title: "Cybersecurity",
    category: "Area of Interest",
    icon: <IconShield className="w-5 h-5 text-terracotta-400" />,
    topics: ["Cybersecurity fundamentals", "Network and application security", "OWASP"]
  },
  {
    title: "Professional Development",
    category: "Long-term Goals",
    icon: <IconTerminal className="w-5 h-5 text-forest-400" />,
    topics: ["English and German language development", "Open-source contribution", "International career opportunities"]
  }
];

export default function CurrentFocus() {
  return (
    <section id="focus" className="scroll-mt-32 py-24 relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Continuous Learning"
          title="Current Focus & Goals."
          subtitle="Areas I am studying and ambitions I am working toward—not claims of completed certifications or professional specialization."
        />

        <div className="mt-8 rounded-2xl border border-terracotta-500/20 bg-terracotta-950/20 p-4 sm:p-5 flex items-start gap-3">
          <IconShield className="w-5 h-5 text-terracotta-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-terracotta-200/90 leading-relaxed">
            These are learning directions and long-term objectives. Technologies listed here should not be read as claims of production experience.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area, index) => (
            <motion.article
              key={area.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-8 shadow-glass hover:border-terracotta-500/30 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  {area.icon}
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-slate-500">
                    {area.category}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight text-white">
                    {area.title}
                  </h3>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {area.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                    <span className="text-terracotta-400 font-mono text-xs mt-0.5">›</span>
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
