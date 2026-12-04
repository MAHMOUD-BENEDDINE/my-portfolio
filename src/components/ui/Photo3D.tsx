"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import React, { useRef } from "react";
import { IconShield } from "@/components/ui/Icons";

export default function Photo3D() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for a fluid 3D tilt
  const mouseXSpring = useSpring(x, { stiffness: 180, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 180, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["14deg", "-14deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-14deg", "14deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || reducedMotion) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Normalize to -0.5 to 0.5
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className="relative mx-auto w-[290px] sm:w-[340px] aspect-[4/5] rounded-[2.5rem] cursor-pointer"
      style={{ perspective: 1200 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={reducedMotion ? undefined : { y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.div
        className="relative h-full w-full rounded-[2.5rem] border border-white/10 bg-surface shadow-elevated backdrop-blur-2xl overflow-hidden"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Subtle background ambient gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-terracotta-500/10 via-transparent to-forest-600/15" />
        <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-terracotta-400/10 blur-[80px]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />

        {/* Profile Image with 3D Depth */}
        <motion.div
          className="absolute inset-0 z-10 flex items-center justify-center p-3 pointer-events-none"
          style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}
        >
          <div className="relative w-full h-full rounded-[2.2rem] overflow-hidden">
            <Image
              src="/profile-photo.png"
              alt="Mahmoud Beneddine — Computer Science Student"
              fill
              sizes="(max-width: 768px) 290px, 340px"
              className="object-cover object-top"
              priority
            />
            {/* Subtle bottom shadow gradient to blend image */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface via-surface/70 to-transparent" />
          </div>
        </motion.div>

        {/* Floating Brand & Engineering Tag */}
        <motion.div 
          className="absolute bottom-5 left-1/2 z-20 w-[90%] -translate-x-1/2 rounded-2xl border border-terracotta-500/30 bg-background/90 backdrop-blur-xl px-4 py-3 shadow-elevated"
          style={{ transform: "translateX(-50%) translateZ(85px)" }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terracotta-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-terracotta-500"></span>
              </span>
              <span className="text-xs font-mono font-semibold text-terracotta-300">CS Student</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
              <IconShield className="w-3 h-3 text-terracotta-400" />
              <span>Saïda, Algeria</span>
            </div>
          </div>
        </motion.div>

        {/* Sleek metallic border highlight */}
        <div className="pointer-events-none absolute inset-0 rounded-[2.5rem] border border-white/[0.08]" />
      </motion.div>
    </motion.div>
  );
}
