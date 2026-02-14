"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, ArrowRight, Box, Database, CheckCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface Transaction {
    id: string;
    from: string;
    to: string;
    amount: number;
    status: "pending" | "mempool" | "mined";
    signature?: string;
}

export function TransactionVisualizer() {
    const [from, setFrom] = useState("Alice");
    const [to, setTo] = useState("Bob");
    const [amount, setAmount] = useState(10);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [blockHeight, setBlockHeight] = useState(100);

    const createTransaction = () => {
        const newTx: Transaction = {
            id: Math.random().toString(36).substring(7),
            from,
            to,
            amount,
            status: "pending",
        };
        setTransactions([...transactions, newTx]);
    };

    const signTransaction = (id: string) => {
        setTransactions(transactions.map(tx =>
            tx.id === id ? { ...tx, signature: "sig_" + Math.random().toString(36).substring(7), status: "mempool" } : tx
        ));
    };

    const mineBlock = () => {
        const mempoolTxs = transactions.filter(tx => tx.status === "mempool");
        if (mempoolTxs.length === 0) return;

        setTransactions(transactions.map(tx =>
            tx.status === "mempool" ? { ...tx, status: "mined" } : tx
        ));
        setBlockHeight(h => h + 1);
    };

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8 p-4">

            {/* 1. Create Transaction */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Send className="text-blue-400" />
                    1. Create Transaction
                </h3>
                <div className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 space-y-2">
                        <label className="text-sm text-gray-400">From</label>
                        <input
                            value={from} onChange={e => setFrom(e.target.value)}
                            className="w-full bg-black/30 border border-white/10 p-2 rounded"
                        />
                    </div>
                    <ArrowRight className="hidden md:block w-6 h-6 mb-3 text-gray-600" />
                    <div className="flex-1 space-y-2">
                        <label className="text-sm text-gray-400">To</label>
                        <input
                            value={to} onChange={e => setTo(e.target.value)}
                            className="w-full bg-black/30 border border-white/10 p-2 rounded"
                        />
                    </div>
                    <div className="w-24 space-y-2">
                        <label className="text-sm text-gray-400">Amount</label>
                        <input
                            type="number"
                            value={amount} onChange={e => setAmount(Number(e.target.value))}
                            className="w-full bg-black/30 border border-white/10 p-2 rounded"
                        />
                    </div>
                    <button
                        onClick={createTransaction}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors font-medium h-10"
                    >
                        Create
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* 2. Mempool (Scaling Queue) */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 relative overflow-hidden min-h-[300px]">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Database className="text-orange-400" />
                        2. Mempool (Pending)
                    </h3>
                    <p className="text-sm text-gray-500 mb-4">Unconfirmed transactions wait here.</p>

                    <div className="space-y-3">
                        <AnimatePresence>
                            {transactions.filter(tx => tx.status !== "mined").map(tx => (
                                <motion.div
                                    key={tx.id}
                                    layout
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.5 }}
                                    className="bg-black/40 border border-white/5 p-3 rounded-lg flex justify-between items-center"
                                >
                                    <div className="text-sm">
                                        <span className="font-bold text-gray-300">{tx.from}</span>
                                        <span className="text-gray-600 mx-2">→</span>
                                        <span className="font-bold text-gray-300">{tx.to}</span>
                                        <div className="text-xs text-gray-500 mt-1">{tx.amount} ETH</div>
                                    </div>

                                    {tx.status === "pending" ? (
                                        <button
                                            onClick={() => signTransaction(tx.id)}
                                            className="px-3 py-1 bg-yellow-600/20 text-yellow-500 hover:bg-yellow-600/30 rounded text-xs border border-yellow-600/50"
                                        >
                                            Sign & Send
                                        </button>
                                    ) : (
                                        <span className="flex items-center gap-1 text-orange-400 text-xs font-bold px-2 py-1 bg-orange-900/20 rounded border border-orange-500/30">
                                            <Clock className="w-3 h-3" /> Waiting
                                        </span>
                                    )}
                                </motion.div>
                            ))}

                            {transactions.filter(tx => tx.status !== "mined").length === 0 && (
                                <div className="text-center text-gray-600 py-10">Mempool is empty</div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* 3. Blockchain (Mined Blocks) */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 min-h-[300px]">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <Box className="text-green-400" />
                            3. Blockchain
                        </h3>
                        <button
                            onClick={mineBlock}
                            disabled={transactions.filter(tx => tx.status === "mempool").length === 0}
                            className="px-3 py-1 bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed rounded text-sm font-medium transition-colors"
                        >
                            Mine Block
                        </button>
                    </div>
                    <p className="text-sm text-gray-500 mb-4">Mined blocks are final.</p>

                    <div className="space-y-4">
                        <AnimatePresence>
                            {/* Show recent blocks */}
                            {[...Array(3)].map((_, i) => {
                                // Just a visualization of blocks stacking
                                const txsInBlock = transactions.filter(tx => tx.status === "mined");
                                // We just show a "latest block" if we have mined txs
                                const hasMined = txsInBlock.length > 0;

                                if (!hasMined && i === 0) return (
                                    <div key="genesis" className="p-4 bg-green-900/5 border border-green-500/20 rounded-lg text-center text-green-800 font-mono text-xs">
                                        Block #{blockHeight} (Waiting for Miner...)
                                    </div>
                                );

                                if (hasMined && i === 0) return (
                                    <motion.div
                                        key={blockHeight}
                                        initial={{ opacity: 0, y: -20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 bg-green-900/10 border border-green-500/40 rounded-lg"
                                    >
                                        <div className="flex justify-between items-center mb-2 border-b border-green-500/20 pb-2">
                                            <span className="font-bold text-green-400">Block #{blockHeight}</span>
                                            <span className="text-xs text-green-600">{txsInBlock.length} Txns</span>
                                        </div>
                                        <div className="space-y-1">
                                            {txsInBlock.slice(-3).map(tx => (
                                                <div key={tx.id} className="text-xs text-green-300 flex justify-between">
                                                    <span>{tx.id}</span>
                                                    <span>{tx.amount} ETH</span>
                                                </div>
                                            ))}
                                            {txsInBlock.length > 3 && <div className="text-xs text-green-500/50">...and {txsInBlock.length - 3} more</div>}
                                        </div>
                                    </motion.div>
                                );

                                return null; // Simplified: just showing latest block state being updated
                            })}

                            {/* Previous blocks static viz */}
                            <div className="opacity-50 scale-95 origin-top">
                                <div className="p-4 bg-zinc-800/50 border border-zinc-700 rounded-lg">
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold text-gray-500">Block #{blockHeight - 1}</span>
                                        <CheckCircle className="w-4 h-4 text-gray-600" />
                                    </div>
                                </div>
                            </div>
                        </AnimatePresence>
                    </div>
                </div>

            </div>
        </div>
    );
}
