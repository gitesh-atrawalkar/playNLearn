"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, CheckCircle, XCircle, AlertTriangle, ExternalLink, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

type Scenario = {
    id: number;
    title: string;
    source: string;
    action: string;
    details: string;
    isSafe: boolean;
    explanation: string;
    redFlags?: string[];
};

const scenarios: Scenario[] = [
    {
        id: 1,
        title: "Claim Airdrop",
        source: "opensea-support-help.com",
        action: "SetApprovalForAll",
        details: "Allow spender to manage all your NFTs?",
        isSafe: false,
        explanation: "Domain is fake (opensea-support-help.com). 'SetApprovalForAll' is dangerous.",
        redFlags: ["Suspicious Domain", "High Risk Permission"]
    },
    {
        id: 2,
        title: "Uniswap Swap",
        source: "app.uniswap.org",
        action: "Swap ETH for USDC",
        details: "Exact Output: 100 USDC",
        isSafe: true,
        explanation: "Official domain. Standard swap interaction.",
    },
    {
        id: 3,
        title: "Wallet Security Update",
        source: "metamask.io.secure-login.net",
        action: "Sign Message",
        details: "Please sign to verify ownership to prevent account closure.",
        isSafe: false,
        explanation: "Phishing domain. Wallets never ask you to sign to 'prevent closure'.",
        redFlags: ["Subdomain Trick", "Urgency/Threat"]
    },
    {
        id: 4,
        title: "Mint NFT",
        source: "bored-ape-yacht-club.official-mint.xyz",
        action: "Mint(1)",
        details: "Price: 0.00 ETH",
        isSafe: false,
        explanation: "Fake domain mimicking a popular project. 'Free mints' are often wallet drainers.",
        redFlags: ["Typosquatting", "Too Good To Be True"]
    },
    {
        id: 5,
        title: "Revoke Allowances",
        source: "revoke.cash",
        action: "Revoke Approval",
        details: "Revoking access for 0xBad...Actor",
        isSafe: true,
        explanation: "Legitimate security tool action.",
    }
];

export function PhishingChallenge() {
    const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [gameState, setGameState] = useState<"playing" | "result">("playing");
    const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);

    const currentScenario = scenarios[currentScenarioIndex];

    const handleDecision = (decisionSafe: boolean) => {
        const isCorrect = decisionSafe === currentScenario.isSafe;
        if (isCorrect) setScore(prev => prev + 1);

        setFeedback(isCorrect ? "correct" : "incorrect");

        setTimeout(() => {
            setFeedback(null);
            if (currentScenarioIndex < scenarios.length - 1) {
                setCurrentScenarioIndex(prev => prev + 1);
            } else {
                setGameState("result");
            }
        }, 2000);
    };

    const restart = () => {
        setScore(0);
        setCurrentScenarioIndex(0);
        setGameState("playing");
    };

    if (gameState === "result") {
        return (
            <div className="text-center space-y-6 bg-zinc-900 border border-zinc-800 rounded-xl p-8 max-w-lg mx-auto">
                <h2 className="text-3xl font-bold">Training Complete</h2>
                <div className="text-6xl mb-4">{score === 5 ? "🛡️" : score >= 3 ? "⚠️" : "💀"}</div>
                <div className="text-xl">
                    You scored <span className="text-blue-400 font-bold">{score} / {scenarios.length}</span>
                </div>
                <p className="text-gray-400">
                    {score === 5 ? "You're a security expert! Nothing gets past you." :
                        score >= 3 ? "Not bad, but stay vigilant. Scammers are clever." :
                            "Be careful out there! Your wallet would have been drained."}
                </p>
                <button onClick={restart} className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold">
                    Try Again
                </button>
            </div>
        )
    }

    return (
        <div className="max-w-md mx-auto relative">

            {/* Progress */}
            <div className="flex gap-1 mb-4">
                {scenarios.map((_, i) => (
                    <div key={i} className={cn(
                        "h-1 flex-1 rounded-full transition-colors",
                        i < currentScenarioIndex ? "bg-blue-500" :
                            i === currentScenarioIndex ? "bg-white" : "bg-zinc-800"
                    )} />
                ))}
            </div>

            {/* Card Stack Effect */}
            <div className="relative">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentScenario.id}
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -20, opacity: 0 }}
                        className={cn(
                            "bg-white text-black rounded-2xl overflow-hidden shadow-2xl relative transition-transform",
                            feedback === "correct" && "scale-95 opacity-50 ring-4 ring-green-500",
                            feedback === "incorrect" && "scale-95 opacity-50 ring-4 ring-red-500"
                        )}
                    >
                        {/* Feedback Overlay */}
                        {feedback && (
                            <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/80 backdrop-blur-sm">
                                <div className="text-center">
                                    {feedback === "correct" ? (
                                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-2" />
                                    ) : (
                                        <XCircle className="w-16 h-16 text-red-500 mx-auto mb-2" />
                                    )}
                                    <h3 className={cn("text-2xl font-bold mb-2", feedback === "correct" ? "text-green-500" : "text-red-500")}>
                                        {feedback === "correct" ? "Correct!" : "Wrong!"}
                                    </h3>
                                    <p className="text-white px-8">{currentScenario.explanation}</p>
                                </div>
                            </div>
                        )}

                        {/* Browser Bar */}
                        <div className="bg-gray-100 border-b border-gray-200 p-3 flex items-center gap-2 text-xs text-gray-500">
                            <div className="flex gap-1">
                                <div className="w-2 h-2 rounded-full bg-red-400"></div>
                                <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                            </div>
                            <div className="flex-1 bg-white rounded px-2 py-1 text-center truncate flex items-center justify-center gap-1">
                                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                                {currentScenario.source}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 space-y-6">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">
                                    🤖
                                </div>
                                <h3 className="text-xl font-bold mb-1">{currentScenario.title}</h3>
                                <p className="text-sm text-gray-500">{currentScenario.source}</p>
                            </div>

                            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                                <label className="text-xs text-gray-400 uppercase font-bold block mb-2">Request</label>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="font-bold text-gray-800">{currentScenario.action}</span>
                                    <AlertTriangle className="w-4 h-4 text-orange-400" />
                                </div>
                                <p className="text-sm text-gray-600">{currentScenario.details}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => handleDecision(false)}
                                    disabled={!!feedback}
                                    className="py-3 rounded-xl border-2 border-red-100 bg-red-50 text-red-600 font-bold hover:bg-red-100 transition-colors"
                                >
                                    Reject
                                </button>
                                <button
                                    onClick={() => handleDecision(true)}
                                    disabled={!!feedback}
                                    className="py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                                >
                                    Sign
                                </button>
                            </div>
                        </div>

                    </motion.div>
                </AnimatePresence>
            </div>

        </div>
    );
}
