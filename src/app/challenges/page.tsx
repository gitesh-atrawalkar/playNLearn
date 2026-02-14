"use client";

import Link from "next/link";
import { Pickaxe, ShieldAlert, Trophy, Timer, Fingerprint } from "lucide-react";

const challenges = [
    {
        id: "nonce-miner",
        title: "The Nonce Miner",
        description: "Race against the clock to solve the Proof of Work puzzle. Can you find the golden nonce?",
        icon: <Pickaxe className="w-8 h-8 text-yellow-500" />,
        href: "/challenges/nonce-miner",
        difficulty: "Hard",
        tags: ["Mining", "Hashing", "POW"],
        color: "from-yellow-500/20 to-orange-500/20"
    },
    {
        id: "phishing",
        title: "Phishing Detector",
        description: "Test your security skills. Identify malicious transactions before you sign them.",
        icon: <ShieldAlert className="w-8 h-8 text-red-500" />,
        href: "/challenges/phishing",
        difficulty: "Medium",
        tags: ["Security", "Wallets", "Safety"],
        color: "from-red-500/20 to-pink-500/20"
    }
];

export default function ChallengesPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <header className="mb-12 text-center">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
                    Gamified Challenges
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Put your knowledge to the test. Earn virtual badges and prove your mastery.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {challenges.map((challenge) => (
                    <Link key={challenge.id} href={challenge.href} className="group relative overflow-hidden bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-zinc-700 transition-all hover:-translate-y-1">

                        {/* Background Gradient */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${challenge.color} opacity-10 group-hover:opacity-20 transition-opacity`} />

                        <div className="p-8 relative z-10">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-4 bg-zinc-950 rounded-xl shadow-xl group-hover:scale-110 transition-transform duration-500">
                                    {challenge.icon}
                                </div>
                                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold uppercase tracking-wider text-gray-400">
                                    {challenge.difficulty}
                                </span>
                            </div>

                            <h2 className="text-2xl font-bold mb-3">{challenge.title}</h2>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                {challenge.description}
                            </p>

                            <div className="flex gap-2">
                                {challenge.tags.map(tag => (
                                    <span key={tag} className="text-xs font-mono text-gray-500 bg-black/30 px-2 py-1 rounded">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
