"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { Hero } from "@/components/sections/Hero";
import { StatusPanel } from "@/components/sections/StatusPanel";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { AgenticSystem } from "@/components/sections/AgenticSystem";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { AnimatedScanLine } from "@/components/motion/AnimatedScanLine";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const gridOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 0.2]);

  return (
    <main className="relative min-h-screen bg-background overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-100">
      {/* Global Grid Background - Fades in on scroll */}
      <motion.div
        style={{ opacity: gridOpacity }}
        className="fixed inset-0 z-0 bg-grid pointer-events-none"
      />

      <div className="relative z-10 flex flex-col gap-0">
        <Hero />

        <AnimatedScanLine />
        <StatusPanel />

        <AnimatedScanLine />
        <About />

        <AnimatedScanLine />
        <Skills />

        <AnimatedScanLine />
        <AgenticSystem />

        <AnimatedScanLine />
        <Projects />

        <AnimatedScanLine />
        <Experience />

        <AnimatedScanLine />
        <Contact />
      </div>
    </main>
  );
}
