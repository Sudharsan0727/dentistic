"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Heart, Microscope, Monitor, Sparkles, Stethoscope, Zap } from "lucide-react";

const services = [
    {
        id: "01",
        title: "General Dentistry",
        description: "Comprehensive diagnostics and preventative care ensuring your foundation remains strong.",
        icon: Stethoscope,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
        hover: "group-hover:bg-blue-500",
        border: "group-hover:border-blue-500/50"
    },
    {
        id: "02",
        title: "Aesthetic Design",
        description: "Smile transformations crafted with artistic precision—veneers, whitening, and bonding.",
        icon: Sparkles,
        color: "text-purple-500",
        bg: "bg-purple-500/10",
        hover: "group-hover:bg-purple-500",
        border: "group-hover:border-purple-500/50"
    },
    {
        id: "03",
        title: "Orthodontics",
        description: "Invisible aligners and modern correction systems for perfect functional harmony.",
        icon: Zap,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
        hover: "group-hover:bg-emerald-500",
        border: "group-hover:border-emerald-500/50"
    },
    {
        id: "04",
        title: "Implantology",
        description: "The gold standard in tooth replacement, restoring full function and natural aesthetics.",
        icon: Microscope,
        color: "text-orange-500",
        bg: "bg-orange-500/10",
        hover: "group-hover:bg-orange-500",
        border: "group-hover:border-orange-500/50"
    },
    {
        id: "05",
        title: "Digital Imaging",
        description: "Ultra-low radiation 3D scanning for instant, accurate, and safe diagnosis.",
        icon: Monitor,
        color: "text-cyan-500",
        bg: "bg-cyan-500/10",
        hover: "group-hover:bg-cyan-500",
        border: "group-hover:border-cyan-500/50"
    },
    {
        id: "06",
        title: "Wellness Plans",
        description: "Tailored long-term strategies to maintain your oral health for a lifetime.",
        icon: Heart,
        color: "text-pink-500",
        bg: "bg-pink-500/10",
        hover: "group-hover:bg-pink-500",
        border: "group-hover:border-pink-500/50"
    },
];

export function Services() {
    return (
        <section id="services" className="py-32 bg-white dark:bg-slate-950 relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
                    <div className="max-w-2xl">
                        <span className="text-primary font-bold uppercase tracking-widest text-xs mb-3 block">Clinical Excellence</span>
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                            Curated Treatments for <br />
                            <span className="text-slate-400">Optimal Health.</span>
                        </h2>
                    </div>
                    <button className="hidden md:flex items-center gap-2 text-slate-900 dark:text-white font-bold border-b border-slate-300 pb-1 hover:border-primary hover:text-primary transition-colors">
                        View Full Menu <ArrowUpRight size={18} />
                    </button>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className={`group relative p-8 rounded-[2rem] bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 transition-all duration-500 hover:shadow-2xl hover:shadow-black/5 hover:-translate-y-1 ${service.border}`}
                        >
                            {/* Hover Gradient Background */}
                            <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-[2rem] ${service.hover}`} />

                            <div className="flex justify-between items-start mb-8">
                                <div className={`w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center ${service.color} group-hover:scale-110 transition-transform duration-500`}>
                                    <service.icon size={28} strokeWidth={1.5} />
                                </div>
                                <span className="font-display font-bold text-slate-200 dark:text-slate-800 text-4xl group-hover:text-slate-300 dark:group-hover:text-slate-700 transition-colors">
                                    {service.id}
                                </span>
                            </div>

                            <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-3 group-hover:translate-x-1 transition-transform">
                                {service.title}
                            </h3>

                            <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
                                {service.description}
                            </p>

                            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                Learn more <ArrowUpRight size={16} className="text-primary" />
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <button className="inline-flex items-center gap-2 text-slate-900 dark:text-white font-bold border-b border-slate-300 pb-1">
                        View Full Menu <ArrowUpRight size={18} />
                    </button>
                </div>

            </div>
        </section>
    );
}
