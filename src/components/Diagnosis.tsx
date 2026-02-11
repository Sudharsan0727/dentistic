"use client";

import { motion } from "framer-motion";
import {
    Stethoscope,
    HeartHandshake,
    Wallet,
    PhoneCall,
    MessageCircleHeart,
    Cpu,
    CheckCircle2
} from "lucide-react";
import Image from "next/image";

const allFeatures = [
    {
        title: "Experienced Doctor",
        description: "Leading experts providing compassionate, world-class dental care.",
        icon: Stethoscope,
    },
    {
        title: "Personalized Care",
        description: "Tailored treatment plans designed specifically for your unique smile.",
        icon: HeartHandshake,
    },
    {
        title: "Emergency Services",
        description: "24/7 support for immediate pain relief and urgent dental issues.",
        icon: PhoneCall,
    },
    {
        title: "Latest Technology",
        description: "State-of-the-art equipment for precise, painless diagnostics.",
        icon: Cpu,
    },
];

export function Diagnosis() {
    return (
        <section className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">

            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sky-100/50 dark:bg-sky-900/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-100/50 dark:bg-cyan-900/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Side: 3D Tooth Image with Lens & Orbitals */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative flex justify-center lg:justify-center"
                    >
                        {/* Centered Graphic Container */}
                        <div className="relative w-[450px] h-[450px] flex items-center justify-center">

                            {/* Orbitals */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                {[...Array(3)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="absolute border-[2px] border-sky-200/60 dark:border-sky-700/30 rounded-[100%]"
                                        style={{
                                            width: `${480 + i * 50}px`,
                                            height: `${480 + i * 50}px`,
                                            opacity: 0.5 - i * 0.1
                                        }}
                                        animate={{
                                            rotate: [0, 360],
                                            scale: [1, 1.02, 1]
                                        }}
                                        transition={{
                                            rotate: { duration: 20 + i * 5, repeat: Infinity, ease: "linear" },
                                            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                                        }}
                                    >
                                        <div className="absolute top-0 left-1/2 w-4 h-4 bg-sky-400 rounded-full blur-[4px] shadow-[0_0_15px_#38bdf8]" />
                                    </motion.div>
                                ))}
                            </div>

                            {/* Central Glow */}
                            <div className="absolute inset-0 bg-sky-400/20 blur-[100px] rounded-full" />

                            {/* Lens Image */}
                            <motion.div
                                className="w-96 h-96 rounded-full border-[12px] border-white/80 dark:border-slate-800/80 shadow-2xl bg-white relative overflow-hidden z-20 backdrop-blur-xl"
                            >
                                <Image
                                    src="/img/tooth_clean_1.jpg"
                                    alt="Diagnosis Model"
                                    fill
                                    className="object-cover scale-110"
                                />
                                {/* Glass Reflection */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-transparent opacity-70" />
                            </motion.div>

                            {/* Floating Badge */}
                            <div className="absolute -bottom-8 -right-8 z-30 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce-slow">
                                <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full text-green-600 dark:text-green-400">
                                    <CheckCircle2 size={24} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-white">Clinically Proven</p>
                                    <p className="text-xs text-slate-500">100% Safe & Effective</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side: Content & Features */}
                    <div className="space-y-10">
                        <div className="text-center lg:text-left">
                            <span className="inline-block py-1 px-3 rounded-full bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300 text-xs font-bold uppercase tracking-wider mb-4">
                                Premium Dental Care
                            </span>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                                Advanced Diagnosis & <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-500">
                                    Precision Treatment
                                </span>
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                                Experience the future of dentistry with our state-of-the-art diagnostic tools and personalized treatment plans designed for your perfect smile.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {allFeatures.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-6 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-100 dark:border-slate-700 hover:bg-white hover:border-sky-200 dark:hover:border-sky-700 hover:shadow-lg transition-all duration-300 group"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="bg-gradient-to-br from-sky-500 to-cyan-500 p-3 rounded-xl text-white shadow-lg shadow-sky-500/20 group-hover:scale-110 transition-transform duration-300">
                                            <item.icon size={20} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">{item.title}</h3>
                                            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.description}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
