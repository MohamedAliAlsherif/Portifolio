"use client";
import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { motion } from 'framer-motion';
import { Database, Bot, BrainCircuit, Terminal, ArrowDown } from 'lucide-react';
import { StaggerContainer } from '../motion/StaggerContainer';

export const AgenticSystem = () => {
    return (
        <section className="px-6 md:px-20 py-20 overflow-hidden relative z-10">
            <SectionHeader title="Autonomous Intelligence Framework" subtitle="MULTI_AGENT_ORCHESTRATION" />

            <div className="relative max-w-4xl mx-auto p-8 border border-slate-800 rounded-2xl bg-slate-900/30 backdrop-blur-sm">
                {/* Decorative Grid Background */}
                <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center gap-8">
                    {/* Controller Node */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col items-center z-20"
                    >
                        <div className="relative">
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute inset-0 rounded-full bg-cyan-500/30 blur-md"
                            />
                            <div className="w-16 h-16 rounded-full bg-cyan-900/30 border-2 border-cyan-500 flex items-center justify-center shadow-[0_0_30px_rgba(0,229,255,0.2)] relative z-10">
                                <BrainCircuit className="w-8 h-8 text-cyan-400" />
                            </div>
                        </div>
                        <div className="mt-4 text-center">
                            <h3 className="text-lg font-bold text-white">Master Controller</h3>
                            <p className="text-xs text-muted font-mono">Planner & Evaluator</p>
                        </div>
                    </motion.div>

                    {/* Connection Lines */}
                    <div className="w-px h-12 bg-gradient-to-b from-cyan-500 to-transparent relative overflow-hidden">
                        <motion.div
                            initial={{ y: "-100%" }}
                            whileInView={{ y: "100%" }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                            className="absolute top-0 left-0 w-full h-full bg-cyan-400/50"
                        />
                    </div>

                    {/* Worker Nodes */}
                    <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full" staggerChildren={0.3} delay={0.3}>
                        {/* Worker 1 */}
                        <motion.div
                            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                            className="flex flex-col items-center p-4 border border-slate-700/50 rounded-lg bg-slate-800/20"
                        >
                            <Bot className="w-6 h-6 text-purple-400 mb-2" />
                            <h4 className="text-sm font-bold text-white">Researcher Agent</h4>
                            <p className="text-[10px] text-slate-500 font-mono text-center mt-1">Information Retrieval</p>
                        </motion.div>

                        {/* Worker 2 */}
                        <motion.div
                            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                            className="flex flex-col items-center p-4 border border-slate-700/50 rounded-lg bg-slate-800/20"
                        >
                            <Terminal className="w-6 h-6 text-green-400 mb-2" />
                            <h4 className="text-sm font-bold text-white">Coder Agent</h4>
                            <p className="text-[10px] text-slate-500 font-mono text-center mt-1">Execution & Logic</p>
                        </motion.div>

                        {/* Worker 3 */}
                        <motion.div
                            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                            className="flex flex-col items-center p-4 border border-slate-700/50 rounded-lg bg-slate-800/20"
                        >
                            <Database className="w-6 h-6 text-orange-400 mb-2" />
                            <h4 className="text-sm font-bold text-white">Memory Agent</h4>
                            <p className="text-[10px] text-slate-500 font-mono text-center mt-1">Context Management</p>
                        </motion.div>
                    </StaggerContainer>

                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        whileInView={{ opacity: 1, height: "auto" }}
                        transition={{ delay: 1.2, duration: 0.5 }}
                        className="mt-8 p-4 w-full bg-black/40 rounded border border-slate-800 font-mono text-xs text-slate-400 overflow-hidden"
                    >
                        <p className="mb-2 text-cyan-500">$ system_status --monologue</p>
                        <StaggerContainer staggerChildren={0.5} delay={1.5}>
                            <motion.p variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>Initializing distributed workflow...</motion.p>
                            <motion.p variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>Allocating tasks to sub-routines...</motion.p>
                            <motion.p variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="text-green-500">Optimization complete. Efficiency increased by 300%.</motion.p>
                        </StaggerContainer>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
