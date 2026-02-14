"use client";

import { SupplyChainVisualizer } from "@/components/visualizers/SupplyChainVisualizer";
import { Globe, Search } from "lucide-react";

export default function SupplyChainPage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <header className="mb-12 text-center md:text-left">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Module 5: Real World Use Cases
                </h1>
                <p className="text-xl text-gray-400 max-w-3xl">
                    Blockchain is more than just money. It's a layer of <strong>Trust</strong> for the internet.
                </p>
            </header>

            <div className="space-y-12">
                {/* Introduction */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold flex items-center gap-3">
                            <Globe className="text-blue-400" /> Tracking Authenticity
                        </h2>
                        <p className="text-gray-400 leading-relaxed">
                            In a supply chain, multiple parties (Factory, Shipper, Store) handle a product.
                            How do you know the shoes you bought aren't fake?
                        </p>
                        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                            <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                                <Search className="w-4 h-4 text-purple-400" /> The Blockchain Solution
                            </h4>
                            <p className="text-sm text-gray-400">
                                Every time the product moves, a digital "stamp" is recorded on the blockchain.
                                Since the blockchain is immutable, the history cannot be faked.
                            </p>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-white/10 p-8 rounded-xl text-center">
                        <div className="text-6xl mb-4">👟</div>
                        <h3 className="text-2xl font-bold mb-2">Simulate the Journey</h3>
                        <p className="text-gray-400">
                            Click the buttons below to act as different participants in the supply chain and
                            create an unchangeable history for these sneakers.
                        </p>
                    </div>
                </div>

                {/* Visualizer */}
                <div>
                    <h2 className="text-2xl font-bold mb-6 text-center">Interactive Supply Chain Demo</h2>
                    <SupplyChainVisualizer />
                </div>
            </div>
        </div>
    );
}
