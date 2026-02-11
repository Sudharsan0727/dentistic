"use client";

import { motion } from "framer-motion";
import { Cpu, Scan, Box, Layers, Sparkles, Binary, Database, Network } from "lucide-react";

const techStack = [
    {
        title: "AI Smile Architect",
        detail: "Digital simulation using neural networks to predict facial harmony and tooth alignment before the first procedure.",
        icon: Binary,
        tag: "Artificial Intelligence"
    },
    {
        title: "3D Bio-Printing",
        detail: "On-site Swiss-grade 3D printing for immediate, perfectly fitted veneers and temporary restorations.",
        icon: Box,
        tag: "Micromanufacturing"
    },
    {
        title: "Spectral Imaging",
        detail: "Non-invasive laser diagnostics that detect structural anomalies long before they become visible to the human eye.",
        icon: Scan,
        tag: "Laser Science"
    }
];

export function Innovation() {
    return (
        <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                <div className="flex flex-col lg:flex-row gap-16 lg:items-center">

                    {/* Left Side: Visual Innovation Block */}
                    <div className="lg:w-1/2 relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="relative aspect-square rounded-[4rem] overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1200"
                                className="w-full h-full object-cover"
                                alt="Innovation Hub"
                            />
                            {/* Glass overlay with data points */}
                            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] p-12 flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white">
                                        <Cpu size={32} />
                                    </div>
                                    <div className="px-4 py-2 rounded-full bg-primary/80 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-white">
                                        Live Pulse: 100% Precision
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <h4 className="text-3xl font-display font-medium text-white leading-tight">
                                        The Future is <br />
                                        <span className="italic">Digitally Scripted.</span>
                                    </h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
                                            <p className="text-[10px] text-slate-300 uppercase font-bold mb-1">Success Rate</p>
                                            <p className="text-2xl font-display font-bold text-white">99.8%</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
                                            <p className="text-[10px] text-slate-300 uppercase font-bold mb-1">Precision</p>
                                            <p className="text-2xl font-display font-bold text-white">0.02μm</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating elements */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-sky-400/20 blur-[80px] rounded-full" />
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-400/20 blur-[80px] rounded-full" />
                    </div>

                    {/* Right Side: Detailed Tech Stack */}
                    <div className="lg:w-1/2 space-y-12">
                        <div>
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="inline-block py-1 px-3 rounded-full bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300 text-xs font-bold uppercase tracking-wider mb-6"
                            >
                                <Network size={12} className="inline-block mr-2" /> Technological Mastery
                            </motion.div>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                                Where Biological Art <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-500">Meets Pure Logic.</span>
                            </h2>
                            <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
                                Our clinic is a laboratory of perfection. We've removed the margin for human error by integrating aerospace-grade diagnostic and manufacturing tech.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {techStack.map((tech, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group p-8 rounded-[2.5rem] bg-slate-50 dark:bg-slate-900/50 border border-transparent hover:border-sky-200 dark:hover:border-sky-800 transition-all duration-500 hover:shadow-2xl hover:shadow-sky-100 dark:hover:shadow-none"
                                >
                                    <div className="flex gap-6">
                                        <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-primary shadow-sm group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                            <tech.icon size={28} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h5 className="text-lg font-bold text-slate-900 dark:text-white leading-none">{tech.title}</h5>
                                                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{tech.tag}</span>
                                            </div>
                                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                                                {tech.detail}
                                            </p>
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
