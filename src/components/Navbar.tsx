"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SECTIONS, SectionId } from "@/lib/sections";
import { IconReplay, IconClose, IconShield, IconGitHub, IconLinkedIn } from "@/components/ui/Icons";
import CommandPalette from "@/components/CommandPalette";

interface NavbarProps {
  onReplayIntro?: () => void;
}

export default function Navbar({ onReplayIntro }: NavbarProps) {
  const [active, setActive] = useState<SectionId>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      document.documentElement.dataset.theme = savedTheme;
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
  };

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      const target = event.target;
      const isEditing = target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" && !isEditing) {
        event.preventDefault();
        setCommandPaletteOpen(true);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const ids = SECTIONS.map((s) => s.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0));
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id as SectionId);
        }
      },
      { root: null, threshold: [0.15, 0.45], rootMargin: "-15% 0px -40% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Floating Glass Navigation Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/85 backdrop-blur-sm sm:backdrop-blur-xl border-b border-white/[0.08] shadow-elevated py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between">
          {/* Brand Logo & Monogram */}
          <button
            onClick={() => scrollTo("home")}
            className="flex items-center gap-3 text-left group focus:outline-none"
            aria-label="Mahmoud Beneddine Portfolio Home"
          >
            <Image
              src="/stained-glass-mark.svg"
              alt=""
              width={42}
              height={42}
              sizes="42px"
              priority
              className="h-10 w-10 rounded-full shadow-glow transition-transform group-hover:rotate-6"
            />
            <div className="hidden sm:flex flex-col">
              <span className="text-sm font-bold tracking-tight text-white group-hover:text-terracotta-300 transition-colors">
                Mahmoud Beneddine
              </span>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                CS Student • Saïda
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-xl shadow-glass" aria-label="Main Navigation">
            {SECTIONS.map((section) => {
              const isActive = active === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => scrollTo(section.id)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    isActive ? "text-ivory-50 font-semibold" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-pill"
                      className="absolute inset-0 rounded-full border border-terracotta-500/60 bg-forest-900"
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    />
                  )}
                  <span className="relative z-10">{section.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 text-slate-300 transition-colors hover:border-terracotta-500/50 hover:text-white focus-visible:outline-none"
              aria-label="Open quick navigation"
              title="Quick navigation (Ctrl or Command + K)"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 4 4" />
              </svg>
              <span className="hidden xl:inline text-xs">Search</span>
              <kbd className="hidden rounded border border-white/10 px-1.5 py-0.5 text-[9px] font-mono text-slate-500 sm:inline">
                Ctrl / ⌘ K
              </kbd>
            </button>

            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-terracotta-500 hover:text-terracotta-500 focus-visible:outline-none"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
                </svg>
              )}
            </button>

            {onReplayIntro && (
              <button
                onClick={onReplayIntro}
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-mono text-slate-400 hover:text-terracotta-300 hover:border-terracotta-500/40 transition-all"
                title="Replay 3D Signature Entrance"
              >
                <IconReplay className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">Intro</span>
              </button>
            )}

            <a
              href="https://github.com/MAHMOUD-BENEDDINE"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white hover:border-white/20 transition-colors"
              aria-label="GitHub Profile"
            >
              <IconGitHub className="w-4 h-4" />
            </a>

            <a
              href="https://www.linkedin.com/in/mahmoud-beneddine-64b078323/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 hover:text-forest-300 hover:border-forest-500/40 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <IconLinkedIn className="w-4 h-4" />
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <IconClose className="w-5 h-5" />
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Modal */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-50 lg:hidden rounded-3xl border border-white/10 bg-surface-raised/95 p-6 shadow-elevated backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-terracotta-400">
                Navigation
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <IconClose className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {SECTIONS.map((section) => {
                const isActive = active === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => scrollTo(section.id)}
                    className={`flex items-center gap-2 rounded-xl p-3 text-sm font-medium transition-colors text-left ${
                      isActive
                        ? "bg-terracotta-500/20 text-foreground font-bold border border-terracotta-500/40"
                        : "bg-white/[0.02] text-slate-300 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-terracotta-400 opacity-60" />
                    <span>{section.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/MAHMOUD-BENEDDINE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-300"
                >
                  <IconGitHub className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mahmoud-beneddine-64b078323/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-300"
                >
                  <IconLinkedIn className="w-4 h-4" />
                </a>
              </div>

              {onReplayIntro && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onReplayIntro();
                  }}
                  className="text-xs font-mono text-terracotta-400 flex items-center gap-1.5"
                >
                  <IconReplay className="w-3.5 h-3.5" />
                  <span>Replay Intro</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <CommandPalette
        open={commandPaletteOpen}
        theme={theme}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={scrollTo}
        onToggleTheme={toggleTheme}
        onReplayIntro={onReplayIntro}
      />
    </>
  );
}
