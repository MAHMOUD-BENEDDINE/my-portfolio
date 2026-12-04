"use client";

import { motion } from "framer-motion";
import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";

type DevelopmentArea = {
  title: string;
  context: string;
  marker: string;
};

const developmentAreas: DevelopmentArea[] = [
  { title: "Java Backend Development", context: "Learning direction", marker: "J" },
  { title: "Spring Boot & REST APIs", context: "Learning direction", marker: "API" },
  { title: "Data Structures & Algorithms", context: "Ongoing study", marker: "DS" },
  { title: "Linux, Bash & Networking", context: "Learning direction", marker: "OS" },
  { title: "Artificial Intelligence", context: "Area of interest", marker: "AI" },
  { title: "Cybersecurity Fundamentals", context: "Learning direction", marker: "SEC" },
];

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-32 py-24 relative z-10">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Professional Development"
          title="Learning Directions."
          subtitle="These are areas for ongoing learning and development, not completed certifications."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {developmentAreas.map((area, index) => (
            <motion.article
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col justify-between rounded-[2rem] border border-border bg-surface p-8 shadow-glass hover:shadow-glow transition-all duration-500"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-lg font-bold text-terracotta-400">{area.marker}</span>
                  <span className="rounded-full border border-border bg-white/5 px-3 py-1 text-[10px] font-bold text-slate-500 tracking-widest uppercase">
                    {area.context}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight transition-colors duration-500 group-hover:text-terracotta-300">
                  {area.title}
                </h3>
              </div>
              <div className="mt-6 h-[2px] w-full rounded-full bg-gradient-to-r from-transparent via-accent-sage/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
