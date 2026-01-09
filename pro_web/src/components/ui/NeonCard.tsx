import { cn } from '@/lib/utils';
import React from 'react';

interface NeonCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    variant?: 'default' | 'glow';
}

export const NeonCard = ({ children, className, variant = 'default', ...props }: NeonCardProps) => {
    return (
        <div
            className={cn(
                "relative overflow-hidden rounded-xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm transition-all duration-300",
                variant === 'glow' && "hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(0,229,255,0.1)]",
                className
            )}
            {...props}
        >
            {/* Corner Accents */}
            <div className="absolute top-0 right-0 h-4 w-4 border-t border-r border-cyan-500/30 rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-cyan-500/30 rounded-bl-lg" />

            {children}
        </div>
    );
};
