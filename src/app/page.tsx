"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Layers, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 text-center space-y-20 pb-20">

      {/* Hero Section */}
      <section className="max-w-4xl space-y-8 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            Master Blockchain <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              One Block at a Time
            </span>
          </h1>
        </motion.div>

        <motion.p
          className="text-xl text-gray-400 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Forget boring lectures. Learn blockchain technology through interactive simulations,
          real-world analogies, and hands-on experiments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Link href="/modules" className="inline-flex items-center px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-gray-200 transition-colors">
            Start Your Journey <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        <FeatureCard
          icon={<BookOpen className="w-10 h-10 text-blue-400" />}
          title="Interactive Stories"
          description="Learn complex concepts like consensus and cryptography through fun, daily-life analogies."
          delay={0.6}
        />
        <FeatureCard
          icon={<Layers className="w-10 h-10 text-purple-400" />}
          title="Visual Simulations"
          description="Watch how blocks connect, transactions verify, and miners work in real-time."
          delay={0.7}
        />
        <FeatureCard
          icon={<ShieldCheck className="w-10 h-10 text-green-400" />}
          title="Safe Playground"
          description="Experiment with wallets, keys, and smart contracts in a risk-free environment."
          delay={0.8}
        />
      </section>

    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div
      className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors text-left"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay, duration: 0.5 }}
    >
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </motion.div>
  );
}
