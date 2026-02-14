"use client";

import { Web3Visualizer } from "@/components/visualizers/Web3Visualizer";
import { Globe, Lock } from "lucide-react";

export default function Web3Page() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <header className="mb-12 text-center md:text-left">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                    Module 6: Web3 & DApps
                </h1>
                <p className="text-xl text-gray-400 max-w-3xl">
                    Log in with your wallet. No username, no password, just your <strong>Digital Signature</strong>.
                </p>
            </header>

            <div className="space-y-12">
                {/* Introduction */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold flex items-center gap-3">
                            <Globe className="text-blue-400" /> The Universal Login
                        </h2>
                        <p className="text-gray-400 leading-relaxed">
                            In Web2 (traditional internet), you have a different account for every site.
                            In <strong>Web3</strong>, you bring your own account.
                        </p>
                        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                            <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                                <Lock className="w-4 h-4 text-purple-400" /> Interaction Flow
                            </h4>
                            <ol className="list-decimal list-inside text-sm text-gray-400 space-y-2">
                                <li><strong>Connect:</strong> Site requests to see your address.</li>
                                <li><strong>Action:</strong> You click a button on the site.</li>
                                <li><strong>Approval:</strong> Your wallet pops up to confirm.</li>
                                <li><strong>Signature:</strong> You cryptographically sign the action.</li>
                            </ol>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-pink-900/20 to-orange-900/20 border border-white/10 p-8 rounded-xl text-center flex flex-col items-center justify-center min-h-[200px]">
                        <div className="text-5xl mb-4 font-bold text-white">1 Wallet</div>
                        <div className="text-xl text-gray-400">Access Infinite DApps</div>
                    </div>
                </div>

                {/* Visualizer */}
                <div>
                    <h2 className="text-2xl font-bold mb-6 text-center">Interactive Login Demo</h2>
                    <Web3Visualizer />
                </div>
            </div>
        </div>
    );
}
