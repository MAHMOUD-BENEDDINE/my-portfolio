"use client";

import { motion, useReducedMotion } from "framer-motion";
import React from "react";

export default function Background() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* High precision subtle engineering grid */}
      <div
        className="absolute inset-0 bg-grid-pattern [background-size:3.5rem_3.5rem] opacity-20"
        style={{ maskImage: "radial-gradient(circle at center, black 30%, transparent 85%)" }}
      />

      {/* Primary sea-glass ambient light */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                x: [0, 40, 0],
                y: [0, -30, 0],
                scale: [1, 1.15, 1]
              }
        }
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="ambient-orb absolute -top-[15%] left-[15%] h-[600px] w-[600px] sm:h-[800px] sm:w-[800px] rounded-full bg-terracotta-500 blur-[140px]"
      />

      {/* Secondary forest ambient light */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                x: [0, -50, 0],
                y: [0, 40, 0],
                scale: [1, 1.2, 1]
              }
        }
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="ambient-orb absolute top-[40%] right-[10%] h-[600px] w-[600px] sm:h-[750px] sm:w-[750px] rounded-full bg-sage-500 blur-[150px]"
      />

      {/* Bottom subtle anchor glow */}
      <div className="ambient-orb absolute -bottom-[20%] left-[25%] h-[700px] w-[700px] rounded-full bg-terracotta-500 blur-[160px]" />

      {/* Subtle vignette darkening */}
      <div className="background-vignette absolute inset-0 opacity-85" />
    </div>
  );
}
