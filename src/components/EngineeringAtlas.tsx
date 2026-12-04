"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { IconExternalLink, IconGitHub } from "@/components/ui/Icons";
import { PORTFOLIO_PROJECTS, type ProjectItem } from "@/lib/projectsData";
import AutomataLab from "@/components/AutomataLab";

type TopicId =
  | "algorithms"
  | "programming"
  | "backend"
  | "databases"
  | "systems"
  | "compilers"
  | "mobile"
  | "ai";

interface Topic {
  id: TopicId;
  label: string;
  description: string;
  x: number;
  y: number;
}

interface ProjectNode {
  project: ProjectItem;
  label: string;
  x: number;
  y: number;
}

const CENTER = { x: 500, y: 330 };

const TOPICS: Topic[] = [
  {
    id: "algorithms",
    label: "Algorithms",
    description: "Data structures, algorithm analysis, dynamic programming, and linear programming from the academic profile.",
    x: 350,
    y: 170
  },
  {
    id: "programming",
    label: "Programming",
    description: "Programming languages and paradigms named in coursework, projects, and public repositories.",
    x: 500,
    y: 135
  },
  {
    id: "backend",
    label: "Backend & APIs",
    description: "Java backend development and REST API design are current learning directions; Project Hunter contains a GitHub API client.",
    x: 650,
    y: 170
  },
  {
    id: "databases",
    label: "Databases",
    description: "SQL, relational modeling, Oracle database coursework, and database-oriented academic project descriptions.",
    x: 735,
    y: 330
  },
  {
    id: "systems",
    label: "Systems & Networks",
    description: "Operating systems, memory management, Linux, TCP/IP, UDP, and networking interests.",
    x: 650,
    y: 490
  },
  {
    id: "compilers",
    label: "Compilers",
    description: "Compiler coursework and public lexer exercises involving regular expressions and finite automata.",
    x: 500,
    y: 525
  },
  {
    id: "mobile",
    label: "Mobile",
    description: "Flutter and Dart coursework, alongside a separately labeled Android application concept.",
    x: 350,
    y: 490
  },
  {
    id: "ai",
    label: "AI & Security",
    description: "Artificial intelligence and cybersecurity are stated areas of interest and learning, not professional specializations.",
    x: 265,
    y: 330
  }
];

const PROJECT_CONNECTIONS: Record<string, TopicId[]> = {
  "github-project-hunter": ["programming", "backend"],
  "nfa-based-lexical-analyzer": ["programming", "algorithms", "compilers"],
  "python-lexical-analyzer": ["programming", "compilers"],
  "pharmacy-management-system": ["programming", "databases"],
  "stock-management-system": ["programming", "databases"],
  "simplex-api": ["programming", "algorithms"],
  "oracle-intervention-management": ["databases"],
  lanchat: ["programming", "systems"],
  "flutter-course-management": ["programming", "mobile"],
  "rustor-cli": ["programming", "systems"],
  "ai-resume-analyzer": ["ai"],
  "potato-harvest-sales": ["databases", "mobile"],
  "roadmap-tracker": ["backend", "databases"]
};

const PROJECT_LABELS: Record<string, string> = {
  "github-project-hunter": "Project Hunter",
  "nfa-based-lexical-analyzer": "NFA Lexer",
  "python-lexical-analyzer": "Python Lexer",
  "pharmacy-management-system": "Pharmacy App",
  "stock-management-system": "Stock Manager",
  "simplex-api": "SimplexAPI",
  "oracle-intervention-management": "Oracle DB",
  lanchat: "LanChat",
  "flutter-course-management": "Flutter Course",
  "rustor-cli": "Rustor Concept",
  "ai-resume-analyzer": "AI Resume Concept",
  "potato-harvest-sales": "Potato Sales Concept",
  "roadmap-tracker": "Roadmap Concept"
};

const CATEGORY_CLASSES = {
  public: {
    stroke: "stroke-forest-400",
    text: "text-forest-300",
    dot: "fill-forest-300",
    legendDot: "bg-forest-400"
  },
  academic: {
    stroke: "stroke-terracotta-400",
    text: "text-terracotta-300",
    dot: "fill-terracotta-300",
    legendDot: "bg-terracotta-400"
  },
  concept: {
    stroke: "stroke-sage-400",
    text: "text-sage-300",
    dot: "fill-sage-300",
    legendDot: "bg-sage-400"
  }
};

