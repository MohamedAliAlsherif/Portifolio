"use client";
import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TerminalText } from "../ui/TerminalText";
import { ArrowRight, Terminal } from "lucide-react";

export const Hero = () => {
    const [bootSequence, setBootSequence] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const y = useTransform(scrollYProgress, [0, 0.5], [0, -50]);

    return (
        <section ref={containerRef} className="min-h-screen flex flex-col justify-center px-6 md:px-20 py-20 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

            <div className="max-w-4xl z-10 font-mono text-sm md:text-base text-cyan-500/80 mb-6">
                <div className="flex items-center gap-2 mb-2">
                    <Terminal size={14} />
                    <TerminalText
                        text="[ SYSTEM ONLINE ] initializing user_profile..."
                        onComplete={() => setBootSequence(true)}
                    />
                </div>
            </div>

            {bootSequence && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ opacity, y }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold font-header tracking-tighter mb-4 text-white">
                        Mohamed Ali <span className="text-cyan-500">Alsherif</span>
                    </h1>
                    <h2 className="text-2xl md:text-3xl text-muted font-light mb-8">
                        AI-Focused Software Developer & <span className="text-cyan-400 font-medium">Agentic AI Specialist</span>
                    </h2>

                    <p className="max-w-2xl text-lg text-slate-400 leading-relaxed mb-10 border-l-2 border-cyan-500/30 pl-6 h-full">
                        Building autonomous AI systems, multi-agent workflows, and intelligent
                        backend architectures. Specialized in LangChain, RAG pipelines, and production-ready
                        AI solutions that solve real-world problems.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <a
                            href="#projects"
                            className="group flex items-center justify-center gap-2 px-8 py-3 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 rounded-md transition-all uppercase tracking-widest text-sm font-bold"
                        >
                            Initialize Projects
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#contact"
                            className="flex items-center justify-center gap-2 px-8 py-3 bg-transparent text-slate-400 border border-slate-700 hover:border-slate-500 rounded-md transition-all uppercase tracking-widest text-sm font-bold"
                        >
                            Contact System
                        </a>
                    </div>
                </motion.div>
            )}
        </section>
    );
};
