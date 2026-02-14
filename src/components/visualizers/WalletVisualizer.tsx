"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Key, Shield, Check, X, RefreshCw, PenTool, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock crypto for demonstration
const generateKeyPair = () => {
    const privateKey = "priv_" + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    // In reality, public key is mathematically derived. Here we mock it.
    const publicKey = "pub_" + btoa(privateKey).substring(0, 20) + "...";
    return { privateKey, publicKey };
};

export function WalletVisualizer() {
    const [keys, setKeys] = useState<{ privateKey: string; publicKey: string } | null>(null);
    const [message, setMessage] = useState("Hello Blockchain!");
    const [signature, setSignature] = useState<string | null>(null);
    const [verificationResult, setVerificationResult] = useState<boolean | null>(null);

    const handleGenerateKeys = () => {
        setKeys(generateKeyPair());
        setSignature(null);
        setVerificationResult(null);
    };

    const handleSign = () => {
        if (!keys) return;
        // Mock signature
        const mockSig = "sig_" + btoa(message + keys.privateKey).substring(0, 30);
        setSignature(mockSig);
        setVerificationResult(null);
    };

    const handleVerify = () => {
        if (!keys || !signature) return;
        // Mock verification
        // valid if signature matches what we expect from (message + privateKey)
        // But since we don't have privateKey in verify step usually, we simulate:
        // real verify checks if sig was made by private key corresponding to public key for this message.

        // For this simulation/game:
        const expectedSigPart = btoa(message + keys.privateKey).substring(0, 30);
        const isValid = signature.includes(expectedSigPart);
        // Wait, if I regenerate keys, signature should be invalid for old keys?
        // My mock sig depends on privateKey.

        // Let's just say: successful if signature exists and matches current message/key pair logic
        // We want to demonstrate that modifying the message invalidates the signature.

        const recomputedSig = "sig_" + btoa(message + keys.privateKey).substring(0, 30);
        setVerificationResult(signature === recomputedSig);
    };

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8 p-4">

            {/* Step 1: Generate Keys */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <Key className="text-purple-400" />
                        1. Your Digital Identity
                    </h3>
                    <button
                        onClick={handleGenerateKeys}
                        className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-md font-medium transition-colors"
                    >
                        <RefreshCw className="w-4 h-4" />
                        <span>{keys ? "Regenerate Keys" : "Generate Keys"}</span>
                    </button>
                </div>

                {keys && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="p-4 bg-red-900/10 border border-red-500/30 rounded-lg"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-red-400 font-bold text-sm uppercase tracking-wider">Private Key</span>
                                <Shield className="w-4 h-4 text-red-400" />
                            </div>
                            <code className="text-xs break-all text-red-200 block bg-black/20 p-2 rounded">
                                {keys.privateKey}
                            </code>
                            <p className="text-xs text-red-400/70 mt-2">
                                Never share this! It signs transactions.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 }}
                            className="p-4 bg-green-900/10 border border-green-500/30 rounded-lg"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-green-400 font-bold text-sm uppercase tracking-wider">Public Key</span>
                                <Key className="w-4 h-4 text-green-400" />
                            </div>
                            <code className="text-xs break-all text-green-200 block bg-black/20 p-2 rounded">
                                {keys.publicKey}
                            </code>
                            <p className="text-xs text-green-400/70 mt-2">
                                Share this! It's your address.
                            </p>
                        </motion.div>
                    </div>
                )}
            </div>

            {/* Step 2: Sign Message */}
            {keys && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
                >
                    <h3 className="text-xl font-bold flex items-center gap-2 mb-6">
                        <PenTool className="text-blue-400" />
                        2. Sign a Message
                    </h3>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                            <textarea
                                value={message}
                                onChange={(e) => {
                                    setMessage(e.target.value);
                                    setVerificationResult(null); // Reset verification on change
                                    // Note: In real life, changing message doesn't remove signature, but verify fails.
                                    // Here we keep the old signature to show it fails.
                                }}
                                className="w-full bg-black/30 border border-white/10 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <button
                            onClick={handleSign}
                            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-md font-medium transition-colors"
                        >
                            Sign Message
                        </button>

                        {signature && (
                            <div className="mt-4 p-4 bg-blue-900/10 border border-blue-500/30 rounded-lg">
                                <span className="text-blue-400 text-xs uppercase font-bold block mb-2">Digital Signature</span>
                                <code className="text-xs break-all text-blue-200">
                                    {signature}
                                </code>
                            </div>
                        )}
                    </div>
                </motion.div>
            )}

            {/* Step 3: Verify */}
            {signature && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
                >
                    <h3 className="text-xl font-bold flex items-center gap-2 mb-6">
                        <Check className="text-green-400" />
                        3. Verify Signature
                    </h3>

                    <div className="flex items-center justify-between">
                        <p className="text-gray-400 text-sm">
                            Check if the signature matches the message and public key.
                            Try changing the message above after signing!
                        </p>
                        <button
                            onClick={handleVerify}
                            className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-md font-medium transition-colors"
                        >
                            Verify
                        </button>
                    </div>

                    {verificationResult !== null && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className={cn(
                                "mt-4 p-4 rounded-lg flex items-center gap-3",
                                verificationResult ? "bg-green-900/20 text-green-400" : "bg-red-900/20 text-red-400"
                            )}
                        >
                            {verificationResult ? <CheckCircle className="w-5 h-5" /> : <X className="w-5 h-5" />}
                            <span className="font-bold">
                                {verificationResult ? "Valid Signature!" : "Invalid Signature!"}
                            </span>
                        </motion.div>
                    )}

                </motion.div>
            )}

        </div>
    );
}
