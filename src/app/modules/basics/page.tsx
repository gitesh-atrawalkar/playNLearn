"use client";

import { BlockchainVisualizer } from "@/components/visualizers/BlockchainVisualizer";
import { Info } from "lucide-react";

export default function BasicsPage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <header className="mb-12 text-center md:text-left">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    Module 1: The Ledger
                </h1>
                <p className="text-xl text-gray-400 max-w-3xl">
                    Imagine a notebook that everyone shares but no one can erase.
                    That's a Distributed Ledger.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left: Explanatory Content */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <div className="flex items-center space-x-3 mb-4">
                            <Info className="text-blue-400" />
                            <h3 className="text-lg font-bold">How it Works</h3>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">
                            Each box on the right represents a <strong>Block</strong>.
                            Each block contains:
                        </p>
                        <ul className="list-disc list-inside text-sm text-gray-400 space-y-2 mb-4">
                            <li><span className="text-white font-medium">Data</span>: Information stored.</li>
                            <li><span className="text-white font-medium">Hash</span>: A unique digital fingerprint.</li>
                            <li><span className="text-white font-medium">Previous Hash</span>: The fingerprint of the block before it.</li>
                        </ul>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            This link creates a chain. If you change data in an old block,
                            its hash changes, breaking the link to the next block!
                        </p>
                    </div>

                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <h3 className="text-lg font-bold mb-3">Try it yourself!</h3>
                        <ol className="list-decimal list-inside text-sm text-gray-400 space-y-3">
                            <li>Add a few blocks to the chain.</li>
                            <li>Go back to <strong>Block #1</strong> and change the data.</li>
                            <li>Watch how the chain turns <span className="text-red-400">red</span> because the hashes no longer match.</li>
                            <li>Click <strong>Fix Chain</strong> to update the links (simulating a reorganization).</li>
                        </ol>
                    </div>
                </div>

                {/* Right: The Visualizer */}
                <div className="lg:col-span-2">
                    <BlockchainVisualizer />
                </div>
            </div>
        </div>
    );
}
