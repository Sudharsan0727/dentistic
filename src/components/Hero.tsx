"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Sparkles, Check, Play, Star } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

const heroImage = {
    url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000&h=1200",
    alt: "Modern Dental Clinic",
};

function Typewriter({ text }: { text: string }) {
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (!isDeleting && charIndex < text.length) {
                setDisplayText(prev => prev + text[charIndex]);
                setCharIndex(prev => prev + 1);
            } else if (isDeleting && charIndex > 0) {
                setDisplayText(prev => prev.slice(0, -1));
                setCharIndex(prev => prev - 1);
            } else if (!isDeleting && charIndex === text.length) {
                setTimeout(() => setIsDeleting(true), 2000);
            } else if (isDeleting && charIndex === 0) {
                setIsDeleting(false);
            }
        }, isDeleting ? 100 : 150);

        return () => clearTimeout(timeout);
    }, [charIndex, isDeleting, text]);

    return (
        <span className="text-primary font-bold inline-flex items-center">
            {displayText}
            <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-[2px] h-[0.9em] bg-primary ml-1"
            />
        </span>
    );
}

export function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-40 pb-16 overflow-hidden bg-white dark:bg-slate-950">
            {/* Architectural Line Art Background */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07] pointer-events-none z-0">
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="10" y1="0" x2="10" y2="100" stroke="currentColor" strokeWidth="0.1" />
                    <line x1="30" y1="0" x2="30" y2="100" stroke="currentColor" strokeWidth="0.1" />
                    <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.1" />
                    <line x1="70" y1="0" x2="70" y2="100" stroke="currentColor" strokeWidth="0.1" />
                    <line x1="90" y1="0" x2="90" y2="100" stroke="currentColor" strokeWidth="0.1" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Left: The Narrative Content */}
                <div className="order-2 lg:order-1">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 mb-4">
                            <Sparkles className="text-primary animate-pulse" size={16} />
                            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-500">Premium Oral Aesthetics</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-display font-medium text-slate-950 dark:text-white leading-[1] tracking-tight mb-4 min-h-[2.1em] flex flex-col justify-end">
                            Science with an <br />
                            <Typewriter text="Artist's Pulse." />
                        </h1>

                        <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 mb-6 leading-relaxed max-w-lg">
                            Unlock a level of care that combines advanced medical diagnostics with the delicate touch of a master sculptor. Every smile we design is a unique signature.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-5 mb-16">
                            <button className="px-10 py-5 bg-primary text-white rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-primary/30 transition-all flex items-center justify-center gap-3 active:scale-95 group">
                                Reserve Your Consult <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="px-10 py-5 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-2xl font-bold text-lg hover:scale-105 transition-all flex items-center justify-center gap-3 active:scale-95">
                                <Play size={18} fill="currentColor" /> Watch Story
                            </button>
                        </div>

                        {/* Checkmark Features */}
                        <div className="grid grid-cols-2 gap-y-6 gap-x-12">
                            {[
                                "Veneers & Aesthetics",
                                "Guided Biofilm Therapy",
                                "3D Digital Impressions",
                                "Microscopic Endodontics"
                            ].map(f => (
                                <div key={f} className="flex items-center gap-3 group">
                                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                        <Check size={14} />
                                    </div>
                                    <span className="font-bold text-sm text-slate-700 dark:text-slate-300 tracking-tight">{f}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Right: Luxury Architectural Arch Visual */}
                <div className="order-1 lg:order-2 relative flex justify-center">
                    {/* The Halo Back-glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/10 rounded-full blur-[120px] animate-pulse-slow" />

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="relative w-full max-w-[440px] aspect-[4/5] z-10"
                    >
                        {/* The Arch Frame */}
                        <div className="relative w-full h-full rounded-t-[20rem] rounded-b-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(15,118,110,0.15)] group border-8 border-white dark:border-slate-800">
                            <Image
                                src={heroImage.url}
                                alt={heroImage.alt}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-[2s]"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                        </div>

                        {/* Floating Signature Detail */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.8, duration: 0.8 }}
                            className="absolute -right-8 bottom-20 p-6 glass rounded-[2.5rem] shadow-2xl border border-white/40 max-w-[180px] z-20 group hover:-translate-y-2 transition-transform"
                        >
                            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform">
                                <Sparkles size={24} />
                            </div>
                            <p className="font-display font-bold text-lg leading-tight mb-1">Elite Lab</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed">Precision Aesthetics</p>
                        </motion.div>

                        {/* Rating Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1, duration: 0.8 }}
                            className="absolute -left-12 top-20 glass p-5 rounded-3xl shadow-xl z-20 flex items-center gap-4 border-white/60"
                        >
                            <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center text-white shadow-lg">
                                <Star size={24} fill="currentColor" />
                            </div>
                            <div>
                                <div className="flex gap-0.5 text-accent mb-0.5">
                                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={10} fill="currentColor" />)}
                                </div>
                                <p className="font-bold text-sm">5.0 Star Care</p>
                                <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Verified Rating</p>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Geometric Accents */}
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 border-2 border-primary/10 rounded-full" />
                    <div className="absolute top-0 -left-10 w-24 h-24 bg-accent/5 rounded-full blur-2xl" />
                </div>

            </div>
        </section>
    );
}
