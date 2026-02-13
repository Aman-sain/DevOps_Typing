"use client"

import { motion } from 'framer-motion';

interface ProgressBarProps {
    current: number;
    target: number;
    label: string;
    color?: string;
}

export function ProgressBar({ current, target, label, color = 'bg-primary' }: ProgressBarProps) {
    const percentage = Math.min((current / target) * 100, 100);

    return (
        <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">{label}</span>
                <span className="text-sm font-medium">
                    {current} / {target}
                </span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className={`h-full ${color} rounded-full`}
                />
            </div>
        </div>
    );
}
