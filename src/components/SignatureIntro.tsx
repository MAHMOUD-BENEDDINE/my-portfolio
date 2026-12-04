"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface SignatureIntroProps {
  onComplete: () => void;
  forceShow?: boolean;
}

export default function SignatureIntro({ onComplete, forceShow = false }: SignatureIntroProps) {
  const [stage, setStage] = useState<"ambient" | "drawing" | "revealing" | "complete">("ambient");
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleSkip = React.useCallback(() => {
    sessionStorage.setItem("mb_signature_intro_seen", "true");
    setIsVisible(false);
    onComplete();
  }, [onComplete]);

  // Handle session storage and instant skip if reduced motion is requested
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!forceShow) {
      const alreadyShown = sessionStorage.getItem("mb_signature_intro_seen");
      if (alreadyShown === "true" || reducedMotion) {
        setIsVisible(false);
        onComplete();
        return;
      }
    }

    // Sequence stages
    const timer1 = setTimeout(() => setStage("drawing"), 350);
    const timer2 = setTimeout(() => setStage("revealing"), 3200);
    const timer3 = setTimeout(() => {
      setStage("complete");
      sessionStorage.setItem("mb_signature_intro_seen", "true");
      setTimeout(() => {
        setIsVisible(false);
        onComplete();
      }, 700);
    }, 4500);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        handleSkip();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [forceShow, reducedMotion, onComplete, handleSkip]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20; // -10 to +10 deg
    const y = (clientY / innerHeight - 0.5) * -20;
    setTilt({ x: y, y: x });
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === "complete" ? 0 : 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background text-white select-none overflow-hidden cursor-default"
        style={{ perspective: 1000 }}
      >
        {/* Skip Button */}
        <button
          onClick={handleSkip}
          className="absolute top-6 right-6 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-mono tracking-wider text-slate-400 backdrop-blur-md transition-all hover:border-terracotta-400/40 hover:bg-terracotta-500/10 hover:text-terracotta-300 focus:outline-none focus:ring-2 focus:ring-terracotta-400"
          aria-label="Skip introduction animation"
        >
          <span>SKIP INTRO</span>
          <kbd className="hidden sm:inline-block rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-300">ESC</kbd>
        </button>

        {/* Ambient 3D Spotlight */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.25, 1],
              opacity: stage === "ambient" ? 0.3 : [0.4, 0.7, 0.5]
            }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="signature-spotlight absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full blur-[90px]"
          />
          {/* Subtle micro grid */}
          <div className="absolute inset-0 bg-grid-pattern opacity-15" />
        </div>

        {/* 3D Scene Container */}
        <motion.div
          animate={{
            rotateX: tilt.x,
            rotateY: tilt.y,
            scale: stage === "revealing" ? 1.03 : 1
          }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative flex flex-col items-center justify-center px-6 text-center max-w-4xl w-full"
        >
          {/* Monogram Crest */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-terracotta-500/30 bg-terracotta-950/20 shadow-glow backdrop-blur-xl"
            style={{ transform: "translateZ(60px)" }}
          >
            <span className="font-mono text-xl font-bold tracking-widest text-terracotta-400">MB</span>
          </motion.div>

          {/* SVG Handwriting / Signature Canvas */}
          <div className="relative w-full max-w-[680px] h-[140px] sm:h-[180px] flex items-center justify-center" style={{ transform: "translateZ(60px)" }}>
            <svg
              viewBox="0 0 900 240"
              className="signature-svg w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Animated handwritten signature reading Mahmoud Beneddine"
            >
              <defs>
                <linearGradient id="sigGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgb(var(--signature-start-rgb))" />
                  <stop offset="50%" stopColor="rgb(var(--terracotta-rgb))" />
                  <stop offset="100%" stopColor="rgb(var(--sage-rgb))" />
                </linearGradient>
                <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <clipPath id="signatureWrite">
                  <motion.rect
                    x="0"
                    y="0"
                    height="240"
                    initial={{ width: 0 }}
                    animate={{ width: 900 }}
                    transition={{ duration: 2.7, delay: 0.2, ease: [0.45, 0, 0.15, 1] }}
                  />
                </clipPath>
              </defs>

              <g clipPath="url(#signatureWrite)" filter="url(#glowFilter)">
                <text
                  x="70"
                  y="145"
                  fill="url(#sigGlow)"
                  fillOpacity="0.12"
                  stroke="url(#sigGlow)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  fontFamily="'Segoe Script', 'Brush Script MT', cursive"
                  fontSize="116"
                  fontStyle="italic"
                  letterSpacing="-5"
                >
                  Mahmoud
                </text>
                <text
                  x="515"
                  y="190"
                  fill="url(#sigGlow)"
                  fillOpacity="0.12"
                  stroke="url(#sigGlow)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fontFamily="'Segoe Script', 'Brush Script MT', cursive"
                  fontSize="62"
                  fontStyle="italic"
                  letterSpacing="-2"
                >
                  Beneddine
                </text>
              </g>

              <motion.path
                d="M 75 208 Q 460 238, 840 195"
                stroke="url(#sigGlow)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.8 }}
                transition={{ duration: 0.9, delay: 2.5, ease: "easeOut" }}
              />

              <motion.circle
                cx="855"
                cy="183"
                r="4"
                fill="rgb(var(--terracotta-rgb))"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.4, 1], opacity: 1 }}
                transition={{ delay: 3.2, duration: 0.4 }}
              />
            </svg>
          </div>

          {/* Typographic Reveal — Bold & Elegant */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: stage === "revealing" || stage === "complete" ? 1 : 0.4, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ transform: "translateZ(80px)" }}
            className="mt-4"
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-[0.22em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-white to-slate-300">
              MAHMOUD BENEDDINE
            </h1>

            {/* Brand Philosophy */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="mt-4 inline-flex items-center gap-3 rounded-full border border-terracotta-500/30 bg-terracotta-950/30 px-5 py-2 text-xs sm:text-sm font-semibold tracking-[0.25em] text-terracotta-300 shadow-glow backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta-400 animate-pulse" />
              <span>COMPUTER SCIENCE STUDENT</span>
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta-400 animate-pulse" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2, duration: 0.8 }}
              className="mt-3 font-mono text-xs sm:text-sm tracking-wider text-slate-400"
            >
              Computer Science Student • Algorithms & Backend Foundations
            </motion.p>
          </motion.div>

          {/* Progress Indicator */}
          <div className="mt-10 w-48 sm:w-64 h-[2px] rounded-full bg-white/10 overflow-hidden" style={{ transform: "translateZ(30px)" }}>
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 4.2, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-sage-400 via-terracotta-400 to-sage-300 shadow-glow"
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
