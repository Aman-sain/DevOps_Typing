import { BackgroundPaths } from "@/components/ui/background-paths";
import { TypingPractice } from "@/components/typing-practice";

export default function Home() {
    return (
        <main className="relative min-h-screen">
            {/* Background Paths Animation */}
            <div className="fixed inset-0 z-0">
                <div className="absolute inset-0 bg-white dark:bg-neutral-950">
                    <div className="absolute inset-0">
                        {/* Animated background paths */}
                        <BackgroundPaths title="" />
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center py-8">
                <TypingPractice />
            </div>
        </main>
    );
}
