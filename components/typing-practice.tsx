"use client"

import { useState, useEffect, useRef, useCallback } from 'react';
import { DevOpsCommand, getRandomCommand, getCommandsByTool, getCommandsByDifficulty, devopsCommands, getAllTools } from '@/lib/devops-commands';
import { TypingEngine, compareStrings } from '@/lib/typing-engine';
import { getInitialStats, updateStats, Achievement } from '@/lib/gamification';
import { StatsDisplay } from './stats-display';
import { ToolSelector } from './tool-selector';
import { StatsOverlay } from './stats-overlay';
import { AchievementPopup } from './achievement-popup';
import { Terminal, RotateCcw, Zap } from 'lucide-react';

export function TypingPractice() {
    const [currentCommand, setCurrentCommand] = useState<DevOpsCommand>(getRandomCommand());
    const [userInput, setUserInput] = useState('');
    const [typingEngine] = useState(() => new TypingEngine());
    const [stats, setStats] = useState(typingEngine.getStats());
    const [isComplete, setIsComplete] = useState(false);
    const [selectedTools, setSelectedTools] = useState<string[]>([]);
    const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
    const [autoAdvance, setAutoAdvance] = useState(false);
    const [userStats, setUserStats] = useState(getInitialStats());
    const [currentAchievement, setCurrentAchievement] = useState<Achievement | null>(null);
    const [showCelebration, setShowCelebration] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    // Update stats every 100ms while typing
    useEffect(() => {
        if (!typingEngine.isStarted() || isComplete) return;

        const interval = setInterval(() => {
            setStats(typingEngine.getStats());
        }, 100);

        return () => clearInterval(interval);
    }, [typingEngine, isComplete]);

    // Focus input on mount
    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    // Auto-advance to next command when complete
    useEffect(() => {
        if (isComplete && autoAdvance) {
            const timer = setTimeout(() => {
                handleNewCommand();
            }, 1500); // Wait 1.5 seconds before advancing
            return () => clearTimeout(timer);
        }
    }, [isComplete, autoAdvance]);

    // Auto-focus input when new command loads
    useEffect(() => {
        // Focus after a short delay to ensure DOM is ready
        const timer = setTimeout(() => {
            inputRef.current?.focus();
        }, 100);
        return () => clearTimeout(timer);
    }, [currentCommand]);

    const getFilteredCommand = useCallback(() => {
        let commands = devopsCommands;

        // Filter by tools (multi-select)
        if (selectedTools.length > 0) {
            commands = commands.filter(cmd => selectedTools.includes(cmd.tool));
        }

        // Then filter by difficulty
        if (selectedDifficulty !== 'all') {
            commands = commands.filter(cmd => cmd.difficulty === selectedDifficulty);
        }

        // Fallback to random if no matches
        if (commands.length === 0) {
            return getRandomCommand();
        }

        return commands[Math.floor(Math.random() * commands.length)];
    }, [selectedTools, selectedDifficulty]);

    const handleNewCommand = useCallback(() => {
        const newCommand = getFilteredCommand();
        setCurrentCommand(newCommand);
        setUserInput('');
        setIsComplete(false);
        typingEngine.reset();
        setStats(typingEngine.getStats());
        inputRef.current?.focus();
    }, [getFilteredCommand, typingEngine]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        // Don't allow input if command is complete
        if (isComplete) {
            return;
        }

        // Don't allow input beyond command length
        if (value.length > currentCommand.command.length) {
            return;
        }

        // Start timer on first character
        if (value.length === 1 && !typingEngine.isStarted()) {
            typingEngine.start();
        }

        // Check each character
        if (value.length > userInput.length) {
            const newChar = value[value.length - 1];
            const expectedChar = currentCommand.command[value.length - 1];
            typingEngine.checkCharacter(expectedChar, newChar);
        }

        setUserInput(value);

        // Check if complete
        if (value === currentCommand.command) {
            setIsComplete(true);
            const finalStats = typingEngine.getStats();
            setStats(finalStats);

            // Update user stats and check for achievements
            const { stats: newUserStats, newAchievements } = updateStats(
                userStats,
                finalStats.wpm,
                finalStats.accuracy,
                currentCommand.tool,
                finalStats.accuracy === 100
            );

            setUserStats(newUserStats);

            // Show achievement popup if any unlocked
            if (newAchievements.length > 0) {
                setCurrentAchievement(newAchievements[0]);
                setShowCelebration(true);
            }
        }
    };

    const handleReset = () => {
        setUserInput('');
        setIsComplete(false);
        typingEngine.reset();
        setStats(typingEngine.getStats());
        inputRef.current?.focus();
    };

    // Keyboard shortcuts - Support both Ctrl (Windows/Linux) and Cmd (Mac)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
            const modKey = isMac ? e.metaKey : e.ctrlKey;

            // Cmd/Ctrl + R to reset
            if (modKey && e.key === 'r') {
                e.preventDefault();
                handleReset();
            }
            // Cmd/Ctrl + N for new command
            if (modKey && e.key === 'n') {
                e.preventDefault();
                handleNewCommand();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleNewCommand]);

    const { correct, currentIndex } = compareStrings(currentCommand.command, userInput);

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'easy': return 'text-green-400';
            case 'medium': return 'text-yellow-400';
            case 'hard': return 'text-red-400';
            default: return 'text-gray-400';
        }
    };

    const isMac = typeof navigator !== 'undefined' && navigator.platform.toUpperCase().indexOf('MAC') >= 0;
    const modKeyText = isMac ? 'Cmd' : 'Ctrl';

    return (
        <div className="w-full max-w-5xl mx-auto px-4">
            {/* Stats Overlay */}
            <StatsOverlay stats={userStats} />

            {/* Achievement Popup */}
            {showCelebration && currentAchievement && (
                <AchievementPopup
                    achievement={currentAchievement}
                    onClose={() => {
                        setShowCelebration(false);
                        setCurrentAchievement(null);
                    }}
                />
            )}

            {/* Header */}
            <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-3 mb-4">
                    <Terminal className="w-8 h-8 text-primary" />
                    <h1 className="text-4xl md:text-5xl font-bold gradient-text">
                        DevOps Typing Practice
                    </h1>
                </div>
                <p className="text-muted-foreground text-lg">
                    Master DevOps commands through practice • {getAllTools().length} tools • {devopsCommands.length} commands
                </p>
            </div>

            {/* Stats Display */}
            <StatsDisplay stats={stats} isActive={typingEngine.isStarted()} />

            {/* Tool and Difficulty Selectors */}
            <ToolSelector
                selectedTools={selectedTools}
                selectedDifficulty={selectedDifficulty}
                onToolsChange={setSelectedTools}
                onDifficultyChange={setSelectedDifficulty}
                onNewCommand={handleNewCommand}
            />

            {/* Auto-Advance Toggle */}
            <div className="flex justify-center mb-6">
                <button
                    onClick={() => setAutoAdvance(!autoAdvance)}
                    className={`glass rounded-xl px-6 py-3 flex items-center gap-3 transition-all ${autoAdvance
                        ? 'bg-primary/20 border-primary/30'
                        : 'hover:bg-white/5'
                        }`}
                >
                    <Zap className={`w-5 h-5 ${autoAdvance ? 'text-primary' : 'text-muted-foreground'}`} />
                    <span className={autoAdvance ? 'text-primary' : 'text-muted-foreground'}>
                        Auto-Advance {autoAdvance ? 'ON' : 'OFF'}
                    </span>
                </button>
            </div>

            {/* Command Info Card */}
            <div className="glass rounded-2xl p-6 mb-6">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary/20 text-primary">
                                {currentCommand.tool}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(currentCommand.difficulty)}`}>
                                {currentCommand.difficulty}
                            </span>
                        </div>
                        <p className="text-muted-foreground mb-3">{currentCommand.description}</p>

                        {/* Example Section */}
                        <div className="bg-black/20 rounded-lg p-3 border border-white/5">
                            <div className="text-xs text-muted-foreground mb-1">Example:</div>
                            <code className="text-sm text-green-400 font-mono">{currentCommand.example}</code>
                        </div>
                    </div>
                    <button
                        onClick={handleReset}
                        className="glass rounded-lg p-3 hover:bg-white/10 transition-smooth ml-4"
                        title="Reset (Ctrl+R)"
                    >
                        <RotateCcw className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Command Display */}
            <div className="glass rounded-2xl p-8 mb-6">
                <div className="command-text mb-6 min-h-[4rem] flex items-center">
                    {currentCommand.command.split('').map((char, index) => {
                        let className = 'char-untyped';

                        if (index < userInput.length) {
                            className = correct[index] ? 'char-correct' : 'char-incorrect';
                        } else if (index === currentIndex) {
                            className = 'char-current';
                        }

                        return (
                            <span key={index} className={className}>
                                {char === ' ' ? '\u00A0' : char}
                            </span>
                        );
                    })}
                </div>

                {/* Input Field */}
                <input
                    ref={inputRef}
                    type="text"
                    value={userInput}
                    onChange={handleInputChange}
                    className="w-full bg-background/50 border-2 border-primary/30 rounded-xl px-6 py-4 
                             text-lg focus:outline-none focus:border-primary transition-smooth
                             font-mono"
                    placeholder="Start typing the command..."
                    autoComplete="off"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck="false"
                    autoFocus
                />
            </div>

            {/* Completion Message */}
            {isComplete && (
                <div className="glass rounded-2xl p-6 mb-6 bg-green-500/10 border-green-500/30">
                    <div className="text-center">
                        <h3 className="text-2xl font-bold text-green-400 mb-2">
                            🎉 Perfect!
                        </h3>
                        <p className="text-muted-foreground mb-2">
                            {stats.wpm} WPM • {stats.accuracy}% accuracy • {stats.timeElapsed}s
                        </p>

                        {/* Streak indicator */}
                        {userStats.currentStreak > 1 && (
                            <p className="text-orange-400 font-medium mb-2">
                                🔥 {userStats.currentStreak} command streak!
                            </p>
                        )}

                        {/* New record indicators */}
                        <div className="flex justify-center gap-4 mb-4 text-sm">
                            {stats.wpm === userStats.bestWPM && stats.wpm > 0 && (
                                <span className="text-blue-400">⚡ New WPM record!</span>
                            )}
                            {stats.accuracy === userStats.bestAccuracy && stats.accuracy === 100 && (
                                <span className="text-green-400">🎯 Perfect accuracy!</span>
                            )}
                        </div>

                        {!autoAdvance && (
                            <button
                                onClick={handleNewCommand}
                                className="px-6 py-3 bg-primary hover:bg-primary/90 rounded-xl font-medium transition-smooth"
                            >
                                Next Command ({modKeyText}+N)
                            </button>
                        )}
                        {autoAdvance && (
                            <p className="text-sm text-muted-foreground">
                                Next command loading...
                            </p>
                        )}
                    </div>
                </div>
            )}

            {/* Keyboard Shortcuts Help */}
            <div className="text-center text-sm text-muted-foreground">
                Press <kbd className="px-2 py-1 bg-white/10 rounded">{modKeyText} + R</kbd> to reset •
                <kbd className="px-2 py-1 bg-white/10 rounded ml-2">{modKeyText} + N</kbd> for new command
            </div>
        </div>
    );
}
