"use client";

import { NonceMinerChallenge } from "@/components/challenges/NonceMinerChallenge";
import { Pickaxe } from "lucide-react";

export default function NonceMinerPage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <header className="mb-8 text-center">
                <div className="inline-flex items-center justify-center p-3 bg-yellow-500/10 rounded-full mb-4">
                    <Pickaxe className="w-8 h-8 text-yellow-500" />
                </div>
                <h1 className="text-3xl font-bold mb-2">Challenge: The Nonce Miner</h1>
                <p className="text-gray-400">
                    Can you secure the block before time runs out?
                </p>
            </header>

            <NonceMinerChallenge />
        </div>
    );
}
