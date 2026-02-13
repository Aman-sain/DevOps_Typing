export interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: string;
    requirement: number;
    type: 'streak' | 'total' | 'speed' | 'accuracy' | 'tools';
    unlocked: boolean;
}

export const achievements: Achievement[] = [
    // Streak Achievements
    { id: 'streak_5', title: 'Getting Started', description: 'Complete 5 commands in a row', icon: '🔥', requirement: 5, type: 'streak', unlocked: false },
    { id: 'streak_10', title: 'On Fire', description: 'Complete 10 commands in a row', icon: '🔥🔥', requirement: 10, type: 'streak', unlocked: false },
    { id: 'streak_25', title: 'Unstoppable', description: 'Complete 25 commands in a row', icon: '⚡', requirement: 25, type: 'streak', unlocked: false },
    { id: 'streak_50', title: 'Legend', description: 'Complete 50 commands in a row', icon: '👑', requirement: 50, type: 'streak', unlocked: false },
    { id: 'streak_100', title: 'DevOps Master', description: 'Complete 100 commands in a row', icon: '🏆', requirement: 100, type: 'streak', unlocked: false },

    // Total Commands
    { id: 'total_10', title: 'First Steps', description: 'Complete 10 total commands', icon: '🎯', requirement: 10, type: 'total', unlocked: false },
    { id: 'total_50', title: 'Dedicated', description: 'Complete 50 total commands', icon: '💪', requirement: 50, type: 'total', unlocked: false },
    { id: 'total_100', title: 'Committed', description: 'Complete 100 total commands', icon: '🌟', requirement: 100, type: 'total', unlocked: false },
    { id: 'total_500', title: 'Expert', description: 'Complete 500 total commands', icon: '🎖️', requirement: 500, type: 'total', unlocked: false },
    { id: 'total_1000', title: 'DevOps Guru', description: 'Complete 1000 total commands', icon: '🥇', requirement: 1000, type: 'total', unlocked: false },

    // Speed Achievements
    { id: 'speed_60', title: 'Speed Demon', description: 'Reach 60 WPM', icon: '⚡', requirement: 60, type: 'speed', unlocked: false },
    { id: 'speed_80', title: 'Lightning Fast', description: 'Reach 80 WPM', icon: '⚡⚡', requirement: 80, type: 'speed', unlocked: false },
    { id: 'speed_100', title: 'Supersonic', description: 'Reach 100 WPM', icon: '🚀', requirement: 100, type: 'speed', unlocked: false },

    // Accuracy Achievements
    { id: 'accuracy_95', title: 'Precise', description: 'Reach 95% accuracy', icon: '🎯', requirement: 95, type: 'accuracy', unlocked: false },
    { id: 'accuracy_98', title: 'Perfectionist', description: 'Reach 98% accuracy', icon: '💎', requirement: 98, type: 'accuracy', unlocked: false },
    { id: 'accuracy_100', title: 'Flawless', description: 'Complete with 100% accuracy', icon: '✨', requirement: 100, type: 'accuracy', unlocked: false },

    // Tool Mastery
    { id: 'tools_5', title: 'Versatile', description: 'Practice 5 different tools', icon: '🛠️', requirement: 5, type: 'tools', unlocked: false },
    { id: 'tools_10', title: 'Multi-talented', description: 'Practice 10 different tools', icon: '🎨', requirement: 10, type: 'tools', unlocked: false },
    { id: 'tools_20', title: 'Jack of All Trades', description: 'Practice 20 different tools', icon: '🌈', requirement: 20, type: 'tools', unlocked: false },
    { id: 'tools_31', title: 'Complete Mastery', description: 'Practice all 31 tools', icon: '🎓', requirement: 31, type: 'tools', unlocked: false },
];

export interface UserStats {
    totalCommands: number;
    currentStreak: number;
    bestStreak: number;
    bestWPM: number;
    bestAccuracy: number;
    toolsPracticed: Set<string>;
    commandsToday: number;
    lastPlayedDate: string;
    achievements: string[]; // IDs of unlocked achievements
}

export function getInitialStats(): UserStats {
    if (typeof window === 'undefined') {
        return {
            totalCommands: 0,
            currentStreak: 0,
            bestStreak: 0,
            bestWPM: 0,
            bestAccuracy: 0,
            toolsPracticed: new Set(),
            commandsToday: 0,
            lastPlayedDate: new Date().toDateString(),
            achievements: [],
        };
    }

    const saved = localStorage.getItem('devops-typing-stats');
    if (saved) {
        const parsed = JSON.parse(saved);
        return {
            ...parsed,
            toolsPracticed: new Set(parsed.toolsPracticed || []),
        };
    }

    return {
        totalCommands: 0,
        currentStreak: 0,
        bestStreak: 0,
        bestWPM: 0,
        bestAccuracy: 0,
        toolsPracticed: new Set(),
        commandsToday: 0,
        lastPlayedDate: new Date().toDateString(),
        achievements: [],
    };
}

export function saveStats(stats: UserStats) {
    if (typeof window === 'undefined') return;

    const toSave = {
        ...stats,
        toolsPracticed: Array.from(stats.toolsPracticed),
    };
    localStorage.setItem('devops-typing-stats', JSON.stringify(toSave));
}

export function checkAchievements(stats: UserStats): Achievement[] {
    const newlyUnlocked: Achievement[] = [];

    achievements.forEach(achievement => {
        if (stats.achievements.includes(achievement.id)) return;

        let unlocked = false;

        switch (achievement.type) {
            case 'streak':
                unlocked = stats.currentStreak >= achievement.requirement;
                break;
            case 'total':
                unlocked = stats.totalCommands >= achievement.requirement;
                break;
            case 'speed':
                unlocked = stats.bestWPM >= achievement.requirement;
                break;
            case 'accuracy':
                unlocked = stats.bestAccuracy >= achievement.requirement;
                break;
            case 'tools':
                unlocked = stats.toolsPracticed.size >= achievement.requirement;
                break;
        }

        if (unlocked) {
            newlyUnlocked.push(achievement);
            stats.achievements.push(achievement.id);
        }
    });

    return newlyUnlocked;
}

export function updateStats(
    stats: UserStats,
    wpm: number,
    accuracy: number,
    tool: string,
    success: boolean
): { stats: UserStats; newAchievements: Achievement[] } {
    const today = new Date().toDateString();

    // Reset daily counter if new day
    if (stats.lastPlayedDate !== today) {
        stats.commandsToday = 0;
        stats.lastPlayedDate = today;
    }

    // Update stats
    stats.totalCommands++;
    stats.commandsToday++;
    stats.toolsPracticed.add(tool);

    if (success) {
        stats.currentStreak++;
        stats.bestStreak = Math.max(stats.bestStreak, stats.currentStreak);
    } else {
        stats.currentStreak = 0;
    }

    stats.bestWPM = Math.max(stats.bestWPM, wpm);
    stats.bestAccuracy = Math.max(stats.bestAccuracy, accuracy);

    // Check for new achievements
    const newAchievements = checkAchievements(stats);

    // Save to localStorage
    saveStats(stats);

    return { stats, newAchievements };
}
