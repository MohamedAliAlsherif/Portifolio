"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export const HolographicPortrait = () => {
    return (
        <div className="relative w-full max-w-sm mx-auto">
            {/* Floating Geometric Decorations */}
            <motion.div
                animate={{
                    y: [0, -10, 0],
                    rotate: [0, 5, 0],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute -top-4 -left-4 w-8 h-8 border-2 border-cyan-500/30 rotate-45"
            />
            <motion.div
                animate={{
                    y: [0, 10, 0],
                    rotate: [0, -5, 0],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute -bottom-4 -right-4 w-6 h-6 border-2 border-cyan-500/30"
            />

            {/* Main Hexagonal Container */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="relative group"
                style={{ perspective: "1000px" }}
            >
                {/* Outer Glow Ring */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />

                {/* Hexagonal Frame */}
                <div className="relative overflow-hidden rounded-3xl border-2 border-cyan-500/50 bg-slate-900/50 backdrop-blur-sm p-1 group-hover:border-cyan-400 transition-all duration-300">
                    {/* Animated Corner Accents */}
                    <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-cyan-500 rounded-tl-3xl" />
                    <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-cyan-500 rounded-tr-3xl" />
                    <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-cyan-500 rounded-bl-3xl" />
                    <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-cyan-500 rounded-br-3xl" />

                    {/* Image Container with Hexagonal Clip */}
                    <div className="relative aspect-square overflow-hidden rounded-3xl">
                        <Image
                            src="/profile_pic.jpeg"
                            alt="Mohamed Ali Alsherif"
                            width={400}
                            height={400}
                            className="object-cover w-full h-full grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
                            priority
                        />

                        {/* Holographic Scan Line Effect */}
                        <motion.div
                            animate={{
                                top: ["-100%", "200%"],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "linear",
                                repeatDelay: 2,
                            }}
                            className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent blur-sm"
                        />

                        {/* Overlay Grid Pattern */}
                        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />

                        {/* Cyan Tint Overlay on Hover */}
                        <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/10 transition-all duration-500" />
                    </div>

                    {/* Bottom Info Bar */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 via-slate-900/90 to-transparent p-4 backdrop-blur-sm">
                        <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-cyan-400">ID: MA_ALSHERIF</span>
                            <span className="text-green-400 flex items-center gap-1">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                ACTIVE
                            </span>
                        </div>
                    </div>
                </div>

                {/* Pulsing Border Glow */}
                <motion.div
                    animate={{
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute inset-0 rounded-3xl border border-cyan-500/30 pointer-events-none"
                />
            </motion.div>

            {/* Status Text Below */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-6 text-center"
            >
                <p className="text-sm font-mono text-cyan-500/70 uppercase tracking-widest">
                    System Architect
                </p>
                <p className="text-xs font-mono text-slate-500 mt-1">
                    Abu Dhabi, UAE
                </p>
            </motion.div>
        </div>
    );
};
