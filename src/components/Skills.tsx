"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { IconCode, IconDatabase, IconLayers, IconCpu, IconTerminal } from "@/components/ui/Icons";

type SkillContext = "Public repository" | "Coursework / project brief" | "Learning direction" | "Portfolio source";

interface SkillCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  subtitle: string;
  skills: { name: string; context: SkillContext }[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    name: "Programming Languages",
    icon: <IconCode className="h-5 w-5 text-terracotta-400" />,
    subtitle: "Languages grouped by repository evidence, coursework/project descriptions, and learning plans.",
    skills: [
      { name: "Python", context: "Public repository" },
      { name: "Java", context: "Coursework / project brief" },
      { name: "C", context: "Coursework / project brief" },
      { name: "C++", context: "Coursework / project brief" },
      { name: "JavaScript", context: "Portfolio source" },
      { name: "TypeScript", context: "Portfolio source" },
      { name: "Rust", context: "Learning direction" },
      { name: "Dart", context: "Coursework / project brief" }
    ]
  },
  {
    id: "backend",
    name: "Backend & Application Development",
    icon: <IconLayers className="h-5 w-5 text-forest-400" />,
    subtitle: "Application patterns and technologies identified in coursework, projects, and future learning goals.",
    skills: [
      { name: "Java", context: "Coursework / project brief" },
      { name: "Spring Boot", context: "Learning direction" },
      { name: "REST API Design", context: "Learning direction" },
      { name: "Object-Oriented Programming", context: "Coursework / project brief" },
      { name: "Client-Server Architecture", context: "Coursework / project brief" },
      { name: "TCP/IP", context: "Coursework / project brief" },
      { name: "UDP", context: "Coursework / project brief" },
      { name: "Multithreading", context: "Coursework / project brief" }
    ]
  },
  {
    id: "web-mobile",
    name: "Web & Mobile",
    icon: <IconCode className="h-5 w-5 text-terracotta-400" />,
    subtitle: "Frameworks and foundations connected to the portfolio and the supplied project descriptions.",
    skills: [
      { name: "HTML5", context: "Coursework / project brief" },
      { name: "CSS3", context: "Coursework / project brief" },
      { name: "React", context: "Portfolio source" },
      { name: "Next.js", context: "Portfolio source" },
      { name: "Tailwind CSS", context: "Portfolio source" },
      { name: "Flutter", context: "Coursework / project brief" },
      { name: "Android Studio", context: "Coursework / project brief" },
      { name: "JSON parsing", context: "Coursework / project brief" }
    ]
  },
  {
    id: "databases",
    name: "Databases & Data",
    icon: <IconDatabase className="h-5 w-5 text-forest-400" />,
    subtitle: "Database systems and data concepts named in academic work and learning plans.",
    skills: [
      { name: "SQL", context: "Coursework / project brief" },
      { name: "MySQL", context: "Coursework / project brief" },
      { name: "Oracle Database", context: "Coursework / project brief" },
      { name: "Relational Database Modeling", context: "Coursework / project brief" },
      { name: "PostgreSQL", context: "Learning direction" },
      { name: "SharedPreferences", context: "Coursework / project brief" }
    ]
  },
  {
    id: "foundations",
    name: "Computer Science Foundations",
    icon: <IconCpu className="h-5 w-5 text-sage-400" />,
    subtitle: "University subjects and technical topics from the supplied academic profile.",
    skills: [
      { name: "Data Structures & Algorithms", context: "Coursework / project brief" },
      { name: "Algorithm Analysis", context: "Coursework / project brief" },
      { name: "Dynamic Programming", context: "Coursework / project brief" },
      { name: "Linear Programming & Simplex", context: "Coursework / project brief" },
      { name: "Operating Systems", context: "Coursework / project brief" },
      { name: "Memory Management", context: "Coursework / project brief" },
      { name: "Computer Networks", context: "Coursework / project brief" },
      { name: "Software Engineering & UML", context: "Coursework / project brief" },
      { name: "Compiler Design & Formal Languages", context: "Coursework / project brief" }
    ]
  },
  {
    id: "tools",
    name: "Development Tools",
    icon: <IconTerminal className="h-5 w-5 text-sage-400" />,
    subtitle: "Tools and platforms listed in the supplied technical profile.",
    skills: [
      { name: "Git & GitHub", context: "Coursework / project brief" },
      { name: "Apache NetBeans & Ant", context: "Coursework / project brief" },
      { name: "Visual Studio Code", context: "Coursework / project brief" },
      { name: "Linux & Bash", context: "Learning direction" },
      { name: "Kali Linux", context: "Learning direction" },
      { name: "Windows", context: "Coursework / project brief" },
      { name: "Docker", context: "Learning direction" },
      { name: "GitHub Actions", context: "Learning direction" }
    ]
  }
];

const skillFilters = [
  { id: "all", label: "All Areas" },
  ...SKILL_CATEGORIES.map(({ id, name }) => ({ id, label: name }))
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const displayedCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((category) => category.id === selectedCategory);

  return (
    <section id="skills" className="scroll-mt-32 py-24 relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Coursework, Projects & Learning"
          title="Technical Skills."
          subtitle="No proficiency scores are used. Each label shows whether an item is visible in a public repository, comes from coursework/project descriptions, appears in this portfolio, or is a learning direction."
        />

        <div className="mt-12 flex flex-wrap gap-2">
          {skillFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedCategory(filter.id)}
              aria-pressed={selectedCategory === filter.id}
              className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === filter.id
                  ? "bg-white text-slate-950 font-semibold shadow-glow"
                  : "border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="mt-12 space-y-8">
          {displayedCategories.map((category) => (
            <section key={category.id} className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-8 shadow-glass">
              <div className="flex items-start gap-3 border-b border-white/10 pb-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-terracotta-500/20 bg-terracotta-500/10">
                  {category.icon}
                </span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">{category.name}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-400">{category.subtitle}</p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -2 }}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <span className="font-semibold text-white">{skill.name}</span>
                    <span className="self-start rounded-full border border-forest-400/30 bg-forest-400/10 px-2.5 py-1 text-[10px] font-mono text-slate-300">
                      {skill.context}
                    </span>
                  </motion.div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
