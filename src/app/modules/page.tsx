import Link from "next/link";
import { Book, Database, Key, Send, Box, Globe, ArrowRightLeft } from "lucide-react";

const modules = [
    {
        id: "basics",
        title: "The Ledger",
        description: "Understand how a distributed ledger works with our interactive notebook.",
        icon: <Database className="w-8 h-8 text-blue-400" />,
        href: "/modules/basics",
        difficulty: "Beginner",
    },
    {
        id: "wallets",
        title: "Wallets & Keys",
        description: "Generate your own keys and see how they protect your assets.",
        icon: <Key className="w-8 h-8 text-purple-400" />,
        href: "/modules/wallets",
        difficulty: "Beginner",
    },
    {
        id: "transactions",
        title: "Transactions",
        description: "Build and broadcast a transaction to the network.",
        icon: <Send className="w-8 h-8 text-green-400" />,
        href: "/modules/transactions",
        difficulty: "Intermediate",
    },
    {
        id: "contracts",
        title: "Smart Contracts",
        description: "Deploy a simple vending machine contract.",
        icon: <Book className="w-8 h-8 text-orange-400" />,
        href: "/modules/contracts",
        difficulty: "Advanced",
    },
    {
        id: "supplychain",
        title: "Real World: Supply Chain",
        description: "Track authentic products from factory to customer.",
        icon: <Box className="w-8 h-8 text-cyan-400" />,
        href: "/modules/supplychain",
        difficulty: "Real World",
    },
    {
        id: "web3",
        title: "Web3 & DApps",
        description: "Login with your wallet and interact with decentralized apps.",
        icon: <Globe className="w-8 h-8 text-pink-400" />,
        href: "/modules/web3",
        difficulty: "Ecosystem",
    },
    {
        id: "bridges",
        title: "Cross-Chain Bridges",
        description: "Move assets between different blockchains.",
        icon: <ArrowRightLeft className="w-8 h-8 text-indigo-400" />,
        href: "/modules/bridges",
        difficulty: "Advanced",
    },
];

export default function ModulesPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8">Learning Modules</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {modules.map((module) => (
                    <Link key={module.id} href={module.href} className="group block p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all hover:scale-[1.02]">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                                {module.icon}
                            </div>
                            <span className="text-xs font-medium px-2 py-1 bg-white/10 rounded-full text-gray-300">
                                {module.difficulty}
                            </span>
                        </div>
                        <h2 className="text-xl font-bold mb-2">{module.title}</h2>
                        <p className="text-gray-400 text-sm">{module.description}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
