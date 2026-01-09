"use client";

import { motion } from "framer-motion";

interface AnimatedScanLineProps {
    direction?: "horizontal" | "vertical";
    className?: string;
    color?: string;
    delay?: number;
    duration?: number;
    origin?: "left" | "right" | "top" | "bottom" | "center";
}

export function AnimatedScanLine({
    direction = "horizontal",
    className = "",
    color = "bg-cyan-500/50", // default cyan glow
    delay = 0,
    duration = 1.0,
    origin = "left",
}: AnimatedScanLineProps) {
    const isHorizontal = direction === "horizontal";

    const getOrigin = () => {
        switch (origin) {
            case "left": return "0% 50%";
            case "right": return "100% 50%";
            case "top": return "50% 0%";
            case "bottom": return "50% 100%";
            case "center": return "50% 50%";
            default: return "0% 50%";
        }
    };

    const variants = {
        hidden: {
            scaleX: isHorizontal ? 0 : 1,
            scaleY: isHorizontal ? 1 : 0,
            opacity: 0
        },
        visible: {
            scaleX: 1,
            scaleY: 1,
            opacity: 1,
            transition: {
                duration,
                delay,
                ease: [0.22, 1, 0.36, 1] as [number, number, number, number] // Custom easeOutQuint-ish
            }
        },
    };

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={variants}
            style={{ transformOrigin: getOrigin() }}
            className={`${isHorizontal ? "h-[1px] w-full" : "w-[1px] h-full"} ${color} ${className}`}
        />
    );
}
