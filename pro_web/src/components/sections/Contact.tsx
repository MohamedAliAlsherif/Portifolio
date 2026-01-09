"use client";
import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Github, Linkedin, Mail } from 'lucide-react';

export const Contact = () => {
    return (
        <section id="contact" className="px-6 md:px-20 py-20 border-t border-slate-800 bg-slate-900/40">
            <SectionHeader title="Open Channel" subtitle="COMMUNICATION_UPLINK" />

            <div className="flex flex-col items-center text-center">
                <h3 className="text-2xl md:text-3xl text-white font-bold mb-6">Ready to initiate collaboration?</h3>
                <p className="text-slate-400 mb-10 max-w-lg">
                    Whether for a project collaboration, consulting on AI architectures, or just to discuss the future of agents, my frequency is open.
                </p>

                <div className="flex gap-6">
                    <a href="mailto:malsheri@student.42abudhabi.ae" className="group p-4 rounded-full bg-slate-800 border border-slate-700 hover:border-cyan-500 hover:bg-cyan-900/20 transition-all">
                        <Mail className="w-6 h-6 text-slate-300 group-hover:text-cyan-400" />
                    </a>
                    <a href="https://linkedin.com/in/mohamed-ali-alsherif-541b25252" target="_blank" rel="noopener noreferrer" className="group p-4 rounded-full bg-slate-800 border border-slate-700 hover:border-cyan-500 hover:bg-cyan-900/20 transition-all">
                        <Linkedin className="w-6 h-6 text-slate-300 group-hover:text-cyan-400" />
                    </a>
                    <a href="https://github.com/KingMohamedAlsherif" target="_blank" rel="noopener noreferrer" className="group p-4 rounded-full bg-slate-800 border border-slate-700 hover:border-cyan-500 hover:bg-cyan-900/20 transition-all">
                        <Github className="w-6 h-6 text-slate-300 group-hover:text-cyan-400" />
                    </a>
                </div>

                <div className="mt-20 text-xs font-mono text-slate-600">
                    <p className="mt-2">&copy; {new Date().getFullYear()} Mohamed Ali Alsherif. All Systems Nominal.</p>
                </div>
            </div>
        </section>
    );
};
