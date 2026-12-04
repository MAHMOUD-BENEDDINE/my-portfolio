"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { IconCpu, IconLayers, IconNetwork, IconShield, IconSparkles } from "@/components/ui/Icons";

const interests = [
  {
    title: "Software Engineering",
    icon: <IconLayers className="h-5 w-5" />,
    topics: ["Backend engineering", "Java & Spring Boot", "Software architecture", "API and database design", "Distributed systems"]
  },
  {
    title: "Computer Science",
    icon: <IconCpu className="h-5 w-5" />,
    topics: ["Algorithms and data structures", "Operating systems", "Memory management", "Compiler design", "Mathematical optimization"]
  },
  {
    title: "Artificial Intelligence",
    icon: <IconSparkles className="h-5 w-5" />,
    topics: ["Machine learning", "Data science", "Intelligent systems", "AI applications in software engineering"]
  },
  {
    title: "Cybersecurity",
    icon: <IconShield className="h-5 w-5" />,
    topics: ["Network security", "Linux security tools", "Ethical hacking", "Application security", "OWASP"]
  },
  {
    title: "Networks & Open Technology",
    icon: <IconNetwork className="h-5 w-5" />,
    topics: ["Computer networking", "Open source", "Cloud computing", "Automation", "Developer productivity"]
  }
];

export default function TechnicalInterests() {
  return (
    <section id="interests" className="scroll-mt-32 py-24 relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Areas to Explore"
          title="Technical Interests."
          subtitle="These are interests and learning directions, not claims of professional specialization."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {interests.map((interest, index) => (
            <motion.article
              key={interest.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-7 shadow-glass"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-terracotta-500/30 bg-terracotta-500/10 text-terracotta-300">
                  {interest.icon}
                </span>
                <h3 className="text-lg font-bold text-white">{interest.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {interest.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300"
                  >
                    {topic}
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
