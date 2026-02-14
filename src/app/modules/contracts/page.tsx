"use client";

import { SmartContractVisualizer } from "@/components/visualizers/SmartContractVisualizer";
import { Scroll, Zap } from "lucide-react";

export default function ContractsPage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <header className="mb-12 text-center md:text-left">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                    Module 4: Smart Contracts
                </h1>
                <p className="text-xl text-gray-400 max-w-3xl">
                    Program money with rules. "If This, Then That" — but unbreakable.
                </p>
            </header>

            <div className="space-y-12">
                {/* Introduction */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold flex items-center gap-3">
                            <Zap className="text-yellow-400" /> The Vending Machine Analogy
                        </h2>
                        <p className="text-gray-400 leading-relaxed">
                            A vending machine is the perfect example of a smart contract:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-gray-300">
                            <li>It holds inventory (State).</li>
                            <li>It holds money (Balance).</li>
                            <li>It follows strict rules: "If you insert $2, give soda."</li>
                            <li>It doesn't need a cashier (Decentralized).</li>
                        </ul>
                    </div>

                    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
                        <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                            <Scroll className="text-purple-400" /> Code is Law
                        </h3>
                        <p className="text-sm text-gray-400">
                            On Ethereum, these rules are written in a language called <strong>Solidity</strong>.
                            Once deployed, the code cannot be changed.
                        </p>
                    </div>
                </div>

                {/* Visualizer */}
                <div>
                    <h2 className="text-2xl font-bold mb-6 text-center">Interactive Demo</h2>
                    <SmartContractVisualizer />
                </div>
            </div>
        </div>
    );
}
