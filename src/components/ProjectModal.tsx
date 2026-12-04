"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectItem } from "@/lib/projectsData";
import { IconClose, IconGitHub, IconExternalLink, IconLayers, IconCpu } from "@/components/ui/Icons";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-forest-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-surface-raised p-6 sm:p-8 md:p-10 shadow-elevated text-slate-200 z-10 custom-scrollbar"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 rounded-full border border-white/10 bg-white/5 p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-terracotta-400"
            aria-label="Close modal"
          >
            <IconClose className="h-5 w-5" />
          </button>

          {/* Header */}
          <div className="pr-10">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="rounded-full border border-terracotta-500/30 bg-terracotta-950/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-terracotta-300">
                {project.category === "public"
                  ? "Public repository"
                  : project.category === "academic"
                    ? "Academic work"
                    : "Concept"}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-mono text-slate-400">
                {project.status}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {project.title}
            </h2>
            <p className="mt-2 text-base sm:text-lg text-slate-400 leading-relaxed">
              {project.description}
            </p>
          </div>

          {project.highlights.length > 0 && (
            <div className="mt-8 space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-widest text-terracotta-400 flex items-center gap-2">
                <IconLayers className="w-4 h-4" />
                <span>Notes</span>
              </h3>
              <ul className="space-y-2.5">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-400" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs sm:text-sm text-slate-400">
            {project.sourceNote}
          </div>

          {/* Technologies Used */}
          <div className="mt-8 space-y-3">
            <h3 className="text-sm font-mono uppercase tracking-widest text-slate-400">
              Technologies & Standards
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono font-medium text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Links CTA Bar */}
          <div className="mt-10 flex flex-wrap items-center gap-4 pt-6 border-t border-white/10">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition-all hover:bg-slate-200 active:scale-95"
              >
                <IconGitHub className="w-4 h-4" />
                <span>Open Repository</span>
                <IconExternalLink className="w-3.5 h-3.5 ml-1 text-slate-600" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-mono text-slate-400">
                No public repository linked
              </span>
            )}

            <button
              onClick={onClose}
              className="ml-auto rounded-xl border border-white/10 px-4 py-3 text-xs font-mono text-slate-400 hover:bg-white/5 hover:text-white"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
