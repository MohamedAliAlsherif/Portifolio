"use client";
import React, { useEffect, useRef, useState } from 'react';
import { NeonCard } from '../ui/NeonCard';
import { Cpu, Trophy, Network, Code2 } from 'lucide-react';
import { StaggerContainer } from '../motion/StaggerContainer';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';

const stats = [
    { label: "AI Systems Built", value: 8, suffix: "+", icon: Cpu },
    { label: "Hackathons Won", value: 1, suffix: "", icon: Trophy },
    { label: "Backend Projects", value: 15, suffix: "+", icon: Code2 },
    { label: "Mentorship Programs", value: 5, suffix: "+", icon: Network },
];

function Counter({ value, suffix }: { value: number, suffix: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-20px" });
    const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
    const displayValue = useTransform(spring, (current) => Math.round(current));

    useEffect(() => {
        if (inView) {
            spring.set(value);
        }
    }, [inView, value, spring]);

    return (
        <span ref={ref} className="text-3xl md:text-4xl font-bold font-header text-white mb-1 group-hover:text-cyan-100 transition-colors">
            <motion.span>{displayValue}</motion.span>
            {suffix}
        </span>
    );
}

export const StatusPanel = () => {
    return (
        <section className="px-6 md:px-20 py-10 relative z-10">
            <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4" staggerChildren={0.15}>
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        variants={{
                            hidden: { opacity: 0, y: 20, scale: 0.95 },
                            visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100 } }
                        }}
                    >
                        <NeonCard variant="glow" className="p-6 flex flex-col items-center justify-center text-center group h-full">
                            <stat.icon className="w-8 h-8 text-cyan-500/50 mb-3 group-hover:text-cyan-400 transition-colors" />
                            <Counter value={stat.value} suffix={stat.suffix} />
                            <span className="text-xs uppercase tracking-widest text-muted">
                                {stat.label}
                            </span>
                        </NeonCard>
                    </motion.div>
                ))}
            </StaggerContainer>
        </section>
    );
};
