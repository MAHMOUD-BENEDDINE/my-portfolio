"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SECTIONS } from "@/lib/sections";

interface CommandPaletteProps {
  open: boolean;
  theme: "dark" | "light";
  onClose: () => void;
  onNavigate: (id: (typeof SECTIONS)[number]["id"]) => void;
  onToggleTheme: () => void;
  onReplayIntro?: () => void;
}

interface Command {
  id: string;
  label: string;
  description: string;
  keywords: string;
  run: () => void;
}

export default function CommandPalette({
  open,
  theme,
  onClose,
  onNavigate,
  onToggleTheme,
  onReplayIntro
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLElement>(null);

  const commands = useMemo<Command[]>(() => [
    ...SECTIONS.map((section) => ({
      id: section.id,
      label: section.label,
      description: `Go to ${section.label}`,
      keywords: `${section.id} ${section.label}`,
      run: () => onNavigate(section.id)
    })),
    {
      id: "theme",
      label: `Switch to ${theme === "dark" ? "light" : "dark"} theme`,
      description: "Change the portfolio appearance",
      keywords: "theme appearance light dark",
      run: onToggleTheme
    },
    ...(onReplayIntro
      ? [{
          id: "replay-intro",
          label: "Replay the 3D signature",
          description: "Play the portfolio entrance animation again",
          keywords: "intro animation signature",
          run: onReplayIntro
        }]
      : [])
  ], [onNavigate, onReplayIntro, onToggleTheme, theme]);

  const filteredCommands = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.description} ${command.keywords}`
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const previousOverflow = document.body.style.overflow;
    setQuery("");
    setActiveIndex(0);
    inputRef.current?.focus();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    document.getElementById(`command-option-${activeIndex}`)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const selectCommand = (command: Command) => {
    onClose();
    command.run();
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      onClose();
    } else if (event.key === "ArrowDown" && filteredCommands.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % filteredCommands.length);
    } else if (event.key === "ArrowUp" && filteredCommands.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (event.key === "Enter" && filteredCommands[activeIndex]) {
      event.preventDefault();
      selectCommand(filteredCommands[activeIndex]);
    }
  };

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Tab") return;
    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      "input:not([disabled]), button:not([disabled]):not([tabindex='-1'])"
    );
    if (!focusable?.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[140] flex items-start justify-center overflow-y-auto p-4 pt-[12vh] sm:p-8 sm:pt-[16vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="fixed inset-0 cursor-default bg-background/80 backdrop-blur-sm"
            aria-label="Close quick navigation"
            onClick={onClose}
          />

          <motion.section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="command-palette-title"
            onKeyDown={handleDialogKeyDown}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-surface-raised shadow-elevated"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
          >
            <h2 id="command-palette-title" className="sr-only">Quick navigation</h2>
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <svg
                className="h-5 w-5 shrink-0 text-terracotta-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 4 4" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                role="combobox"
                aria-label="Search sections and actions"
                aria-expanded="true"
                aria-controls="command-palette-results"
                aria-activedescendant={filteredCommands[activeIndex] ? `command-option-${activeIndex}` : undefined}
                placeholder="Where would you like to go?"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleInputKeyDown}
                className="h-14 min-w-0 flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                aria-label="Close quick navigation"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <ul
              id="command-palette-results"
              role="listbox"
              aria-label="Navigation results"
              className="max-h-[55vh] overflow-y-auto p-2"
            >
              {filteredCommands.map((command, index) => (
                <li key={command.id} role="presentation">
                  <button
                    id={`command-option-${index}`}
                    type="button"
                    role="option"
                    tabIndex={-1}
                    aria-selected={index === activeIndex}
                    onMouseMove={() => setActiveIndex(index)}
                    onClick={() => selectCommand(command)}
                    className={`flex w-full items-center justify-between gap-4 rounded-xl px-3 py-3 text-left transition-colors ${
                      index === activeIndex
                        ? "bg-terracotta-500/15 text-white"
                        : "text-slate-300 hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">{command.label}</span>
                      <span className="mt-0.5 block truncate text-xs text-slate-500">{command.description}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-terracotta-400">
                      {command.id === "theme" || command.id === "replay-intro" ? "Action" : "Section"}
                    </span>
                  </button>
                </li>
              ))}
              {filteredCommands.length === 0 && (
                <li className="px-3 py-8 text-center text-sm text-slate-400">
                  No matching sections or actions.
                </li>
              )}
            </ul>

            <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-[10px] font-mono text-slate-500">
              <span>Search sections and quick actions</span>
              <span>UP / DOWN · ENTER</span>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
