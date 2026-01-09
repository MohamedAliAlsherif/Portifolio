"use client";
import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { HolographicPortrait } from '../ui/HolographicPortrait';
import { AnimatedScanLine } from '../motion/AnimatedScanLine';
import { StaggerContainer } from '../motion/StaggerContainer';
import { ScrollReveal } from '../motion/ScrollReveal';
import { motion } from 'framer-motion';

export const About = () => {
    return (
        <section id="about" className="px-6 md:px-20 py-20 max-w-6xl mx-auto relative">
            <SectionHeader title="Engineer Profile" subtitle="IDENTITY_VERIFICATION" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">
                {/* Vertical Scan Line Decoration */}
                <div className="absolute left-0 top-0 bottom-0 w-[1px] -translate-x-6 hidden md:block">
                    <AnimatedScanLine direction="vertical" origin="top" duration={1.5} />
                </div>

                <StaggerContainer className="space-y-6 text-slate-300 leading-relaxed text-lg" staggerChildren={0.2}>
                    <motion.p variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>
                        <span className="text-cyan-400 font-bold">AI-Focused System Architect. Autonomous Agent Builder.</span>
                    </motion.p>
                    <motion.p variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>
                        I don&apos;t just build applications—I architect intelligence. As a Computer Science student at{" "}
                        <span className="text-white font-medium">42 Abu Dhabi</span> and pursuing my B.Sc. at{" "}
                        <span className="text-white font-medium">Arab Open University</span>, I specialize in the
                        intersection of backend engineering, agentic AI, and autonomous systems.
                    </motion.p>
                    <motion.p variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>
                        From reducing patient appointment times by <span className="text-cyan-400 font-bold">93%</span> at{" "}
                        <span className="text-white">Cleveland Clinic Abu Dhabi</span> to winning hackathons as a solo developer,
                        my focus is on building production-ready AI systems that deliver measurable impact. I&apos;ve led mentorship
                        programs for <span className="text-white">ADEK, ADNOC, and the Ministry of Defense</span>, teaching
                        the next generation of AI engineers.
                    </motion.p>
                </StaggerContainer>

                {/* Holographic Portrait */}
                <ScrollReveal mode="scale-up" delay={0.4}>
                    <HolographicPortrait />
                </ScrollReveal>
            </div>
        </section>
    );
};
