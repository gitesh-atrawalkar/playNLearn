"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Wallet, ShieldCheck, ArrowRight, Check, Layout, Server, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

type ConnectionState = "disconnected" | "connecting" | "connected" | "signing" | "authenticated";

export function Web3Visualizer() {
    const [state, setState] = useState<ConnectionState>("disconnected");
    const [account, setAccount] = useState<string | null>(null);

    const connectWallet = async () => {
        setState("connecting");
        await new Promise(resolve => setTimeout(resolve, 1500));
        setAccount("0x71C...9A");
        setState("connected");
    };

    const signIn = async () => {
        setState("signing");
        await new Promise(resolve => setTimeout(resolve, 1500));
        setState("authenticated");
    };

    const disconnect = () => {
        setState("disconnected");
        setAccount(null);
    };

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8 p-4">

            {/* Simulation Area */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden min-h-[400px] flex flex-col md:flex-row">

                {/* Left: Multiverse DApp (The Website) */}
                <div className="flex-1 p-8 border-b md:border-b-0 md:border-r border-zinc-800 flex flex-col items-center justify-center space-y-6 relative bg-gradient-to-br from-blue-900/10 to-transparent">
                    <div className="absolute top-4 left-4 flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/30"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/30"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/30"></div>
                    </div>

                    <div className="text-center space-y-2">
                        <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-blue-400">
                            <Layout className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Multiverse DAO</h3>
                        <p className="text-sm text-gray-400">Web3 Portal</p>
                    </div>

                    <div className="w-full max-w-xs">
                        {state === "disconnected" && (
                            <button
                                onClick={connectWallet}
                                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20"
                            >
                                <Wallet className="w-5 h-5" /> Connect Wallet
                            </button>
                        )}

                        {state === "connecting" && (
                            <div className="w-full py-3 bg-zinc-800 text-gray-400 rounded-lg flex items-center justify-center gap-2 animate-pulse">
                                Connecting...
                            </div>
                        )}

                        {(state === "connected" || state === "signing") && (
                            <div className="space-y-3">
                                <div className="w-full py-2 bg-zinc-800/50 text-gray-300 rounded-lg flex items-center justify-center gap-2 text-sm border border-zinc-700">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                    {account}
                                </div>
                                <button
                                    onClick={signIn}
                                    disabled={state === "signing"}
                                    className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-900/20 disabled:opacity-70"
                                >
                                    {state === "signing" ? "Requesting Signature..." : "Sign In with Ethereum"}
                                </button>
                            </div>
                        )}

                        {state === "authenticated" && (
                            <div className="space-y-4">
                                <div className="w-full py-4 bg-green-900/20 border border-green-500/30 text-green-400 rounded-lg flex flex-col items-center justify-center gap-2">
                                    <ShieldCheck className="w-8 h-8" />
                                    <span className="font-bold">Welcome, Member!</span>
                                </div>
                                <button
                                    onClick={disconnect}
                                    className="w-full py-2 text-sm text-gray-500 hover:text-white transition-colors"
                                >
                                    Disconnect
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right: The Wallet (The User Agent) */}
                <AnimatePresence mode="wait">
                    {(state === "connecting" || state === "signing") && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="w-full md:w-80 bg-black border-l border-zinc-800 p-6 flex flex-col relative shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-6 border-b border-zinc-800 pb-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                                        🦊
                                    </div>
                                    <span className="font-bold text-sm">MetaMask</span>
                                </div>
                                <div className="text-xs text-gray-500">Mainnet</div>
                            </div>

                            <div className="flex-1 flex flex-col justify-center">
                                {state === "connecting" && (
                                    <div className="space-y-4 text-center">
                                        <Globe className="w-12 h-12 text-gray-500 mx-auto" />
                                        <h4 className="font-bold">Connect to this site?</h4>
                                        <div className="p-3 bg-zinc-900 rounded border border-zinc-800 text-xs text-left">
                                            <div className="font-bold text-white mb-1">Multiverse DAO</div>
                                            <div className="text-gray-500">https://multiverse.dao</div>
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            This site will see your address and balance.
                                        </div>
                                    </div>
                                )}

                                {state === "signing" && (
                                    <div className="space-y-4 text-center">
                                        <Lock className="w-12 h-12 text-purple-500 mx-auto" />
                                        <h4 className="font-bold">Signature Request</h4>
                                        <div className="p-3 bg-zinc-900 rounded border border-zinc-800 text-xs text-left font-mono text-gray-400 break-all">
                                            <span className="text-purple-400 block mb-1">Message:</span>
                                            "Login to Multiverse DAO at {new Date().toLocaleDateString()}"
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="mt-6 flex gap-3">
                                <button className="flex-1 py-2 rounded-full border border-zinc-700 hover:bg-zinc-800 text-xs font-bold transition-colors">
                                    Reject
                                </button>
                                <button className="flex-1 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors">
                                    Confirm
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {/* Background Hint when wallet closed */}
                    {state !== "connecting" && state !== "signing" && (
                        <div className="hidden md:flex flex-1 items-center justify-center text-zinc-700 p-8">
                            <div className="text-center">
                                <Wallet className="w-12 h-12 mx-auto mb-2 opacity-20" />
                                <p className="text-sm">Wallet Extension Idle</p>
                            </div>
                        </div>
                    )}
                </AnimatePresence>
            </div>

            {/* Explainer Flow */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StepCard
                    active={state === "connected" || state === "signing" || state === "authenticated"}
                    icon={<Globe className="w-5 h-5" />}
                    title="1. Connect"
                    desc="The website asks for your public address. It's like sharing your email, not your password."
                />
                <StepCard
                    active={state === "signing" || state === "authenticated"}
                    icon={<Server className="w-5 h-5" />}
                    title="2. Challenge"
                    desc="The server sends a message to sign. It needs proof you own the address."
                />
                <StepCard
                    active={state === "authenticated"}
                    icon={<ShieldCheck className="w-5 h-5" />}
                    title="3. Sign & Verify"
                    desc="You sign the message with your private key. The server verifies it. You're in!"
                />
            </div>

        </div>
    );
}

function StepCard({ active, icon, title, desc }: { active: boolean, icon: any, title: string, desc: string }) {
    return (
        <motion.div
            animate={{ opacity: active ? 1 : 0.4, scale: active ? 1 : 0.95 }}
            className={cn(
                "p-4 rounded-xl border border-white/5 transition-colors",
                active ? "bg-zinc-900" : "bg-black"
            )}
        >
            <div className={cn("mb-2", active ? "text-blue-400" : "text-gray-600")}>{icon}</div>
            <h4 className={cn("font-bold mb-1", active ? "text-white" : "text-gray-500")}>{title}</h4>
            <p className="text-xs text-gray-400">{desc}</p>
        </motion.div>
    )
}
