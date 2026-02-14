"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Lock, Unlock, Database, Coins, ArrowRightLeft } from "lucide-react";
import { cn } from "@/lib/utils";

type BridgeState = "idle" | "locking" | "relaying" | "minting" | "complete";

export function BridgeVisualizer() {
    const [state, setState] = useState<BridgeState>("idle");
    const [chainABalance, setChainABalance] = useState(100);
    const [chainBBalance, setChainBBalance] = useState(0);
    const [amount] = useState(10);
    const [vaultBalance, setVaultBalance] = useState(0);

    const bridgeAsset = async () => {
        setState("locking");
        // 1. Lock on Chain A
        await new Promise(resolve => setTimeout(resolve, 1500));
        setChainABalance(prev => prev - amount);
        setVaultBalance(prev => prev + amount);

        setState("relaying");
        // 2. Relayers witness the lock and signal Chain B
        await new Promise(resolve => setTimeout(resolve, 2000));

        setState("minting");
        // 3. Chain B mints wrapped tokens
        await new Promise(resolve => setTimeout(resolve, 1500));
        setChainBBalance(prev => prev + amount);

        setState("complete");
        await new Promise(resolve => setTimeout(resolve, 1000));
        setState("idle");
    };

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8 p-4">

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 relative overflow-hidden">

                {/* Bridge Animation Layer */}
                <div className="flex justify-between items-center relative z-10">

                    {/* Chain A */}
                    <div className="w-1/3 bg-blue-900/10 border border-blue-500/30 rounded-xl p-6 text-center">
                        <div className="flex justify-center mb-4">
                            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                                A
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-blue-400 mb-2">Ethereum</h3>
                        <div className="text-2xl font-mono text-white mb-4">{chainABalance} USDC</div>

                        <div className="bg-black/30 p-3 rounded-lg border border-blue-500/10">
                            <div className="text-xs text-gray-500 uppercase mb-1 flex items-center justify-center gap-1">
                                <Lock className="w-3 h-3" /> Bridge Vault
                            </div>
                            <div className="text-lg font-mono text-blue-300">{vaultBalance} USDC</div>
                        </div>
                    </div>

                    {/* The Bridge (Relayer) */}
                    <div className="flex-1 px-4 flex flex-col items-center justify-center space-y-4">

                        {state === "idle" ? (
                            <button
                                onClick={bridgeAsset}
                                disabled={chainABalance < amount}
                                className="bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-3 rounded-full font-bold transition-all flex items-center gap-2 group"
                            >
                                Bridge {amount} USDC <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        ) : (
                            <div className="relative w-full h-12">
                                {/* Moving Token Animation */}
                                <motion.div
                                    className="absolute top-0 left-0 w-full flex items-center justify-center"
                                    animate={{
                                        x: state === "locking" ? "-30%" :
                                            state === "relaying" ? "0%" :
                                                state === "minting" ? "30%" : "0%"
                                    }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <div className={cn(
                                        "bg-white text-black p-2 rounded-full font-bold shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center gap-2 z-20",
                                        state === "relaying" && "scale-110 ring-4 ring-yellow-500/50"
                                    )}>
                                        <Coins className="w-4 h-4" />
                                        {amount}
                                    </div>
                                </motion.div>

                                {/* Connection Line */}
                                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-zinc-700 -z-10">
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                                        initial={{ width: "0%" }}
                                        animate={{
                                            width: state === "locking" ? "30%" :
                                                state === "relaying" ? "60%" :
                                                    state === "minting" ? "100%" : "0%"
                                        }}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="h-8">
                            <AnimatePresence mode="wait">
                                {state === "locking" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                        className="text-blue-400 text-xs font-mono flex items-center gap-1"
                                    >
                                        <Lock className="w-3 h-3" /> Locking assets on Chain A...
                                    </motion.div>
                                )}
                                {state === "relaying" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                        className="text-yellow-400 text-xs font-mono flex items-center gap-1"
                                    >
                                        <Database className="w-3 h-3" /> Relayers verifying transaction...
                                    </motion.div>
                                )}
                                {state === "minting" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                        className="text-purple-400 text-xs font-mono flex items-center gap-1"
                                    >
                                        <Unlock className="w-3 h-3" /> Minting Wrapped USDC on Chain B...
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                    </div>

                    {/* Chain B */}
                    <div className="w-1/3 bg-purple-900/10 border border-purple-500/30 rounded-xl p-6 text-center">
                        <div className="flex justify-center mb-4">
                            <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                                B
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-purple-400 mb-2">Polygon</h3>
                        <div className="text-2xl font-mono text-white mb-4">{chainBBalance} wUSDC</div>

                        <div className="bg-black/30 p-3 rounded-lg border border-purple-500/10">
                            <div className="text-xs text-gray-500 uppercase mb-1">Token Contract</div>
                            <div className="text-xs font-mono text-purple-300">Mintable/Burnable</div>
                        </div>
                    </div>

                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                    <div className="w-8 h-8 rounded bg-blue-500/20 text-blue-400 flex items-center justify-center mb-2 font-bold">1</div>
                    <h4 className="font-bold mb-1">Lock</h4>
                    <p className="text-xs text-gray-400">Assets are locked in a smart contract on the source chain. They never actually leave.</p>
                </div>
                <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                    <div className="w-8 h-8 rounded bg-yellow-500/20 text-yellow-400 flex items-center justify-center mb-2 font-bold">2</div>
                    <h4 className="font-bold mb-1">Verify</h4>
                    <p className="text-xs text-gray-400">Validators see the lock event and sign a message to prove it happened.</p>
                </div>
                <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                    <div className="w-8 h-8 rounded bg-purple-500/20 text-purple-400 flex items-center justify-center mb-2 font-bold">3</div>
                    <h4 className="font-bold mb-1">Mint</h4>
                    <p className="text-xs text-gray-400">An equivalent amount of "Wrapped" tokens are created on the destination chain.</p>
                </div>
            </div>

        </div>
    );
}
