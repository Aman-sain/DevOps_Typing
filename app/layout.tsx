import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-jetbrains-mono"
});

export const metadata: Metadata = {
    title: "DevOps Typing Practice | Master DevOps Commands",
    description: "Practice typing DevOps commands from 30+ tools including Kubernetes, Docker, Git, Terraform, AWS CLI, and more. Improve your speed and accuracy.",
    keywords: "devops, typing practice, kubernetes, docker, git, terraform, aws, cli commands",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
