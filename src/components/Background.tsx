"use client";

import { motion, useReducedMotion } from "framer-motion";
import React, { useEffect, useState } from "react";

export default function Background() {
  const reducedMotion = useReducedMotion();
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateScreenSize = () => setIsSmallScreen(mediaQuery.matches);

    updateScreenSize();
    mediaQuery.addEventListener("change", updateScreenSize);
    return () => mediaQuery.removeEventListener("change", updateScreenSize);
  }, []);

  const disableAmbientMotion = reducedMotion || isSmallScreen;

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
          disableAmbientMotion
            ? { x: 0, y: 0, scale: 1 }
            : {
                x: [0, 40, 0],
                y: [0, -30, 0],
                scale: [1, 1.15, 1]
              }
        }
        transition={
          disableAmbientMotion
            ? { duration: 0 }
            : { duration: 25, repeat: Infinity, ease: "easeInOut" }
        }
        className="ambient-orb absolute -top-[15%] left-[15%] h-[320px] w-[320px] md:h-[800px] md:w-[800px] rounded-full bg-terracotta-500 blur-[48px] md:blur-[140px]"
      />

      {/* Secondary forest ambient light */}
      <motion.div
        animate={
          disableAmbientMotion
            ? { x: 0, y: 0, scale: 1 }
            : {
                x: [0, -50, 0],
                y: [0, 40, 0],
                scale: [1, 1.2, 1]
              }
        }
        transition={
          disableAmbientMotion
            ? { duration: 0 }
            : { duration: 30, repeat: Infinity, ease: "easeInOut" }
        }
        className="ambient-orb absolute top-[40%] right-[10%] h-[320px] w-[320px] md:h-[750px] md:w-[750px] rounded-full bg-sage-500 blur-[48px] md:blur-[150px]"
      />

      {/* Bottom subtle anchor glow */}
      <div className="ambient-orb absolute -bottom-[20%] left-[25%] h-[340px] w-[340px] md:h-[700px] md:w-[700px] rounded-full bg-terracotta-500 blur-[48px] md:blur-[160px]" />

      {/* Subtle vignette darkening */}
      <div className="background-vignette absolute inset-0 opacity-85" />
    </div>
  );
}
