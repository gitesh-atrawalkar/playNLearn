"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Plus, RefreshCw, AlertTriangle, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Block {
    index: number;
    timestamp: string;
    data: string;
    previousHash: string;
    hash: string;
    nonce: number;
}

// Simple hash function for demonstration (using SHA-256 would be async, simulating here for instant feedback or using async with state)
// Let's use a simple synchronous hash for better UI responsiveness in this demo, or purely client-side SHA256 if possible.
// Actually, let's use a simple custom hash for educational clarity:
// hash = (index + previousHash + timestamp + data + nonce) -> mock sha256
async function calculateHash(index: number, previousHash: string, timestamp: string, data: string, nonce: number): Promise<string> {
    const msgBuffer = new TextEncoder().encode(index + previousHash + timestamp + data + nonce);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex.substring(0, 16); // Shorten for display
}

export function BlockchainVisualizer() {
    const [blocks, setBlocks] = useState<Block[]>([]);
    const [loading, setLoading] = useState(false);

    // Initialize with Genesis Block
    useEffect(() => {
        const init = async () => {
            const genesisHash = await calculateHash(0, "0", Date.now().toString(), "Genesis Block", 0);
            setBlocks([{
                index: 0,
                timestamp: new Date().toISOString(),
                data: "Genesis Block",
                previousHash: "0",
                hash: genesisHash,
                nonce: 0
            }]);
        };
        init();
    }, []);

    const addBlock = async () => {
        if (blocks.length === 0) return;
        setLoading(true);
        const prevBlock = blocks[blocks.length - 1];
        const newIndex = prevBlock.index + 1;
        const newTimestamp = new Date().toISOString();
        const newData = `Block ${newIndex} Data`;
        const newNonce = 0;
        const newHash = await calculateHash(newIndex, prevBlock.hash, newTimestamp, newData, newNonce);

        const newBlock: Block = {
            index: newIndex,
            timestamp: newTimestamp,
            data: newData,
            previousHash: prevBlock.hash,
            hash: newHash,
            nonce: newNonce
        };

        setBlocks([...blocks, newBlock]);
        setLoading(false);
    };

    const updateBlockData = async (index: number, newData: string) => {
        // When data changes, re-calculate hash for this block
        // AND invalidate subsequent blocks by updating their previousHash references recursively?
        // In a real blockchain, changing data invalidates the block because the hash no longer matches.
        // For visualization: visual indication that the chain is broken.

        // We will re-calculate hashes from the changed block onwards to show the "Avalanche Effect" 
        // OR we just update this block's hash and show that the NEXT block's previousHash doesn't match.
        // Let's do the latter: show the break.

        const newBlocks = [...blocks];
        const block = newBlocks[index];
        const newHash = await calculateHash(block.index, block.previousHash, block.timestamp, newData, block.nonce);

        newBlocks[index] = { ...block, data: newData, hash: newHash };
        setBlocks(newBlocks);
    };

    const mineBlock = async (index: number) => {
        // Find a nonce that satisfies some difficulty? Or just update the hash to match the current data?
        // In this visualizer, "Mine" will mainly be used to "Fix" a broken chain link?
        // Or maybe just re-calculate the hash to be valid given the *current* previousHash?
        // If chain is broken at index I, block I+1 has previousHash != block I.hash.
        // To fix I+1, we need to update I+1.previousHash to match I.hash, which changes I+1.hash, etc.

        const newBlocks = [...blocks];

        // Re-link the chain starting from index
        if (index > 0) {
            const prevBlock = newBlocks[index - 1];
            newBlocks[index].previousHash = prevBlock.hash;
        }

        newBlocks[index].hash = await calculateHash(
            newBlocks[index].index,
            newBlocks[index].previousHash,
            newBlocks[index].timestamp,
            newBlocks[index].data,
            newBlocks[index].nonce
        );

        // Propagate changes forward? 
        // If we want to simulate "fixing" the chain, we should cascade. But that's automatic.
        // A manual repair is more educational.

        setBlocks(newBlocks);
    };

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8 p-4">
            <div className="flex justify-between items-center bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Blockchain State</h2>
                <button
                    onClick={addBlock}
                    disabled={loading}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md font-medium transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    <span>Add Block</span>
                </button>
            </div>

            <div className="space-y-4">
                <AnimatePresence>
                    {blocks.map((block, i) => {
                        const prevBlock = blocks[i - 1];
                        const isBroken = prevBlock && block.previousHash !== prevBlock.hash;

                        return (
                            <motion.div
                                key={block.index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className={cn(
                                    "relative p-6 rounded-xl border-2 transition-all duration-300",
                                    isBroken ? "border-red-500 bg-red-900/10" : "border-green-500/30 bg-green-900/5 hover:border-green-500/60"
                                )}
                            >
                                {i > 0 && (
                                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-zinc-600">
                                        <ArrowDown className={cn("w-6 h-6", isBroken ? "text-red-500" : "text-green-500")} />
                                    </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Data</div>
                                        <textarea
                                            value={block.data}
                                            onChange={(e) => updateBlockData(i, e.target.value)}
                                            className="w-full h-24 bg-black/30 border border-white/10 rounded-md p-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                        />
                                    </div>

                                    <div className="space-y-4 text-xs font-mono">
                                        <div className="bg-black/20 p-2 rounded">
                                            <span className="text-zinc-500 block">Block #</span>
                                            {block.index}
                                        </div>
                                        <div className="bg-black/20 p-2 rounded">
                                            <span className="text-zinc-500 block">Previous Hash</span>
                                            <span className={cn("break-all", isBroken ? "text-red-400 font-bold" : "text-zinc-300")}>
                                                {block.previousHash}
                                            </span>
                                        </div>
                                        <div className="bg-black/20 p-2 rounded">
                                            <span className="text-zinc-500 block">Current Hash</span>
                                            <span className="text-blue-400 break-all">{block.hash}</span>
                                        </div>
                                    </div>
                                </div>

                                {isBroken && (
                                    <div className="absolute top-4 right-4 animate-pulse">
                                        <AlertTriangle className="w-6 h-6 text-red-500" />
                                    </div>
                                )}

                                {isBroken && (
                                    <button
                                        onClick={() => mineBlock(i)}
                                        className="mt-4 w-full py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-md flex items-center justify-center space-x-2 transition-colors border border-red-500/50"
                                    >
                                        <RefreshCw className="w-3 h-3" />
                                        <span>Fix Chain (Re-link)</span>
                                    </button>
                                )}
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </div>
    );
}
