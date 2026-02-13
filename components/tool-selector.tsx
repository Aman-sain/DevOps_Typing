"use client"

import { useState, useRef, useEffect } from 'react';
import { getAllTools, getToolsWithCounts } from '@/lib/devops-commands';
import { Filter, ChevronDown, X, Check } from 'lucide-react';

interface ToolSelectorProps {
    selectedTools: string[];
    selectedDifficulty: 'all' | 'easy' | 'medium' | 'hard';
    onToolsChange: (tools: string[]) => void;
    onDifficultyChange: (difficulty: 'all' | 'easy' | 'medium' | 'hard') => void;
    onNewCommand: () => void;
}

export function ToolSelector({
    selectedTools,
    selectedDifficulty,
    onToolsChange,
    onDifficultyChange,
    onNewCommand,
}: ToolSelectorProps) {
    const [showToolDropdown, setShowToolDropdown] = useState(false);
    const [showDifficultyDropdown, setShowDifficultyDropdown] = useState(false);
    const toolDropdownRef = useRef<HTMLDivElement>(null);
    const diffDropdownRef = useRef<HTMLDivElement>(null);

    const allTools = getAllTools();
    const toolsWithCounts = getToolsWithCounts();
    const difficulties: Array<'all' | 'easy' | 'medium' | 'hard'> = ['all', 'easy', 'medium', 'hard'];

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (toolDropdownRef.current && !toolDropdownRef.current.contains(event.target as Node)) {
                setShowToolDropdown(false);
            }
            if (diffDropdownRef.current && !diffDropdownRef.current.contains(event.target as Node)) {
                setShowDifficultyDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleTool = (tool: string) => {
        if (selectedTools.includes(tool)) {
            // Remove tool
            onToolsChange(selectedTools.filter(t => t !== tool));
        } else {
            // Add tool
            onToolsChange([...selectedTools, tool]);
        }
    };

    const clearAllTools = () => {
        onToolsChange([]);
    };

    const selectAllTools = () => {
        onToolsChange([...allTools]);
    };

    const getDisplayText = () => {
        if (selectedTools.length === 0) {
            return 'All Tools';
        } else if (selectedTools.length === 1) {
            return selectedTools[0];
        } else if (selectedTools.length === allTools.length) {
            return 'All Tools';
        } else {
            return `${selectedTools.length} tools selected`;
        }
    };

    return (
        <div className="flex flex-wrap items-center gap-4 mb-6">
            <div className="flex items-center gap-2 text-muted-foreground">
                <Filter className="w-4 h-4" />
                <span className="text-sm font-medium">Filter:</span>
            </div>

            {/* Multi-Select Tool Selector */}
            <div className="relative" ref={toolDropdownRef}>
                <button
                    onClick={() => setShowToolDropdown(!showToolDropdown)}
                    className="glass px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-white/10 transition-smooth min-w-[180px]"
                >
                    <span className="text-sm flex-1 text-left">{getDisplayText()}</span>
                    <ChevronDown className="w-4 h-4" />
                </button>

                {showToolDropdown && (
                    <div className="absolute top-full mt-2 glass rounded-lg overflow-hidden z-20 w-64 max-h-96 overflow-y-auto">
                        {/* Select All / Clear All */}
                        <div className="flex items-center gap-2 p-2 border-b border-white/10">
                            <button
                                onClick={selectAllTools}
                                className="flex-1 px-3 py-1.5 text-xs bg-primary/20 hover:bg-primary/30 rounded transition-smooth"
                            >
                                Select All
                            </button>
                            <button
                                onClick={clearAllTools}
                                className="flex-1 px-3 py-1.5 text-xs bg-white/5 hover:bg-white/10 rounded transition-smooth"
                            >
                                Clear All
                            </button>
                        </div>

                        {/* Tool List */}
                        {toolsWithCounts.map(({ tool, count }) => {
                            const isSelected = selectedTools.includes(tool);
                            return (
                                <button
                                    key={tool}
                                    onClick={() => toggleTool(tool)}
                                    className={`w-full px-4 py-2.5 text-left text-sm hover:bg-white/10 transition-smooth flex items-center justify-between ${isSelected ? 'bg-white/5' : ''
                                        }`}
                                >
                                    <div className="flex items-center gap-2 flex-1">
                                        <span className={isSelected ? 'text-primary font-medium' : ''}>
                                            {tool}
                                        </span>
                                        <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-muted-foreground">
                                            {count}
                                        </span>
                                    </div>
                                    {isSelected && (
                                        <Check className="w-4 h-4 text-primary" />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Selected Tools Tags */}
            {selectedTools.length > 0 && selectedTools.length < allTools.length && (
                <div className="flex flex-wrap gap-2">
                    {selectedTools.map((tool) => {
                        const toolData = toolsWithCounts.find(t => t.tool === tool);
                        return (
                            <div
                                key={tool}
                                className="glass px-3 py-1 rounded-full text-xs flex items-center gap-2 bg-primary/10 border-primary/20"
                            >
                                <span className="text-primary">{tool}</span>
                                {toolData && (
                                    <span className="text-xs px-1.5 py-0.5 rounded-full bg-primary/20 text-primary">
                                        {toolData.count}
                                    </span>
                                )}
                                <button
                                    onClick={() => toggleTool(tool)}
                                    className="hover:text-red-400 transition-smooth"
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Difficulty Selector */}
            <div className="relative" ref={diffDropdownRef}>
                <button
                    onClick={() => setShowDifficultyDropdown(!showDifficultyDropdown)}
                    className="glass px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-white/10 transition-smooth"
                >
                    <span className="text-sm capitalize">{selectedDifficulty}</span>
                    <ChevronDown className="w-4 h-4" />
                </button>

                {showDifficultyDropdown && (
                    <div className="absolute top-full mt-2 glass rounded-lg overflow-hidden z-20">
                        {difficulties.map((diff) => (
                            <button
                                key={diff}
                                onClick={() => {
                                    onDifficultyChange(diff);
                                    setShowDifficultyDropdown(false);
                                }}
                                className={`w-full px-4 py-2 text-left text-sm hover:bg-white/10 transition-smooth capitalize ${selectedDifficulty === diff ? 'bg-white/10 text-primary' : ''
                                    }`}
                            >
                                {diff}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* New Command Button */}
            <button
                onClick={onNewCommand}
                className="ml-auto px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-smooth font-medium"
            >
                New Command
            </button>
        </div>
    );
}
