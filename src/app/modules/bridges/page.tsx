"use client";

import { BridgeVisualizer } from "@/components/visualizers/BridgeVisualizer";
import { ArrowRightLeft, Layers } from "lucide-react";

export default function BridgesPage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <header className="mb-12 text-center md:text-left">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Module 7: Cross-Chain Bridges
                </h1>
                <p className="text-xl text-gray-400 max-w-3xl">
                    Blockchains are like isolated islands. <strong>Bridges</strong> are the ships that connect them.
                </p>
            </header>

            <div className="space-y-12">
                {/* Introduction */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold flex items-center gap-3">
                            <ArrowRightLeft className="text-indigo-400" /> The Money Teleporter
                        </h2>
                        <p className="text-gray-400 leading-relaxed">
                            You can't just send Bitcoin to Ethereum. They speak different languages.
                            To move assets, we use a trick called <strong>Lock & Mint</strong>.
                        </p>
                        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                            <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                                <Layers className="w-4 h-4 text-blue-400" /> Wrapped Tokens
                            </h4>
                            <p className="text-sm text-gray-400">
                                When you bridge USDC to another chain, you get a "Wrapped" version (like a claim check)
                                representing the real USDC locked in the vault.
                            </p>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-900/20 to-blue-900/20 border border-white/10 p-8 rounded-xl text-center flex flex-col items-center justify-center min-h-[200px]">
                        <div className="text-5xl mb-4 font-bold text-white">🌉</div>
                        <div className="text-xl text-gray-400">Connecting Isolated Worlds</div>
                    </div>
                </div>

                {/* Visualizer */}
                <div>
                    <h2 className="text-2xl font-bold mb-6 text-center">Interactive Bridge Demo</h2>
                    <BridgeVisualizer />
                </div>
            </div>
        </div>
    );
}
