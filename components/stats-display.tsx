"use client"

import { useEffect, useState } from 'react';
import { TypingStats } from '@/lib/typing-engine';
import { Activity, Target, Clock, Zap } from 'lucide-react';

interface StatsDisplayProps {
    stats: TypingStats;
    isActive: boolean;
}

export function StatsDisplay({ stats, isActive }: StatsDisplayProps) {
    const [displayStats, setDisplayStats] = useState(stats);

    useEffect(() => {
        setDisplayStats(stats);
    }, [stats]);

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatCard
                icon={<Zap className="w-5 h-5" />}
                label="WPM"
                value={displayStats.wpm}
                color="text-blue-400"
                isActive={isActive}
            />
            <StatCard
                icon={<Target className="w-5 h-5" />}
                label="Accuracy"
                value={`${displayStats.accuracy}%`}
                color="text-green-400"
                isActive={isActive}
            />
            <StatCard
                icon={<Clock className="w-5 h-5" />}
                label="Time"
                value={`${displayStats.timeElapsed}s`}
                color="text-purple-400"
                isActive={isActive}
            />
            <StatCard
                icon={<Activity className="w-5 h-5" />}
                label="Characters"
                value={`${displayStats.correctChars}/${displayStats.totalChars}`}
                color="text-orange-400"
                isActive={isActive}
            />
        </div>
    );
}

interface StatCardProps {
    icon: React.ReactNode;
    label: string;
    value: string | number;
    color: string;
    isActive: boolean;
}

function StatCard({ icon, label, value, color, isActive }: StatCardProps) {
    return (
        <div className={`glass rounded-xl p-4 transition-smooth ${isActive ? 'opacity-100' : 'opacity-70'}`}>
            <div className="flex items-center gap-2 mb-2">
                <div className={color}>{icon}</div>
                <span className="text-sm text-muted-foreground">{label}</span>
            </div>
            <div className={`text-2xl font-bold ${color}`}>
                {value}
            </div>
        </div>
    );
}
