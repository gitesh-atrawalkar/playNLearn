import Link from "next/link";
import { CopyCheck, Wallet, Activity, Box, Zap, Trophy } from "lucide-react";

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-2 font-bold text-xl bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    <Zap className="text-blue-400" />
                    <span>PlayNLearn</span>
                </Link>

                <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-gray-300">
                    <Link href="/modules" className="hover:text-blue-400 transition-colors">Modules</Link>
                    <Link href="/challenges" className="hover:text-yellow-400 transition-colors flex items-center gap-1">
                        <Trophy className="w-4 h-4" /> Challenges
                    </Link>
                </div>

                <div className="flex items-center space-x-4">
                    {/* Placeholder for user profile or wallet connect */}
                    <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm font-medium transition-colors">
                        Start Learning
                    </button>
                </div>
            </div>
        </nav>
    );
}
