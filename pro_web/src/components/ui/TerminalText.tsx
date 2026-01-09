"use client";
import React, { useEffect, useState } from 'react';

interface TerminalTextProps {
    text: string;
    speed?: number;
    className?: string;
    onComplete?: () => void;
}

export const TerminalText = ({ text, speed = 30, className, onComplete }: TerminalTextProps) => {
    const [displayedText, setDisplayedText] = useState('');

    useEffect(() => {
        let i = 0;
        const intervalId = setInterval(() => {
            setDisplayedText((prev) => text.slice(0, i + 1));
            i++;
            if (i > text.length) {
                clearInterval(intervalId);
                onComplete?.();
            }
        }, speed);

        return () => clearInterval(intervalId);
    }, [text, speed, onComplete]);

    return (
        <span className={className}>
            {displayedText}
            <span className="animate-pulse text-cyan-500">_</span>
        </span>
    );
};
