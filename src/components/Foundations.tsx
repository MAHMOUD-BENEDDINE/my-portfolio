"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  IconCpu,
  IconDatabase,
  IconNetwork,
  IconLayers,
  IconCode,
  IconTerminal,
  IconCheck
} from "@/components/ui/Icons";

interface FoundationArea {
  id: string;
  title: string;
  icon: React.ReactNode;
  tagline: string;
  summary: string;
  keyConcepts: string[];
}

const FOUNDATIONS: FoundationArea[] = [
  {
    id: "algo-ds",
    title: "Algorithms & Data Structures",
    icon: <IconCpu className="w-6 h-6 text-terracotta-400" />,
    tagline: "Academic foundations",
    summary: "Developing core computer science concepts through university study and related exercises.",
    keyConcepts: [
      "Data structures and algorithms",
      "Algorithm analysis",
      "Time and space complexity",
      "Dynamic programming"
    ]
  },
  {
    id: "programming",
    title: "Programming & Software Engineering",
    icon: <IconCode className="w-6 h-6 text-forest-400" />,
    tagline: "Coursework and project topics",
    summary: "Programming paradigms and software design topics identified in the academic profile.",
    keyConcepts: [
      "Advanced procedural programming",
      "Object-oriented programming",
      "Software engineering",
      "UML and system design"
    ]
  },
  {
    id: "os-systems",
    title: "Operating Systems & Systems",
    icon: <IconTerminal className="w-6 h-6 text-sage-400" />,
    tagline: "Computer science studies",
    summary: "Exploring the role of operating systems and memory management in computer systems.",
    keyConcepts: [
      "Operating systems",
      "Memory management",
      "Systems programming concepts",
      "Linux and Bash as learning directions"
    ]
  },
  {
    id: "networking",
    title: "Computer Networks",
    icon: <IconNetwork className="w-6 h-6 text-sage-400" />,
    tagline: "Coursework and project topics",
    summary: "Building an academic foundation in networking and client-server communication.",
    keyConcepts: [
      "Computer networks",
      "TCP/IP",
      "UDP",
      "Client-server architecture",
      "Multithreading"
    ]
  },
  {
    id: "databases",
    title: "Databases & Data Modeling",
    icon: <IconDatabase className="w-6 h-6 text-sage-400" />,
    tagline: "Academic database topics",
    summary: "Studying database management and relational modeling, including SQL exercises.",
    keyConcepts: [
      "Database management systems",
      "SQL",
      "Relational database modeling",
      "MySQL and Oracle Database",
      "CRUD operations"
    ]
  },
  {
    id: "compilers",
    title: "Compiler Design & Formal Languages",
    icon: <IconLayers className="w-6 h-6 text-terracotta-400" />,
    tagline: "Coursework and public exercises",
    summary: "Compiler-related coursework includes lexical analysis and formal language topics.",
    keyConcepts: [
      "Compiler design",
      "Formal languages and automata",
      "NFA lexical analysis",
      "LL(1) grammar analysis"
    ]
  },
  {
    id: "optimization",
    title: "Linear Programming & Optimization",
    icon: <IconCpu className="w-6 h-6 text-terracotta-400" />,
    tagline: "Mathematical foundations",
    summary: "Studying mathematical optimization as part of computer science and engineering.",
    keyConcepts: [
      "Linear programming",
      "Simplex method",
      "Mathematical optimization"
    ]
  }
];

export default function Foundations() {
  const [activeTab, setActiveTab] = useState<string>(FOUNDATIONS[0].id);
  const activeFoundation = FOUNDATIONS.find((foundation) => foundation.id === activeTab) || FOUNDATIONS[0];

  return (
    <section id="foundations" className="scroll-mt-32 py-24 relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Academic Foundations"
          title="Computer Science Studies."
          subtitle="Topics from my academic direction, coursework, and related exercises—not claims of professional specialization."
        />

        <div className="mt-12 flex flex-wrap gap-2 rounded-2xl border border-white/5 bg-surface/80 p-2 backdrop-blur-xl">
          {FOUNDATIONS.map((foundation) => {
            const isActive = activeTab === foundation.id;
            return (
              <button
                key={foundation.id}
                onClick={() => setActiveTab(foundation.id)}
                aria-pressed={isActive}
                className={`relative flex items-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="foundations-active-tab"
                    className="absolute inset-0 rounded-xl border border-terracotta-500/40 bg-terracotta-950/40 shadow-glow"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span className="hidden sm:inline-block scale-90">{foundation.icon}</span>
                  <span>{foundation.title}</span>
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeFoundation.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-6 rounded-3xl border border-white/10 bg-surface p-6 sm:p-10 shadow-glass relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-terracotta-500/5 blur-[120px] pointer-events-none" />

          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] relative z-10 items-start">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-terracotta-500/30 bg-terracotta-950/30">
                  {activeFoundation.icon}
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {activeFoundation.title}
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-terracotta-400 mt-0.5">
                    {activeFoundation.tagline}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed">
                {activeFoundation.summary}
              </p>
            </div>

            <div className="rounded-2xl border border-white/5 bg-surface-raised p-6 sm:p-8">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-4">
                Topics
              </h4>
              <ul className="space-y-3">
                {activeFoundation.keyConcepts.map((concept) => (
                  <li key={concept} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-normal">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-terracotta-500/20 text-terracotta-400">
                      <IconCheck className="h-3 w-3" />
                    </span>
                    <span>{concept}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
