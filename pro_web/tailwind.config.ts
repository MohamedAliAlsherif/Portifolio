import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0A0F1E",
                foreground: "#E5E7EB", // Primary text
                muted: "#9CA3AF", // Secondary text
                cyan: {
                    400: "#22d3ee",
                    500: "#00E5FF", // Primary Accent (Arc Reactor)
                    900: "#164e63",
                },
                red: {
                    500: "#FF4C4C", // Secondary Alert
                }
            },
            fontFamily: {
                header: ["var(--font-space-grotesk)", "sans-serif"],
                mono: ["var(--font-space-grotesk)", "monospace"], // Using Space for "tech" feel
                sans: ["var(--font-inter)", "sans-serif"],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
            },
            animation: {
                "spin-slow": "spin 3s linear infinite",
                "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                "typing": "typing 3.5s steps(40, end), blink .75s step-end infinite",
                "glitch": "glitch 1s linear infinite",
                "scanline": "scanline 8s linear infinite",
            },
            keyframes: {
                typing: {
                    "0%": { width: "0" },
                    "100%": { width: "100%" },
                },
                blink: {
                    "50%": { borderColor: "transparent" },
                },
                glitch: {
                    "2%, 64%": { transform: "translate(2px,0) skew(0deg)" },
                    "4%, 60%": { transform: "translate(-2px,0) skew(0deg)" },
                    "62%": { transform: "translate(0,0) skew(5deg)" },
                },
                scanline: {
                    "0%": { top: "0%" },
                    "100%": { top: "100%" },
                }
            },
        },
    },
    plugins: [],
};
export default config;