const PROJECT_NODES: ProjectNode[] = PORTFOLIO_PROJECTS.map((project, index) => {
  const angle = -Math.PI / 2 + (index / PORTFOLIO_PROJECTS.length) * Math.PI * 2;
  return {
    project,
    label: PROJECT_LABELS[project.id] ?? project.title,
    x: Math.round(CENTER.x + Math.cos(angle) * 420),
    y: Math.round(CENTER.y + Math.sin(angle) * 285)
  };
});

const MOBILE_GRAPH_HEIGHT = 1080;
const MOBILE_TOPIC_NODES = TOPICS.map((topic, index) => ({
  ...topic,
  x: 80,
  y: 106 + index * 132
}));
const MOBILE_PROJECT_NODES = PROJECT_NODES.map((node, index) => ({
  ...node,
  x: 285,
  y: 70 + index * 78
}));

function isActivationKey(event: React.KeyboardEvent<SVGGElement>, action: () => void) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    action();
  }
}

export default function EngineeringAtlas() {
  const [selectedId, setSelectedId] = useState("core");
  const selectedProjectNode = PROJECT_NODES.find(({ project }) => selectedId === `project:${project.id}`);
  const selectedTopic = TOPICS.find((topic) => selectedId === `topic:${topic.id}`);
  const relatedProjects = selectedProjectNode
    ? [selectedProjectNode.project]
    : selectedTopic
      ? PORTFOLIO_PROJECTS.filter((project) => PROJECT_CONNECTIONS[project.id]?.includes(selectedTopic.id))
      : PORTFOLIO_PROJECTS;
  const connectedTopics = selectedProjectNode
    ? PROJECT_CONNECTIONS[selectedProjectNode.project.id]
    : selectedTopic
      ? [selectedTopic.id]
      : TOPICS.map((topic) => topic.id);

  return (
    <section id="atlas" className="scroll-mt-32 py-24 relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Interactive Systems Map"
          title="MIM Engineering ."
          subtitle="Explore how public repositories, academic work, and concepts connect to areas of computer science. Select any node to inspect its context."
        />

        <div className="mb-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400 md:justify-start">
          {[
            { label: "Public repository", category: "public" as const },
            { label: "Academic work", category: "academic" as const },
            { label: "Concept", category: "concept" as const }
          ].map(({ label, category }) => (
            <span key={category} className="inline-flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${CATEGORY_CLASSES[category].legendDot}`} />
              {label}
            </span>
          ))}
        </div>

        <div className="hidden overflow-hidden rounded-3xl border border-white/10 bg-surface shadow-glass lg:block">
          <div className="overflow-x-auto">
            <svg
              viewBox="0 0 1000 660"
              role="group"
              aria-labelledby="engineering-atlas-title engineering-atlas-description"
              className="block h-auto min-w-[900px] w-full"
            >
              <title id="engineering-atlas-title">Engineering Atlas project and topic map</title>
              <desc id="engineering-atlas-description">
                An interactive graph connects computer science topics to public repositories, academic projects, and concepts.
              </desc>

              <circle cx={CENTER.x} cy={CENTER.y} r="285" fill="none" className="stroke-white/[0.04]" strokeWidth="1" />
              <circle cx={CENTER.x} cy={CENTER.y} r="205" fill="none" className="stroke-white/[0.07]" strokeWidth="1" strokeDasharray="2 8" />

              {TOPICS.map((topic) => (
                <line
                  key={`core-${topic.id}`}
                  x1={CENTER.x}
                  y1={CENTER.y}
                  x2={topic.x}
                  y2={topic.y}
                  className="stroke-white/[0.08]"
                  strokeWidth="1"
                />
              ))}

              {PROJECT_NODES.flatMap(({ project, x, y }) =>
                (PROJECT_CONNECTIONS[project.id] ?? []).map((topicId) => {
                  const topic = TOPICS.find((entry) => entry.id === topicId);
                  if (!topic) return null;
                  const highlighted = selectedId === `project:${project.id}` ||
                    selectedId === `topic:${topicId}` ||
                    selectedId === "core";
                  return (
                    <line
                      key={`${project.id}-${topicId}`}
                      x1={x}
                      y1={y}
                      x2={topic.x}
                      y2={topic.y}
                      className={highlighted ? "stroke-terracotta-400/40" : "stroke-white/[0.07]"}
                      strokeWidth={highlighted ? "1.5" : "1"}
                    />
                  );
                })
              )}

              {PROJECT_NODES.map(({ project, label, x, y }) => {
                const category = CATEGORY_CLASSES[project.category];
                const selected = selectedId === `project:${project.id}`;
                const related = selectedTopic && PROJECT_CONNECTIONS[project.id]?.includes(selectedTopic.id);
                return (
                  <motion.g
                    key={project.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${project.title}, ${project.category === "public" ? "public repository" : project.category === "academic" ? "academic work" : "concept"}`}
                    aria-pressed={selected}
                    onClick={() => setSelectedId(`project:${project.id}`)}
                    onKeyDown={(event) => isActivationKey(event, () => setSelectedId(`project:${project.id}`))}
                    whileHover={{ scale: 1.04 }}
                    className="cursor-pointer outline-none focus-visible:drop-shadow-[0_0_8px_rgb(var(--terracotta-rgb)/0.8)]"
                  >
                    <rect
                      x={x - 70}
                      y={y - 24}
                      width="140"
                      height="48"
                      rx="14"
                      className={`fill-surface ${category.stroke} ${selected ? "stroke-terracotta-300" : ""} ${related ? "stroke-terracotta-300" : ""}`}
                      strokeWidth={selected || related ? "2.5" : "1.2"}
                    />
                    <circle
                      cx={x - 57}
                      cy={y}
                      r="3.5"
                      className={category.dot}
                    />
                    <text
                      x={x + 2}
                      y={y + 4}
                      textAnchor="middle"
                      className={`fill-foreground font-mono text-[11px] ${selected || related ? "font-bold" : ""}`}
                    >
                      {label}
                    </text>
                  </motion.g>
                );
              })}

              {TOPICS.map((topic) => {
                const selected = selectedId === `topic:${topic.id}`;
                const connected = selectedId === "core" || selectedProjectNode
                  ? connectedTopics.includes(topic.id)
                  : false;
                return (
                  <motion.g
                    key={topic.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${topic.label} topic`}
                    aria-pressed={selected}
                    onClick={() => setSelectedId(`topic:${topic.id}`)}
                    onKeyDown={(event) => isActivationKey(event, () => setSelectedId(`topic:${topic.id}`))}
                    whileHover={{ scale: 1.06 }}
                    className="cursor-pointer outline-none focus-visible:drop-shadow-[0_0_8px_rgb(var(--terracotta-rgb)/0.8)]"
                  >
                    <rect
                      x={topic.x - 62}
                      y={topic.y - 20}
                      width="124"
                      height="40"
                      rx="20"
                      className={`fill-background ${selected || connected ? "stroke-terracotta-400" : "stroke-sage-400/50"}`}
                      strokeWidth={selected ? "2.5" : "1.4"}
                    />
                    <text
                      x={topic.x}
                      y={topic.y + 4}
                      textAnchor="middle"
                      className={`fill-foreground font-mono text-[11px] ${selected ? "font-bold" : ""}`}
                    >
                      {topic.label}
                    </text>
                  </motion.g>
                );
              })}

              <motion.g
                role="button"
                tabIndex={0}
                aria-label="Mahmoud Beneddine computer science profile overview"
                aria-pressed={selectedId === "core"}
                onClick={() => setSelectedId("core")}
                onKeyDown={(event) => isActivationKey(event, () => setSelectedId("core"))}
                whileHover={{ scale: 1.04 }}
                className="cursor-pointer outline-none focus-visible:drop-shadow-[0_0_10px_rgb(var(--terracotta-rgb)/0.9)]"
              >
                <circle
                  cx={CENTER.x}
                  cy={CENTER.y}
                  r="54"
                  className={`fill-background ${selectedId === "core" ? "stroke-terracotta-300" : "stroke-terracotta-500/60"}`}
                  strokeWidth="2"
                />
                <circle cx={CENTER.x} cy={CENTER.y} r="44" fill="none" className="stroke-sage-400/40" />
                <text x={CENTER.x} y={CENTER.y - 4} textAnchor="middle" className="fill-foreground font-mono text-[16px] font-bold">
                  MAHMOUD
                </text>
                <text x={CENTER.x} y={CENTER.y + 15} textAnchor="middle" className="fill-slate-400 font-mono text-[8px] tracking-[0.18em]">
                  COMPUTER SCIENCE
                </text>
              </motion.g>
            </svg>
          </div>
          <p className="border-t border-white/5 px-5 py-3 text-center text-[11px] font-mono text-slate-500">
            Select a node to trace its connections
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-surface shadow-glass lg:hidden">
          <svg
            viewBox={`0 0 390 ${MOBILE_GRAPH_HEIGHT}`}
            role="group"
            aria-labelledby="mobile-atlas-title mobile-atlas-description"
            className="block h-auto w-full"
          >
            <title id="mobile-atlas-title">Mobile Engineering Atlas project and topic graph</title>
            <desc id="mobile-atlas-description">
              A vertically arranged interactive graph connects all projects to their computer science topics.
            </desc>

            <text x="80" y="28" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] tracking-[0.16em]">
              TOPICS
            </text>
            <text x="285" y="28" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] tracking-[0.16em]">
              PROJECTS
            </text>

            {MOBILE_PROJECT_NODES.flatMap((projectNode) =>
              (PROJECT_CONNECTIONS[projectNode.project.id] ?? []).map((topicId) => {
                const topicNode = MOBILE_TOPIC_NODES.find((topic) => topic.id === topicId);
                if (!topicNode) return null;
                const highlighted = selectedId === "core" ||
                  selectedId === `project:${projectNode.project.id}` ||
                  selectedId === `topic:${topicId}`;
                return (
                  <line
                    key={`mobile-${projectNode.project.id}-${topicId}`}
                    x1={projectNode.x - 84}
                    y1={projectNode.y}
                    x2={topicNode.x + 62}
                    y2={topicNode.y}
                    className={highlighted ? "stroke-terracotta-400/50" : "stroke-white/10"}
                    strokeWidth={highlighted ? "2" : "1"}
                  />
                );
              })
            )}

            {MOBILE_TOPIC_NODES.map((topic) => {
              const selected = selectedId === `topic:${topic.id}`;
              const connected = selectedId === "core" || Boolean(
                selectedProjectNode && PROJECT_CONNECTIONS[selectedProjectNode.project.id]?.includes(topic.id)
              );
              return (
                <motion.g
                  key={`mobile-${topic.id}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${topic.label} topic`}
                  aria-pressed={selected}
                  onClick={() => setSelectedId(`topic:${topic.id}`)}
                  onKeyDown={(event) => isActivationKey(event, () => setSelectedId(`topic:${topic.id}`))}
                  whileTap={{ scale: 0.97 }}
                  className="cursor-pointer outline-none focus-visible:drop-shadow-[0_0_8px_rgb(var(--terracotta-rgb)/0.8)]"
                >
                  <rect
                    x={topic.x - 62}
                    y={topic.y - 20}
                    width="124"
                    height="40"
                    rx="20"
                    className={`fill-background ${selected || connected ? "stroke-terracotta-400" : "stroke-sage-400/50"}`}
                    strokeWidth={selected ? "2.5" : "1.4"}
                  />
                  <text
                    x={topic.x}
                    y={topic.y + 4}
                    textAnchor="middle"
                    className={`fill-foreground font-mono text-[10px] ${selected ? "font-bold" : ""}`}
                  >
                    {topic.label}
                  </text>
                </motion.g>
              );
            })}

            {MOBILE_PROJECT_NODES.map(({ project, label, x, y }) => {
              const category = CATEGORY_CLASSES[project.category];
              const selected = selectedId === `project:${project.id}`;
              const related = Boolean(selectedTopic && PROJECT_CONNECTIONS[project.id]?.includes(selectedTopic.id));
              return (
                <motion.g
                  key={`mobile-${project.id}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${project.title}, ${project.category === "public" ? "public repository" : project.category === "academic" ? "academic work" : "concept"}`}
                  aria-pressed={selected}
                  onClick={() => setSelectedId(`project:${project.id}`)}
                  onKeyDown={(event) => isActivationKey(event, () => setSelectedId(`project:${project.id}`))}
                  whileTap={{ scale: 0.97 }}
                  className="cursor-pointer outline-none focus-visible:drop-shadow-[0_0_8px_rgb(var(--terracotta-rgb)/0.8)]"
                >
                  <rect
                    x={x - 84}
                    y={y - 21}
                    width="168"
                    height="42"
                    rx="13"
                    className={`fill-surface ${category.stroke} ${selected || related ? "stroke-terracotta-300" : ""}`}
                    strokeWidth={selected || related ? "2.5" : "1.2"}
                  />
                  <circle cx={x - 70} cy={y} r="3.5" className={category.dot} />
                  <text
                    x={x + 2}
                    y={y + 4}
                    textAnchor="middle"
                    className={`fill-foreground font-mono text-[10px] ${selected || related ? "font-bold" : ""}`}
                  >
                    {label}
                  </text>
                </motion.g>
              );
            })}

            <motion.g
              role="button"
              tabIndex={0}
              aria-label="Show all engineering connections"
              aria-pressed={selectedId === "core"}
              onClick={() => setSelectedId("core")}
              onKeyDown={(event) => isActivationKey(event, () => setSelectedId("core"))}
              whileTap={{ scale: 0.94 }}
              className="cursor-pointer outline-none focus-visible:drop-shadow-[0_0_8px_rgb(var(--terracotta-rgb)/0.8)]"
            >
              <circle
                cx="195"
                cy="28"
                r="15"
                className={`fill-background ${selectedId === "core" ? "stroke-terracotta-300" : "stroke-sage-400/60"}`}
                strokeWidth="1.5"
              />
              <text x="195" y="31" textAnchor="middle" className="fill-foreground font-mono text-[8px] font-bold">
                ALL
              </text>
            </motion.g>
          </svg>
          <p className="border-t border-white/5 px-4 py-3 text-center text-[11px] font-mono text-slate-500">
            Scroll to explore the full graph. Tap any node to trace its connections.
          </p>
        </div>

        <motion.article
          key={selectedId}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          aria-live="polite"
          className="mt-5 grid gap-6 rounded-3xl border border-white/10 bg-surface p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr]"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta-400">
                {selectedProjectNode
                  ? selectedProjectNode.project.category === "public"
                    ? "Public repository"
                    : selectedProjectNode.project.category === "academic"
                      ? "Academic work"
                      : "Concept"
                  : selectedTopic
                    ? "Computer science area"
                    : "Profile overview"}
              </span>
              {selectedProjectNode && (
                <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-mono text-slate-400">
                  {selectedProjectNode.project.status}
                </span>
              )}
            </div>
            <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
              {selectedProjectNode?.project.title ?? selectedTopic?.label ?? "Mahmoud Beneddine"}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
              {selectedProjectNode?.project.description ??
                selectedTopic?.description ??
                "A map of the computer science topics, project descriptions, public repositories, and concepts presented across this portfolio."}
            </p>
            {selectedProjectNode && (
              <p className="mt-4 border-l-2 border-sage-400/50 pl-3 text-xs leading-relaxed text-slate-500">
                {selectedProjectNode.project.sourceNote}
              </p>
            )}
          </div>

          <div>
            <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500">
              {selectedProjectNode ? "Connected areas" : "Related work"}
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {selectedProjectNode
                ? (PROJECT_CONNECTIONS[selectedProjectNode.project.id] ?? []).map((topicId) => {
                  const topic = TOPICS.find((entry) => entry.id === topicId);
                  return topic ? (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedId(`topic:${topic.id}`)}
                      className="rounded-full border border-sage-400/30 bg-sage-400/5 px-3 py-1.5 text-xs text-sage-300 transition-colors hover:border-terracotta-400/50 hover:text-terracotta-300"
                    >
                      {topic.label}
                    </button>
                  ) : null;
                })
                : relatedProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedId(`project:${project.id}`)}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-terracotta-400/50 hover:text-terracotta-300"
                  >
                    {PROJECT_LABELS[project.id] ?? project.title}
                  </button>
                ))}
            </div>
            {selectedProjectNode && (
              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProjectNode.project.githubUrl ? (
                  <a
                    href={selectedProjectNode.project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-forest-400/40 bg-forest-400/10 px-3 py-2 text-xs font-semibold text-forest-300 transition-colors hover:bg-forest-400/20"
                  >
                    <IconGitHub className="h-4 w-4" />
                    <span>Open repository</span>
                    <IconExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <a
                    href="#projects"
                    className="rounded-xl border border-white/10 px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-terracotta-400/50 hover:text-terracotta-300"
                  >
                    See project list
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.article>
        <AutomataLab />
      </div>
    </section>
  );
}
