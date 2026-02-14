"use client";

import { PhishingChallenge } from "@/components/challenges/PhishingChallenge";
import { ShieldAlert } from "lucide-react";

export default function PhishingPage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <header className="mb-8 text-center">
                <div className="inline-flex items-center justify-center p-3 bg-red-500/10 rounded-full mb-4">
                    <ShieldAlert className="w-8 h-8 text-red-500" />
                </div>
                <h1 className="text-3xl font-bold mb-2">Challenge: Phishing Detector</h1>
                <p className="text-gray-400">
                    Can you spot the difference between a real transaction and a scam?
                </p>
            </header>

            <PhishingChallenge />
        </div>
    );
}
