import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    className?: string;
}

export const SectionHeader = ({ title, subtitle, className }: SectionHeaderProps) => {
    return (
        <div className={cn("mb-12 flex flex-col gap-2", className)}>
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3"
            >
                <div className="h-[2px] w-8 bg-cyan-500" />
                <h2 className="text-3xl md:text-4xl font-header font-bold uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-600">
                    {title}
                </h2>
            </motion.div>
            {subtitle && (
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="pl-11 text-muted font-mono text-sm tracking-wide"
                >
          {/* {subtitle} */}
                </motion.p>
            )}
        </div>
    );
};
