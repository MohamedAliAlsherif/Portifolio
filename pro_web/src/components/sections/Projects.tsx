"use client";
import React, { useState } from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { NeonCard } from '../ui/NeonCard';
import { Github, ExternalLink, Activity, ChevronDown } from 'lucide-react';
import { StaggerContainer } from '../motion/StaggerContainer';
import { AnimatePresence, motion } from 'framer-motion';

const projects = [
    {
        title: "CCAD Smart Care",
        role: "AI / Full-Stack Developer",
        status: "Production",
        mission: "Cleveland Clinic Abu Dhabi",
        desc: "AI-powered healthcare platform that reduced patient appointment booking time by 93% (from 30+ minutes to under 2 minutes). Built automated AI triage, intelligent scheduling, and multi-channel conversational AI (web, WhatsApp, phone) with 24/7 symptom analysis and emergency detection.",
        stack: ["Next.js", "TypeScript", "Google Gemini", "HIPAA Architecture", "Real-time Systems"],
        links: { github: "#", demo: "#" }
    },
    {
        title: "Autonomous Agent Builder",
        role: "Solo Developer",
        status: "Winner 🏆",
        mission: "Hackathon Project",
        desc: "Built a fully autonomous AI agent capable of creating, configuring, and deploying agents dynamically. Implemented dynamic tool generation, self-updating workflows using MCP servers, and agent orchestration with memory, tool usage, and task delegation.",
        stack: ["MCP", "OpenAPI", "Playwright", "LangChain"],
        links: { github: "#", demo: "#" }
    },
    {
        title: "Ft_transcendence",
        role: "Frontend Lead",
        status: "Completed",
        mission: "42 Abu Dhabi Project",
        desc: "Built a responsive frontend interface with full user management system including authentication, user profiles, dashboards, and real-time updates. Designed and integrated a complete tournament system for a Pong game.",
        stack: ["Vanilla TypeScript", "Tailwind CSS", "WebSockets", "Real-time"],
        links: { github: "#", demo: "#" }
    },
    {
        title: "FT_IRC Server",
        role: "System Engineer",
        status: "Completed",
        mission: "42 Abu Dhabi Project",
        desc: "Implemented a functional IRC server from scratch, managing concurrency manually and handling networking protocols using non-blocking sockets. Deep dive into system-level programming and network architecture.",
        stack: ["C++", "Sockets", "Non-blocking I/O", "Networking"],
        links: { github: "#", demo: "#" }
    }
];

const ProjectCard = ({ project }: { project: typeof projects[0] }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
            }}
            layout
        >
            <NeonCard
                variant="glow"
                className="p-0 flex flex-col h-full group cursor-pointer"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <Activity size={14} className="text-cyan-500 animate-pulse" />
                                <span className="text-xs font-mono text-cyan-500 uppercase tracking-wider">{project.status}</span>
                            </div>
                            <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors font-header">
                                {project.title}
                            </h3>
                            <p className="text-xs text-muted font-mono uppercase mt-1 opacity-70">
                                {project.role} • {project.mission}
                            </p>
                        </div>
                        <motion.button
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            className="text-slate-500 hover:text-cyan-400 transition-colors"
                        >
                            <ChevronDown size={20} />
                        </motion.button>
                    </div>

                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <p className="text-slate-400 leading-relaxed mb-6 text-sm">
                                    {project.desc}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {!isExpanded && (
                        <p className="text-slate-400 leading-relaxed mb-6 text-sm line-clamp-2">
                            {project.desc}
                        </p>
                    )}

                    <div className="mb-6 mt-auto">
                        <div className="flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                                <span key={tech} className="text-xs font-mono text-cyan-200/70 bg-cyan-900/20 px-2 py-1 rounded">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex gap-4 pt-4 border-t border-slate-800" onClick={(e) => e.stopPropagation()}>
                        <a href={project.links.github} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                            <Github size={16} /> Code
                        </a>
                        <a href={project.links.demo} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                            <ExternalLink size={16} /> Live Demo
                        </a>
                    </div>
                </div>
            </NeonCard>
        </motion.div>
    );
};

export const Projects = () => {
    return (
        <section id="projects" className="px-6 md:px-20 py-20 bg-slate-900/20">
            <SectionHeader title="Mission Logs" subtitle="PROJECT_ARCHIVES" />

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerChildren={0.2}>
                {projects.map((project, idx) => (
                    <ProjectCard key={idx} project={project} />
                ))}
            </StaggerContainer>
        </section>
    );
};
