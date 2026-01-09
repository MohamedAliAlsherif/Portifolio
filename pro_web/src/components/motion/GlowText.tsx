"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowTextProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

export function GlowText({ children, delay = 0, className = "" }: GlowTextProps) {
    return (
        <motion.span
            initial={{ opacity: 0.8, textShadow: "0 0 0px rgba(6,182,212,0)" }}
            whileInView={{
                opacity: 1,
                textShadow: [
                    "0 0 0px rgba(6,182,212,0)",
                    "0 0 10px rgba(6,182,212,0.5)",
                    "0 0 0px rgba(6,182,212,0)"
                ],
            }}
            viewport={{ once: true }}
            transition={{
                duration: 2,
                delay,
                ease: "easeInOut",
            }}
            className={className}
        >
            {children}
        </motion.span>
    );
}
