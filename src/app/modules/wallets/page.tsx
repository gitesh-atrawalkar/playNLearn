"use client";

import { WalletVisualizer } from "@/components/visualizers/WalletVisualizer";
import { Shield, Key } from "lucide-react";

export default function WalletsPage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <header className="mb-12 text-center md:text-left">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                    Module 2: Wallets & Keys
                </h1>
                <p className="text-xl text-gray-400 max-w-3xl">
                    You don't store crypto in your wallet. You store the <strong>Keys</strong> to access it.
                </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Content */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <div className="flex items-center space-x-3 mb-4">
                            <Key className="text-purple-400" />
                            <h3 className="text-lg font-bold">Key Pairs</h3>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">
                            Blockchain uses cryptography with two keys:
                        </p>
                        <ul className="list-disc list-inside text-sm text-gray-400 space-y-2">
                            <li>
                                <span className="text-red-400 font-bold">Private Key</span>: Like your password. Signs transactions.
                            </li>
                            <li>
                                <span className="text-green-400 font-bold">Public Key</span>: Like your bank account number. Receives funds.
                            </li>
                        </ul>
                    </div>

                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <div className="flex items-center space-x-3 mb-4">
                            <Shield className="text-blue-400" />
                            <h3 className="text-lg font-bold">Digital Signatures</h3>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            When you send money, you "sign" the transaction with your Private Key.
                            Others verify it with your Public Key to know it came from you.
                        </p>
                    </div>
                </div>

                {/* Right: Visualizer */}
                <div className="lg:col-span-2">
                    <WalletVisualizer />
                </div>
            </div>
        </div>
    );
}
