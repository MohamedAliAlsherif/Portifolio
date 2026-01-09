"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface StaggerContainerProps {
    children: ReactNode;
    delay?: number;
    staggerChildren?: number;
    className?: string;
    viewportMargin?: string;
}

export function StaggerContainer({
    children,
    delay = 0,
    staggerChildren = 0.1,
    className = "",
    viewportMargin = "-50px",
}: StaggerContainerProps) {
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                delayChildren: delay,
                staggerChildren,
            },
        },
    };

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: viewportMargin }}
            variants={containerVariants}
            className={className}
        >
            {children}
        </motion.div>
    );
}
