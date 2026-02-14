"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Pickaxe, Timer, RefreshCw, Trophy, Hash } from "lucide-react";
import { cn } from "@/lib/utils";

export function NonceMinerChallenge() {
    const [gameState, setGameState] = useState<"idle" | "playing" | "won" | "lost">("idle");
    const [difficulty, setDifficulty] = useState(2); // Number of leading zeros
    const [blockData, setBlockData] = useState("Block #1");
    const [nonce, setNonce] = useState(0);
    const [hash, setHash] = useState("");
    const [startTime, setStartTime] = useState(0);
    const [scannedCount, setScannedCount] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);

    // SHA-256 Simulation (using a simple hash for demo speed, or real usage)
    // For educational purposes, a simple JS hash is faster and sufficient, 
    // but let's use SubtleCrypto for realism if it's fast enough, else a placeholder.
    // Actually, for a "game" where we want 1000s of hashes/sec, real SHA-256 might strictly be OK but async overhead is annoying.
    // Let's use a simple synchronous pseudo-hash for the *gameplay* feel, 
    // or just use the real API but handle the promise.

    const calculateHash = async (text: string) => {
        const msgBuffer = new TextEncoder().encode(text);
        const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
    };

    useEffect(() => {
        calculateHash(blockData + nonce).then(setHash);
    }, [blockData, nonce]);

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (gameState === "playing") {
            timer = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        setGameState("lost");
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [gameState]);

    // Win Condition Check
    useEffect(() => {
        const target = "0".repeat(difficulty);
        if (gameState === "playing" && hash.startsWith(target)) {
            setGameState("won");
        }
    }, [hash, difficulty, gameState]);

    const startGame = () => {
        setGameState("playing");
        setNonce(0);
        setScannedCount(0);
        setTimeLeft(30);
        setBlockData("Block #" + Math.floor(Math.random() * 1000));
        setStartTime(Date.now());
    };

    const mine = () => {
        // Simulate a burst of mining (e.g., check 10 nonces)
        if (gameState !== "playing") return;

        const burstSize = 1; // It's manual clicking! Or we can make it an auto-miner button?
        // Let's make it a manual "Mine" button that increments.
        // To make it fun, maybe holding it down speeds up?
        setNonce(prev => prev + 1);
        setScannedCount(prev => prev + 1);
    };

    // Auto-miner for the "lazy" or just to show speed
    const [isAutoMining, setIsAutoMining] = useState(false);
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isAutoMining && gameState === "playing") {
            interval = setInterval(() => {
                setNonce(prev => prev + Math.floor(Math.random() * 50) + 1); // Random text jumps to simulate searching
                setScannedCount(prev => prev + 17);
            }, 50);
        }
        return () => clearInterval(interval);
    }, [isAutoMining, gameState]);

    return (
        <div className="max-w-2xl mx-auto p-4 space-y-8">

            {/* Game Header */}
            <div className="flex items-center justify-between bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
                <div className="flex items-center gap-4">
                    <div className={cn("p-3 rounded-full",
                        gameState === "playing" ? "bg-yellow-500/20 text-yellow-400 animate-pulse" : "bg-zinc-800 text-gray-500"
                    )}>
                        <Pickaxe className="w-8 h-8" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">The Nonce Miner</h2>
                        <p className="text-sm text-gray-400">Find a hash starting with <span className="text-green-400 font-mono">{"0".repeat(difficulty)}</span></p>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-2xl font-mono font-bold text-white flex items-center justify-end gap-2">
                        <Timer className="w-5 h-5 text-gray-500" /> {timeLeft}s
                    </div>
                    <div className="text-xs text-gray-500 uppercase">Time Remaining</div>
                </div>
            </div>

            {/* Game Area */}
            <div className="relative bg-black border border-zinc-800 rounded-xl p-8 overflow-hidden text-center">

                {gameState === "idle" && (
                    <div className="absolute inset-0 z-20 bg-black/80 flex items-center justify-center">
                        <button
                            onClick={startGame}
                            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full text-xl shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all hover:scale-105"
                        >
                            Start Mining
                        </button>
                    </div>
                )}

                {gameState === "won" && (
                    <div className="absolute inset-0 z-20 bg-green-900/90 flex flex-col items-center justify-center text-white">
                        <Trophy className="w-16 h-16 text-yellow-400 mb-4 animate-bounce" />
                        <h3 className="text-3xl font-bold mb-2">Block Mined!</h3>
                        <p className="mb-6 text-green-200">You secured the network.</p>
                        <button
                            onClick={startGame}
                            className="px-6 py-2 bg-white text-green-900 font-bold rounded-full hover:scale-105 transition-transform"
                        >
                            Play Again
                        </button>
                    </div>
                )}

                {gameState === "lost" && (
                    <div className="absolute inset-0 z-20 bg-red-900/90 flex flex-col items-center justify-center text-white">
                        <RefreshCw className="w-16 h-16 text-red-200 mb-4" />
                        <h3 className="text-3xl font-bold mb-2">Time's Up!</h3>
                        <p className="mb-6 text-red-200">Another miner beat you to it.</p>
                        <button
                            onClick={startGame}
                            className="px-6 py-2 bg-white text-red-900 font-bold rounded-full hover:scale-105 transition-transform"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                <div className="space-y-6 relative z-10 opacity-100">
                    <div className="grid grid-cols-2 gap-4 text-left">
                        <div className="bg-zinc-900/50 p-4 rounded-lg">
                            <label className="text-xs text-gray-500 uppercase block mb-1">Block Data</label>
                            <div className="font-mono text-gray-300">{blockData}</div>
                        </div>
                        <div className="bg-zinc-900/50 p-4 rounded-lg transition-colors duration-100" style={{ backgroundColor: isAutoMining ? 'rgba(59, 130, 246, 0.1)' : undefined }}>
                            <label className="text-xs text-gray-500 uppercase block mb-1">Nonce (Try #)</label>
                            <div className="font-mono text-blue-400 font-bold">{nonce}</div>
                        </div>
                    </div>

                    <div className="bg-black p-4 rounded-lg border border-zinc-700 text-left">
                        <label className="text-xs text-gray-500 uppercase block mb-1 flex items-center gap-1">
                            <Hash className="w-3 h-3" /> Resulting Hash
                        </label>
                        <div className="font-mono text-sm break-all leading-relaxed">
                            <span className="text-green-500 font-bold">{hash.substring(0, difficulty)}</span>
                            <span className="text-gray-500">{hash.substring(difficulty)}</span>
                        </div>
                    </div>

                    <div className="flex gap-4 justify-center">
                        <button
                            onMouseDown={() => setIsAutoMining(true)}
                            onMouseUp={() => setIsAutoMining(false)}
                            onMouseLeave={() => setIsAutoMining(false)}
                            className={cn(
                                "px-8 py-4 rounded-xl font-bold text-lg transition-all active:scale-95 touch-none select-none",
                                gameState === "playing"
                                    ? "bg-gradient-to-b from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 text-white shadow-lg shadow-blue-900/50"
                                    : "bg-zinc-800 text-gray-600 cursor-not-allowed"
                            )}
                        >
                            {isAutoMining ? "Mining..." : "HOLD TO MINE"}
                        </button>
                    </div>

                    <p className="text-xs text-gray-500">
                        Hold the button to increment the nonce and change the hash.
                    </p>
                </div>

            </div>

            {/* Explanation */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-400">
                <div>
                    <strong className="text-white block mb-1">Success Criteria</strong>
                    Find a nonce that produces a hash starting with {difficulty} zeros.
                </div>
                <div>
                    <strong className="text-white block mb-1">Difficulty</strong>
                    Adding just one more zero makes verification exponentially harder.
                </div>
                <div>
                    <strong className="text-white block mb-1">Proof of Work</strong>
                    Your computer (or finger) did the work to find this specific number.
                </div>
            </div>
        </div>
    );
}
