import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { IconExternalLink, IconGitHub } from "@/components/ui/Icons";

const repositories = [
  {
    name: "github-project-hunter",
    language: "Python",
    description: "Python/Streamlit prototype. The public tree includes UI, API client, scoring, cache, and export code; app imports for models, search_engine, and storage are missing, so a complete runnable flow is not verified.",
    url: "https://github.com/MAHMOUD-BENEDDINE/github-project-hunter",
    status: "Source reviewed"
  },
  {
    name: "nfa-based-lexical-analyzer",
    language: "Python",
    description: "Compiler coursework implementing a lexical analyzer using a non-deterministic finite automaton.",
    url: "https://github.com/MAHMOUD-BENEDDINE/nfa-based-lexical-analyzer",
    status: "README and source reviewed"
  },
  {
    name: "python-lexical-analyzer",
    language: "Python",
    description: "Regular-expression-based lexer exercise with token recognition and lexical error reporting.",
    url: "https://github.com/MAHMOUD-BENEDDINE/python-lexical-analyzer",
    status: "README and source reviewed"
  },
  {
    name: "rustor-cli",
    language: "Not detected",
    description: "The public repository currently contains no source files or README; it is not presented as an implemented project.",
    url: "https://github.com/MAHMOUD-BENEDDINE/rustor-cli",
    status: "Empty repository"
  }
];

export default function GitHubRepositories() {
  return (
    <section id="github" className="scroll-mt-32 py-24 relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Public Work"
          title="GitHub Repositories."
          subtitle="Repository names and languages below were checked against your public profile. No star, contribution, or commit statistics are inferred."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {repositories.map((repository) => (
            <article
              key={repository.name}
              className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-7 shadow-glass"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full border border-terracotta-500/30 bg-terracotta-500/10 px-3 py-1 text-[11px] font-mono text-terracotta-300">
                  {repository.language}
                </span>
                <span className="text-[11px] font-mono text-slate-400">{repository.status}</span>
              </div>
              <h3 className="mt-4 break-all text-lg font-bold text-white">{repository.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{repository.description}</p>
              <a
                href={repository.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-terracotta-300 transition-colors hover:text-white"
              >
                <IconGitHub className="h-4 w-4" />
                <span>Open repository</span>
                <IconExternalLink className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
