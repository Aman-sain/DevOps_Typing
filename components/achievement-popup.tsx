"use client"

import { motion, AnimatePresence } from 'framer-motion';
import { Achievement } from '@/lib/gamification';
import { X } from 'lucide-react';

interface AchievementPopupProps {
    achievement: Achievement | null;
    onClose: () => void;
}

export function AchievementPopup({ achievement, onClose }: AchievementPopupProps) {
    if (!achievement) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ scale: 0, opacity: 0, y: -50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0, opacity: 0, y: -50 }}
                className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
            >
                <div className="glass rounded-2xl p-8 border-2 border-primary/30 bg-gradient-to-br from-primary/20 to-purple-500/20 backdrop-blur-xl shadow-2xl max-w-md">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-smooth"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="text-center">
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                            className="text-7xl mb-4"
                        >
                            {achievement.icon}
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-3xl font-bold mb-2 gradient-text"
                        >
                            Achievement Unlocked!
                        </motion.h2>

                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-2xl font-bold text-primary mb-2"
                        >
                            {achievement.title}
                        </motion.h3>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="text-muted-foreground mb-6"
                        >
                            {achievement.description}
                        </motion.p>

                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6 }}
                            onClick={onClose}
                            className="px-6 py-3 bg-primary hover:bg-primary/90 rounded-xl font-medium transition-smooth"
                        >
                            Continue
                        </motion.button>
                    </div>
                </div>

                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm -z-10"
                    onClick={onClose}
                />
            </motion.div>
        </AnimatePresence>
    );
}
