"use client";
import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { NeonCard } from '../ui/NeonCard';

const history = [
    {
        role: "Lead Mentor",
        org: "PISA Hackathons (ADEK)",
        period: "Mar 2025 - Jun 2025",
        desc: "Led a team of mentors supporting hundreds of students across multiple hackathons. Resolved technical blockers and ensured project success for student teams."
    },
    {
        role: "Instructor & Mentor",
        org: "AI Summer Camp (ADNOC)",
        period: "Aug 2025",
        desc: "Delivered practical AI sessions and guided participants in building user-ready AI products. Focused on hands-on implementation and real-world applications."
    },
    {
        role: "Mentor & MC",
        org: "AI Summer Camp (42 Abu Dhabi)",
        period: "Jul 2025",
        desc: "Served as technical mentor and on-stage MC. Simplified and explained complex AI workflows to diverse audiences, making advanced concepts accessible."
    },
    {
        role: "Mentor",
        org: "Ministry of Defense Cybersecurity",
        period: "Oct 2025",
        desc: "Guided candidates through cybersecurity challenges. Awarded official mentorship certificate for contributions to national cybersecurity education."
    },
    {
        role: "Instructor",
        org: "Microsoft Student Club",
        period: "Sep 2023 - Jun 2024",
        desc: "Taught Python, machine learning fundamentals, and web development to university student cohorts. Developed curriculum and hands-on projects."
    },
    {
        role: "Student",
        org: "42 Abu Dhabi",
        period: "2022 - Present",
        desc: "Immersive peer-to-peer coding school. Specialized in algorithms, backend architecture, system-level programming, and graphics."
    },
    {
        role: "Student",
        org: "Arab Open University - B.Sc. Computer Science",
        period: "Expected Jan 2026",
        desc: "Pursuing Bachelor's degree in Computer Science with focus on software engineering fundamentals and theoretical foundations."
    }
];

export const Experience = () => {
    return (
        <section id="experience" className="px-6 md:px-20 py-20">
            <SectionHeader title="Operational History" subtitle="TIMELINE_DATA" />

            <div className="relative border-l-2 border-cyan-500/20 ml-3 md:ml-6 space-y-12">
                {history.map((item, idx) => (
                    <div key={idx} className="relative pl-8 md:pl-12">
                        {/* Timeline Dot */}
                        <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-cyan-500 shadow-[0_0_10px_rgba(0,229,255,0.5)]" />

                        <NeonCard className="p-6 relative">
                            <span className="absolute top-6 right-6 text-xs font-mono text-cyan-500/70 border border-cyan-900/50 px-2 py-1 rounded">
                                {item.period}
                            </span>
                            <h3 className="text-xl font-bold text-white mb-1 font-header">{item.role}</h3>
                            <h4 className="text-lg text-cyan-400 mb-4">{item.org}</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </NeonCard>
                    </div>
                ))}
            </div>
        </section>
    );
};
