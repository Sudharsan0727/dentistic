"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Heart, Shield, Star, Smile, Sparkles, UserRoundCheck } from "lucide-react";
import Image from "next/image";

export function About() {
    const features = [
        "Advanced Digital Imaging",
        "Sedation Dentistry Available",
        "Over 15 Years of Experience",
        "Family-Friendly Environment"
    ];

    return (
        <section id="about" className="py-24 bg-slate-50 dark:bg-slate-950 overflow-hidden relative">
            {/* Animated Background Icons */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: [0.08, 0.15, 0.08],
                            y: [0, -30, 0],
                            x: Math.sin(i) * 20
                        }}
                        transition={{
                            duration: 5 + i,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.5
                        }}
                        className="absolute text-primary"
                        style={{
                            top: `${10 + (i * 15)}%`,
                            left: `${5 + (i * 18) + (i % 2 === 0 ? 10 : -10)}%`,
                        }}
                    >
                        {i % 4 === 0 && (
                            <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="opacity-80">
                                <path d="M7 2h10a2 2 0 0 1 2 2v2c0 2-2 3-2 5s2 4 2 9c0 1-1 2-2 2h-1a2 2 0 0 1-2-2c0-2-1-3-2-3s-2 1-2 3a2 2 0 0 1-2 2H7c-1 0-2-1-2-2 0-5 2-4 2-9s-2-3-2-5v-2a2 2 0 0 1 2-2z" />
                                <path d="M12 16v6" stroke="currentColor" strokeWidth="2" />
                            </svg>
                        )}
                        {i % 4 === 1 && <Sparkles size={48} strokeWidth={1.5} className="opacity-60" />}
                        {i % 4 === 2 && <Shield size={56} strokeWidth={1.5} className="opacity-50" />}
                        {i % 4 === 3 && <Smile size={52} strokeWidth={1.5} className="opacity-70" />}
                    </motion.div>
                ))}
            </div>
            <div className="max-w-7xl mx-auto px-6">

                {/* Intro Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-primary font-bold uppercase tracking-widest text-xs mb-3 block">About Us</span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6">
                        Excellence in <span className="text-primary">Every Smile.</span>
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                        DentiCare is a sanctuary for oral health where cutting-edge technology meets compassionate, personalized care. We don't just treat patients; we build lifelong relationships.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative">

                    {/* Visual Collage */}
                    <div className="relative h-[600px] w-full">
                        {/* Background Blob */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full blur-3xl -z-10" />

                        {/* Image 1: Reception / Interior */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="absolute top-0 left-0 w-3/4 h-3/5 rounded-[3rem] overflow-hidden shadow-2xl z-10"
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1542614471-001ccf2b449c?auto=format&fit=crop&q=80&w=800"
                                alt="Modern Reception"
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </motion.div>

                        {/* Image 2: Doctor / Patient Interaction */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="absolute bottom-0 right-0 w-3/5 h-3/5 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white dark:border-slate-900 z-20"
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800"
                                alt="Doctor Patient Care"
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </motion.div>

                        {/* Floating Metric Badge */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.4, type: "spring" }}
                            className="absolute bottom-8 -left-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 py-4 rounded-full shadow-2xl z-30 flex items-center gap-4 border border-white/60 dark:border-slate-700"
                        >
                            <div className="bg-primary/20 p-3 rounded-full text-primary">
                                <Smile size={24} strokeWidth={2.5} />
                            </div>
                            <div>
                                <p className="text-xl font-bold text-slate-900 dark:text-white leading-none">12,000+</p>
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Smiles Transformed</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Content Section */}
                    <div className="pt-10">
                        <div className="space-y-12">
                            {/* Feature Block 1 */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="flex gap-6"
                            >
                                <div className="mt-1 w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 shadow-lg flex items-center justify-center text-primary flex-shrink-0">
                                    <UserRoundCheck size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2">Patient-Centric Approach</h3>
                                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                        We listen first. Your comfort, concerns, and goals drive every decision we make. Experience dentistry designing entirely around you.
                                    </p>
                                </div>
                            </motion.div>

                            {/* Feature Block 2 */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="flex gap-6"
                            >
                                <div className="mt-1 w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 shadow-lg flex items-center justify-center text-primary flex-shrink-0">
                                    <Shield size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2">Uncompromising Safety</h3>
                                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                        Our sterilization protocols exceed industry standards. From air purification to single-use instruments, your safety is our top priority.
                                    </p>
                                </div>
                            </motion.div>

                            {/* Checklist */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-200 dark:border-slate-800"
                            >
                                {features.map((item) => (
                                    <div key={item} className="flex items-center gap-2 group">
                                        <div className="bg-primary/10 rounded-full p-1 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                            <Check size={12} strokeWidth={3} />
                                        </div>
                                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{item}</span>
                                    </div>
                                ))}
                            </motion.div>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-xl font-bold shadow-lg shadow-black/20 hover:shadow-xl transition-shadow mt-6"
                            >
                                Learn More About Us <ArrowRight size={18} />
                            </motion.button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
