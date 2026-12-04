"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectModal from "@/components/ProjectModal";
import { PORTFOLIO_PROJECTS, ProjectItem, ProjectCategory } from "@/lib/projectsData";
import { 
  IconGitHub, 
  IconLayers, 
  IconCheck 
} from "@/components/ui/Icons";

const projectFilters: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "public", label: "Public repositories" },
  { id: "academic", label: "Academic projects" },
  { id: "concept", label: "Concepts" }
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("all");
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const filteredProjects = PORTFOLIO_PROJECTS.filter(
    (project) => selectedCategory === "all" || project.category === selectedCategory
  );

  return (
    <section id="projects" className="scroll-mt-32 py-24 relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Projects & Concepts"
          title="Selected Work."
          subtitle="Public repositories, academic projects, and concepts are clearly distinguished. Projects without public source are described from the information supplied for this portfolio."
        />

        {/* Filter Controls */}
        <div className="mt-12 flex flex-wrap items-center gap-2">
          {projectFilters.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? "bg-white text-slate-950 font-semibold shadow-glow"
                    : "border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.06]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-surface p-6 sm:p-8 md:p-10 shadow-glass transition-all hover:border-terracotta-500/40 hover:shadow-glow"
            >
              {/* Card Header & Badges */}
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="rounded-full border border-terracotta-500/30 bg-terracotta-950/40 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-terracotta-300">
                    {p.category === "public"
                      ? "Public repository"
                      : p.category === "academic"
                        ? "Academic work"
                        : "Concept"}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {p.status}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:text-terracotta-200 transition-colors">
                  {p.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
                  {p.description}
                </p>

                {/* Key Features Preview */}
                <div className="mt-6 space-y-2">
                  {p.highlights.slice(0, 3).map((f, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-terracotta-500/20 text-terracotta-400">
                        <IconCheck className="h-2.5 w-2.5" />
                      </span>
                      <span className="line-clamp-2">{f}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/5 bg-white/[0.03] px-2.5 py-1 text-xs font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {p.technologies.length > 5 && (
                    <span className="rounded-lg border border-white/5 bg-white/[0.03] px-2 py-1 text-xs font-mono text-slate-400">
                      +{p.technologies.length - 5}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => setActiveModalProject(p)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 transition-all hover:border-terracotta-500/40 hover:bg-terracotta-500/10 hover:text-terracotta-300"
                >
                  <IconLayers className="w-4 h-4" />
                  <span>Project details</span>
                </button>

                <div className="flex items-center gap-3">
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.02] p-2.5 text-slate-300 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
                      aria-label={`${p.title} GitHub repository`}
                    >
                      <IconGitHub className="w-4 h-4" />
                    </a>
                  )}

                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Inspector */}
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      </div>
    </section>
  );
}
