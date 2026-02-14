"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scroll, Coins, ShoppingBag, Terminal, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function SmartContractVisualizer() {
    const [contractBalance, setContractBalance] = useState(0);
    const [inventory, setInventory] = useState(5);
    const [userBalance, setUserBalance] = useState(10);
    const [price] = useState(2);
    const [logs, setLogs] = useState<string[]>([]);
    const [activeLine, setActiveLine] = useState<number | null>(null);

    const addLog = (msg: string) => setLogs(prev => [msg, ...prev].slice(0, 5));

    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    const buyItem = async () => {
        if (activeLine !== null) return; // Prevent concurrent execution

        addLog("> Initiating purchaseItem()...");
        setActiveLine(1); // function purchaseItem()
        await sleep(800);

        setActiveLine(2); // require(msg.value >= price)
        await sleep(800);
        if (userBalance < price) {
            addLog("❌ Error: Insufficient funds");
            setActiveLine(null);
            return;
        }

        setActiveLine(3); // require(inventory > 0)
        await sleep(800);
        if (inventory <= 0) {
            addLog("❌ Error: Out of stock");
            setActiveLine(null);
            return;
        }

        setActiveLine(4); // userBalance -= price
        setUserBalance(prev => prev - price);
        await sleep(800);

        setActiveLine(5); // contractBalance += price
        setContractBalance(prev => prev + price);
        await sleep(800);

        setActiveLine(6); // inventory--
        setInventory(prev => prev - 1);
        await sleep(800);

        setActiveLine(7); // emit Sold()
        addLog("✅ Item purchased! Event emitted.");
        await sleep(800);

        setActiveLine(null);
    };

    return (
        <div className="w-full max-w-6xl mx-auto space-y-8 p-4">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Left: Interactive State */}
                <div className="space-y-6">

                    {/* User Wallet */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 relative">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Coins className="text-yellow-400" /> User Wallet
                        </h3>
                        <div className="text-3xl font-mono mb-4 text-white">
                            {userBalance} ETH
                        </div>
                        <button
                            onClick={buyItem}
                            disabled={activeLine !== null}
                            className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold text-white transition-colors flex items-center justify-center gap-2"
                        >
                            <ShoppingBag className="w-5 h-5" />
                            Buy Item ({price} ETH)
                        </button>
                    </div>

                    {/* Contract State */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 relative">
                        <div className="absolute top-4 right-4 text-xs text-gray-500 font-mono">
                            Address: 0x71C...9A
                        </div>
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Scroll className="text-purple-400" /> Vending Machine Contract
                        </h3>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-black/30 p-4 rounded-lg text-center border border-white/5">
                                <div className="text-gray-400 text-xs uppercase mb-1">Contract Balance</div>
                                <div className="text-2xl font-mono text-green-400">{contractBalance} ETH</div>
                            </div>
                            <div className="bg-black/30 p-4 rounded-lg text-center border border-white/5">
                                <div className="text-gray-400 text-xs uppercase mb-1">Inventory</div>
                                <div className="text-2xl font-mono text-blue-400">{inventory} Items</div>
                            </div>
                        </div>
                    </div>

                    {/* Logs */}
                    <div className="bg-black border border-white/10 rounded-xl p-4 font-mono text-sm h-48 overflow-hidden relative">
                        <div className="absolute top-2 right-2 text-zinc-700">
                            <Terminal className="w-4 h-4" />
                        </div>
                        <div className="space-y-1 text-green-500/80">
                            {logs.map((log, i) => (
                                <div key={i} className="opacity-80">{log}</div>
                            ))}
                            {logs.length === 0 && <span className="text-gray-700">Waiting for interaction...</span>}
                        </div>
                    </div>
                </div>

                {/* Right: Code Visualization */}
                <div className="bg-[#1e1e1e] border border-white/10 rounded-xl overflow-hidden flex flex-col">
                    <div className="bg-[#2d2d2d] px-4 py-2 text-xs text-gray-400 flex items-center gap-2 border-b border-black/20">
                        <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                        </div>
                        <span>VendingMachine.sol</span>
                    </div>

                    <div className="p-6 font-mono text-sm md:text-base overflow-x-auto flex-grow">
                        <CodeLine num={1} active={activeLine === 1} code="function purchaseItem() public payable {" />
                        <CodeLine num={2} active={activeLine === 2} code="    require(msg.value >= 2 ether);" Indent={1} />
                        <CodeLine num={3} active={activeLine === 3} code="    require(inventory > 0);" Indent={1} />
                        <CodeLine num={4} active={activeLine === 4} code="    " />
                        <CodeLine num={4} active={activeLine === 4} code="    // Transfer logic handled by payable" Indent={1} comment />
                        <CodeLine num={5} active={activeLine === 5} code="    contractBalance += msg.value;" Indent={1} />
                        <CodeLine num={6} active={activeLine === 6} code="    inventory--;" Indent={1} />
                        <CodeLine num={7} active={activeLine === 7} code="    emit Sold(msg.sender);" Indent={1} />
                        <CodeLine num={8} active={activeLine === 8} code="}" />
                    </div>
                    <div className="p-4 bg-blue-900/10 border-t border-blue-500/20 text-xs text-blue-300 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-blue-400 flex-shrink-0" />
                        <p>
                            Code relies on exact logic. "Code is Law". If there's a bug here,
                            it's permanent unless the contract is upgradeable.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}

function CodeLine({ num, active, code, Indent = 0, comment = false }: { num: number, active: boolean, code: string, Indent?: number, comment?: boolean }) {
    return (
        <div className={cn(
            "flex items-center gap-4 py-1 px-2 -mx-2 rounded transition-colors",
            active ? "bg-blue-500/20" : "hover:bg-white/5"
        )}>
            <span className="text-gray-600 select-none w-6 text-right">{num}</span>
            <span className={cn(
                "font-mono",
                active ? "text-blue-100 font-bold" : (comment ? "text-green-600/70" : "text-gray-300")
            )} style={{ paddingLeft: `${Indent * 1.5}rem` }}>
                {code}
            </span>
            {active && (
                <motion.span
                    layoutId="active-indicator"
                    className="ml-auto text-blue-400 text-xs font-bold uppercase tracking-wider"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    Exec
                </motion.span>
            )}
        </div>
    );
}
