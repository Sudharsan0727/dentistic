"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Sparkles, ShieldCheck, ArrowRight, Zap, Microscope, Smile } from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Bespoke Consultation",
        description: "We begin with a deep dive into your oral architecture and aesthetic goals, using 3D digital mapping to understand your unique smile.",
        icon: Search,
        color: "from-sky-500 to-blue-600"
    },
    {
        number: "02",
        title: "Digital Blueprinting",
        description: "See your results before we even begin. We simulate your new smile with AI-driven software, ensuring every detail matches your facial harmony.",
        icon: PenTool,
        color: "from-blue-500 to-indigo-600"
    },
    {
        number: "03",
        title: "Precision Execution",
        description: "Our specialists perform your treatment in a private, high-tech atelier using minimally invasive techniques and Swiss-grade materials.",
        icon: Microscope,
        color: "from-indigo-500 to-purple-600"
    },
    {
        number: "04",
        title: "Signature Preservation",
        description: "We don't just create smiles; we sustain them. Enjoy a lifetime of confidence with our boutique maintenance and signature care plans.",
        icon: ShieldCheck,
        color: "from-purple-500 to-pink-600"
    }
];

export function Journey() {
    return (
        <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-4"
                        >
                            <Zap size={12} /> The DentiCare Process
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-display font-medium text-slate-900 dark:text-white leading-tight">
                            The Path to <br />
                            <span className="text-primary italic">Signature Perfection.</span>
                        </h2>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 max-w-sm text-sm font-medium leading-relaxed">
                        We've redefined the clinical experience into a seamless journey of discovery, design, and transformation.
                    </p>
                </div>

                {/* Journey Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">

                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-[15%] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-primary/20 via-primary/5 to-transparent z-0" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative z-10 group"
                        >
                            {/* Number Accent */}
                            <div className="text-6xl font-display font-black text-slate-50 dark:text-slate-900 absolute -top-10 -left-4 group-hover:text-primary/10 transition-colors duration-500">
                                {step.number}
                            </div>

                            <div className="pt-8 flex flex-col h-full">
                                {/* Icon Container */}
                                <div className={`w-16 h-16 rounded-[2rem] bg-gradient-to-br ${step.color} p-0.5 mb-8 group-hover:rotate-6 transition-transform duration-500 shadow-xl shadow-primary/10`}>
                                    <div className="w-full h-full rounded-[1.9rem] bg-white dark:bg-slate-900 flex items-center justify-center text-slate-900 dark:text-white group-hover:bg-transparent group-hover:text-white transition-all">
                                        <step.icon size={24} />
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-primary transition-colors">
                                    {step.title}
                                </h3>

                                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6 flex-grow font-medium">
                                    {step.description}
                                </p>

                                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-300 group-hover:text-primary transition-all">
                                    Explore Phase <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Trust Signifier */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mt-24 p-8 rounded-[3rem] bg-slate-50 dark:bg-slate-900 flex flex-wrap items-center justify-center gap-12 border border-slate-100 dark:border-slate-800"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                            <Smile size={20} />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">100% Painless Protocol</span>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-slate-200" />
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <Microscope size={20} />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Swiss Medical Materials</span>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-slate-200" />
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <ShieldCheck size={20} />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Lifetime Workmanship Warranty</span>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
