"use client";
import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { NeonCard } from '../ui/NeonCard';
import { StaggerContainer } from '../motion/StaggerContainer';
import { motion } from 'framer-motion';

const skillGroups = [
    {
        category: "Backend & AI",
        skills: ["Python", "Django (DRF)", "LangChain", "RAG", "LLMs", "Agentic AI (MCP)", "OpenAPI"]
    },
    {
        category: "Frontend & Systems",
        skills: ["Next.js", "TypeScript", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "C++", "Unix/Linux"]
    },
    {
        category: "Automation & Tools",
        skills: ["n8n Workflows", "Playwright", "Docker", "Git/GitHub", "Postman", "Swagger"]
    },
    {
        category: "Design & Architecture",
        skills: ["Figma", "HIPAA-compliant Systems", "RESTful APIs", "Microservices", "Real-time Systems"]
    }
];

export const Skills = () => {
    return (
        <section id="skills" className="px-6 md:px-20 py-20 relative z-10">
            <SectionHeader title="System Capabilities" subtitle="TECH_STACK_ANALYSIS" />

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerChildren={0.2}>
                {skillGroups.map((group, idx) => (
                    <motion.div
                        key={idx}
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                    >
                        <NeonCard className="p-6 h-full">
                            <h3 className="text-xl font-bold text-cyan-400 mb-4 font-header border-b border-cyan-500/10 pb-2">
                                {group.category}
                            </h3>
                            <StaggerContainer className="flex flex-wrap gap-2" delay={0.2} staggerChildren={0.05}>
                                {group.skills.map((skill) => (
                                    <motion.span
                                        key={skill}
                                        variants={{
                                            hidden: { opacity: 0, scale: 0.95 },
                                            visible: { opacity: 1, scale: 1 }
                                        }}
                                        whileHover={{ scale: 1.05, boxShadow: "0 0 8px rgba(34,211,238,0.3)" }}
                                        className="px-3 py-1 text-sm bg-slate-800 text-slate-300 rounded-full border border-slate-700 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors cursor-default"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </StaggerContainer>
                        </NeonCard>
                    </motion.div>
                ))}
            </StaggerContainer>
        </section>
    );
};
