export interface TypingStats {
    wpm: number;
    accuracy: number;
    timeElapsed: number;
    correctChars: number;
    incorrectChars: number;
    totalChars: number;
}

export class TypingEngine {
    private startTime: number | null = null;
    private correctChars = 0;
    private incorrectChars = 0;
    private totalChars = 0;

    start() {
        this.startTime = Date.now();
        this.correctChars = 0;
        this.incorrectChars = 0;
        this.totalChars = 0;
    }

    reset() {
        this.startTime = null;
        this.correctChars = 0;
        this.incorrectChars = 0;
        this.totalChars = 0;
    }

    checkCharacter(expected: string, typed: string): boolean {
        this.totalChars++;
        const isCorrect = expected === typed;

        if (isCorrect) {
            this.correctChars++;
        } else {
            this.incorrectChars++;
        }

        return isCorrect;
    }

    getStats(): TypingStats {
        const timeElapsed = this.startTime ? (Date.now() - this.startTime) / 1000 : 0;
        const minutes = timeElapsed / 60;

        // Calculate WPM (assuming average word length of 5 characters)
        const words = this.correctChars / 5;
        const wpm = minutes > 0 ? Math.round(words / minutes) : 0;

        // Calculate accuracy
        const accuracy = this.totalChars > 0
            ? Math.round((this.correctChars / this.totalChars) * 100)
            : 100;

        return {
            wpm,
            accuracy,
            timeElapsed: Math.round(timeElapsed),
            correctChars: this.correctChars,
            incorrectChars: this.incorrectChars,
            totalChars: this.totalChars,
        };
    }

    isStarted(): boolean {
        return this.startTime !== null;
    }
}

export function compareStrings(target: string, input: string): {
    correct: boolean[];
    currentIndex: number;
} {
    const correct: boolean[] = [];

    for (let i = 0; i < target.length; i++) {
        if (i < input.length) {
            correct.push(target[i] === input[i]);
        } else {
            correct.push(false);
        }
    }

    return {
        correct,
        currentIndex: input.length,
    };
}
