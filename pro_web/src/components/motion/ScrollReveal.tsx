"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

type AnimationMode = "fade-up" | "fade-in" | "scan-right" | "blur-in" | "scale-up";

interface ScrollRevealProps {
    children: ReactNode;
    mode?: AnimationMode;
    delay?: number;
    duration?: number;
    className?: string;
    viewportMargin?: string;
}

export function ScrollReveal({
    children,
    mode = "fade-up",
    delay = 0,
    duration = 0.6,
    className = "",
    viewportMargin = "-50px",
}: ScrollRevealProps) {
    const shouldReduceMotion = useReducedMotion();

    const variants = {
        "fade-up": {
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
        },
        "fade-in": {
            hidden: { opacity: 0 },
            visible: { opacity: 1 },
        },
        "scan-right": {
            hidden: { opacity: 0, x: -20, clipPath: "inset(0 100% 0 0)" },
            visible: { opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)" },
        },
        "blur-in": {
            hidden: { opacity: 0, filter: "blur(10px)" },
            visible: { opacity: 1, filter: "blur(0px)" },
        },
        "scale-up": {
            hidden: { opacity: 0, scale: 0.95 },
            visible: { opacity: 1, scale: 1 },
        },
    };

    // If reduced motion is enabled, fallback to a simple fade-in
    const activeVariants = shouldReduceMotion
        ? {
            hidden: { opacity: 0 },
            visible: { opacity: 1 },
        }
        : variants[mode];

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: viewportMargin }}
            transition={{ duration, delay, ease: "easeOut" }}
            variants={activeVariants}
            className={className}
        >
            {children}
        </motion.div>
    );
}
