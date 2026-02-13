"use client"

import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Flame, Target, Zap, Award } from 'lucide-react';
import { UserStats } from '@/lib/gamification';

interface StatsOverlayProps {
    stats: UserStats;
}

export function StatsOverlay({ stats }: StatsOverlayProps) {
    return (
        <div className="fixed top-4 right-4 z-30 flex flex-col gap-3">
            {/* Streak Counter */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass rounded-xl px-4 py-3 flex items-center gap-3 bg-gradient-to-r from-orange-500/10 to-red-500/10 border-orange-500/20"
            >
                <Flame className="w-5 h-5 text-orange-400" />
                <div>
                    <div className="text-xs text-muted-foreground">Streak</div>
                    <div className="text-xl font-bold text-orange-400">
                        {stats.currentStreak}
                    </div>
                </div>
                {stats.bestStreak > 0 && (
                    <div className="ml-2 text-xs text-muted-foreground">
                        Best: {stats.bestStreak}
                    </div>
                )}
            </motion.div>

            {/* Total Commands */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="glass rounded-xl px-4 py-3 flex items-center gap-3"
            >
                <Trophy className="w-5 h-5 text-yellow-400" />
                <div>
                    <div className="text-xs text-muted-foreground">Total</div>
                    <div className="text-xl font-bold text-yellow-400">
                        {stats.totalCommands}
                    </div>
                </div>
            </motion.div>

            {/* Best WPM */}
            {stats.bestWPM > 0 && (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="glass rounded-xl px-4 py-3 flex items-center gap-3"
                >
                    <Zap className="w-5 h-5 text-blue-400" />
                    <div>
                        <div className="text-xs text-muted-foreground">Best WPM</div>
                        <div className="text-xl font-bold text-blue-400">
                            {stats.bestWPM}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Best Accuracy */}
            {stats.bestAccuracy > 0 && (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="glass rounded-xl px-4 py-3 flex items-center gap-3"
                >
                    <Target className="w-5 h-5 text-green-400" />
                    <div>
                        <div className="text-xs text-muted-foreground">Best Acc</div>
                        <div className="text-xl font-bold text-green-400">
                            {stats.bestAccuracy}%
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Achievements Count */}
            {stats.achievements.length > 0 && (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="glass rounded-xl px-4 py-3 flex items-center gap-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/20"
                >
                    <Award className="w-5 h-5 text-purple-400" />
                    <div>
                        <div className="text-xs text-muted-foreground">Badges</div>
                        <div className="text-xl font-bold text-purple-400">
                            {stats.achievements.length}
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
