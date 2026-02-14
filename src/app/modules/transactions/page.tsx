"use client";

import { TransactionVisualizer } from "@/components/visualizers/TransactionVisualizer";
import { Send, Clock, Box } from "lucide-react";

export default function TransactionsPage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <header className="mb-12 text-center md:text-left">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                    Module 3: Transactions
                </h1>
                <p className="text-xl text-gray-400 max-w-3xl">
                    Sending crypto isn't instant. It takes a journey through the <strong>Mempool</strong>.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Content */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Send className="text-blue-400" /> The Journey
                        </h3>
                        <ol className="relative border-l border-zinc-700 ml-3 space-y-6">
                            <li className="mb-2 ml-4">
                                <span className="absolute flex items-center justify-center w-6 h-6 bg-zinc-800 rounded-full -left-3 ring-4 ring-zinc-900 text-xs">1</span>
                                <h4 className="font-bold text-white">Sign</h4>
                                <p className="text-sm text-gray-400">You prove you own the funds.</p>
                            </li>
                            <li className="mb-2 ml-4">
                                <span className="absolute flex items-center justify-center w-6 h-6 bg-zinc-800 rounded-full -left-3 ring-4 ring-zinc-900 text-xs">2</span>
                                <h4 className="font-bold text-orange-400">Mempool</h4>
                                <p className="text-sm text-gray-400">The waiting room. Miners pick transactions from here.</p>
                            </li>
                            <li className="mb-2 ml-4">
                                <span className="absolute flex items-center justify-center w-6 h-6 bg-zinc-800 rounded-full -left-3 ring-4 ring-zinc-900 text-xs">3</span>
                                <h4 className="font-bold text-green-400">Block</h4>
                                <p className="text-sm text-gray-400">Miners bake transactions into a block. It's now official.</p>
                            </li>
                        </ol>
                    </div>
                </div>

                {/* Right: Visualizer */}
                <div className="lg:col-span-2">
                    <TransactionVisualizer />
                </div>
            </div>
        </div>
    );
}
