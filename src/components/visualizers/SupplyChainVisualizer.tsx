"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Package, Truck, Store, User, CheckCircle, MapPin, QrCode } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = "manufactured" | "shipped" | "received" | "sold";

interface ProductState {
    id: string;
    name: string;
    history: {
        status: Step;
        timestamp: string;
        location: string;
        actor: string;
        txHash: string;
    }[];
}

const steps: { key: Step; label: string; icon: any; actor: string }[] = [
    { key: "manufactured", label: "Manufacturing", icon: Package, actor: "Factory" },
    { key: "shipped", label: "Shipping", icon: Truck, actor: "Logistics" },
    { key: "received", label: "Retail", icon: Store, actor: "Store" },
    { key: "sold", label: "Delivery", icon: User, actor: "Customer" },
];

export function SupplyChainVisualizer() {
    const [product, setProduct] = useState<ProductState>({
        id: "PROD-2024-88A",
        name: "Luxury Sneakers",
        history: [],
    });

    const [loadingStep, setLoadingStep] = useState<Step | null>(null);

    const performAction = async (stepKey: Step) => {
        setLoadingStep(stepKey);
        // Simulate transaction delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        const newEntry = {
            status: stepKey,
            timestamp: new Date().toLocaleTimeString(),
            location: stepKey === "manufactured" ? "New York, USA" :
                stepKey === "shipped" ? "Atlantic Ocean" :
                    stepKey === "received" ? "London, UK" : "Customer Home",
            actor: steps.find(s => s.key === stepKey)?.actor || "Unknown",
            txHash: "0x" + Math.random().toString(36).substring(2, 10) + "..."
        };

        setProduct(prev => ({
            ...prev,
            history: [...prev.history, newEntry]
        }));
        setLoadingStep(null);
    };

    const currentStepIndex = steps.findIndex(s => s.key === product.history[product.history.length - 1]?.status);
    const nextStep = steps[currentStepIndex + 1];

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8 p-4">

            {/* Product Info */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="bg-white/10 p-3 rounded-lg">
                        <QrCode className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            {product.name}
                            <span className="text-xs font-mono bg-purple-900/50 text-purple-300 px-2 py-1 rounded border border-purple-500/30">
                                {product.id}
                            </span>
                        </h2>
                        <p className="text-sm text-gray-400">Scan to verify authenticity</p>
                    </div>
                </div>
                {nextStep ? (
                    <button
                        onClick={() => performAction(nextStep.key)}
                        disabled={!!loadingStep}
                        className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold transition-colors"
                    >
                        {loadingStep === nextStep.key ? "Processing..." : `Simulate ${nextStep.actor}`}
                    </button>
                ) : (
                    <div className="px-6 py-3 bg-green-600/20 text-green-400 rounded-lg font-bold border border-green-500/30 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5" /> Delivered
                    </div>
                )}
            </div>

            {/* Timeline */}
            <div className="relative">
                {/* Connecting Line */}
                <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-zinc-800" />

                <div className="space-y-8">
                    {steps.map((step, i) => {
                        const entry = product.history.find(h => h.status === step.key);
                        const isActive = entry;
                        const isPending = loadingStep === step.key;
                        const Icon = step.icon;

                        return (
                            <motion.div
                                key={step.key}
                                initial={{ opacity: 0.5, x: -20 }}
                                animate={{ opacity: isActive ? 1 : 0.5, x: 0 }}
                                className={cn(
                                    "relative flex items-start gap-4",
                                    !isActive && !isPending && "grayscale opacity-30"
                                )}
                            >
                                {/* Node Icon */}
                                <div className={cn(
                                    "relative z-10 w-12 h-12 flex items-center justify-center rounded-full border-2 transition-colors",
                                    isActive ? "bg-zinc-900 border-green-500 text-green-400" : "bg-black border-zinc-700 text-gray-600",
                                    isPending && "border-blue-500 text-blue-400 animate-pulse"
                                )}>
                                    <Icon className="w-6 h-6" />
                                </div>

                                {/* Content */}
                                <div className={cn(
                                    "flex-1 bg-zinc-900/50 border rounded-xl p-4 transition-all",
                                    isActive ? "border-green-500/30 bg-green-900/5" : "border-zinc-800"
                                )}>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-lg">{step.label}</h3>
                                            <div className="text-sm text-gray-400 mt-1 flex items-center gap-1">
                                                <User className="w-3 h-3" /> {step.actor}
                                            </div>
                                        </div>
                                        {isActive && (
                                            <div className="text-right">
                                                <div className="text-xs text-green-400 font-mono flex items-center gap-1 justify-end">
                                                    <CheckCircle className="w-3 h-3" /> Verified
                                                </div>
                                                <div className="text-xs text-gray-500 font-mono mt-1">
                                                    {entry.timestamp}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {isActive && (
                                        <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-4 text-xs">
                                            <div>
                                                <div className="text-gray-500 mb-1 flex items-center gap-1">
                                                    <MapPin className="w-3 h-3" /> Location
                                                </div>
                                                <div className="text-gray-300">{entry.location}</div>
                                            </div>
                                            <div>
                                                <div className="text-gray-500 mb-1">Blockchain Hash</div>
                                                <a href="#" className="text-blue-400 hover:underline font-mono truncate block">
                                                    {entry.txHash}
                                                </a>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

        </div>
    );
}
