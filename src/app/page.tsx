"use client";

import React, { useState } from "react";
import { motion, useSpring, useScroll } from "framer-motion";
import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import EngineeringAtlas from "@/components/EngineeringAtlas";
import Foundations from "@/components/Foundations";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import AcademicJourney from "@/components/AcademicJourney";
import AcademicWork from "@/components/AcademicWork";
import TechnicalInterests from "@/components/TechnicalInterests";
import CurrentFocus from "@/components/CurrentFocus";
import GitHubRepositories from "@/components/GitHubRepositories";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SignatureIntro from "@/components/SignatureIntro";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.1 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left bg-gradient-to-r from-sage-400 via-terracotta-400 to-sage-300 shadow-glow"
      />
    </motion.div>
  );
}

export default function Page() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [replayIntro, setReplayIntro] = useState<boolean>(false);

  const handleReplayIntro = () => {
    setReplayIntro(true);
    setShowIntro(true);
  };

  return (
    <div className="relative min-h-screen bg-background text-slate-100 selection:bg-terracotta-500/30 selection:text-white">
      {/* 3D Signature Intro — First Visit or Replay */}
      {showIntro && (
        <SignatureIntro
          forceShow={replayIntro}
          onComplete={() => {
            setShowIntro(false);
            setReplayIntro(false);
          }}
        />
      )}

      {/* Global Background Grid & Orbs */}
      <Background />

      {/* Top Scroll Indicator */}
      <ScrollProgress />

      {/* Main Navigation */}
      <Navbar onReplayIntro={handleReplayIntro} />

      {/* Main Structured Portfolio Sections */}
      <main className="relative">
        <Hero onReplayIntro={handleReplayIntro} />
        <About />
        <EngineeringAtlas />
        <Foundations />
        <Skills />
        <Projects />
        <AcademicJourney />
        <AcademicWork />
        <TechnicalInterests />
        <CurrentFocus />
        <GitHubRepositories />
        <Contact />
      </main>

      {/* Comprehensive Footer */}
      <Footer />
    </div>
  );
}
