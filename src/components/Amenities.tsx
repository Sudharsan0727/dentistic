"use client";

import { motion } from "framer-motion";
import { Coffee, Music, Tv, Wind, ShieldCheck, Sparkles, Star, Heart } from "lucide-react";

const amenities = [
    {
        title: "Private Wellness Lounge",
        description: "Relax in our soundproof, designer lounges featuring ergonomic seating and ambient lighting designed to lower cortisol levels.",
        icon: Coffee,
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "Sensory Comfort",
        description: "Enjoy active noise-canceling headphones, warm therapeutic blankets, and curated aromatherapy to ensure a spa-like experience.",
        icon: Music,
        image: "https://images.unsplash.com/photo-1540555700478-4be289aefcf1?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "Cinematic Escapism",
        description: "Immerse yourself in your favorite Netflix series or cinematic experiences through our ceiling-mounted 4K displays during treatment.",
        icon: Tv,
        image: "https://images.unsplash.com/photo-1481833761820-0509d3217039?auto=format&fit=crop&q=80&w=800"
    },
    {
        title: "Medical Air Filtration",
        description: "Breathe the purest air. Our clinic utilizes Swiss-engineered HEPA-14 filtration systems that cycle the air every 6 minutes.",
        icon: Wind,
        image: "https://images.unsplash.com/photo-1510003314319-35ed08608d05?auto=format&fit=crop&q=80&w=800"
    }
];

export function Amenities() {
    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900/50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <div className="flex flex-col items-center text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="inline-block py-1 px-3 rounded-full bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300 text-xs font-bold uppercase tracking-wider mb-6"
                    >
                        <Sparkles size={12} className="inline-block mr-2" /> The Atelier Experience
                    </motion.div>
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 dark:text-white mb-6 leading-tight max-w-3xl">
                        Designed for Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-500 italic">Complete Serenity.</span>
                    </h2>
                    <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl">
                        We believe that luxury dentistry is as much about the environment as it is about the clinical outcome. Step into a world of curated comfort.
                    </p>
                </div>

                {/* Amenities Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {amenities.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative h-[400px] rounded-[3rem] overflow-hidden border border-white dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none"
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0">
                                <img
                                    src={item.image}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    alt={item.title}
                                />
                                <div className="absolute inset-0 bg-slate-950/60 transition-colors duration-500 group-hover:bg-slate-950/40" />
                            </div>

                            {/* Content Over Background */}
                            <div className="absolute inset-0 p-10 flex flex-col justify-end text-white">
                                <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                                    <item.icon size={24} />
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                                <p className="text-sm text-slate-300 leading-relaxed font-medium">
                                    {item.description}
                                </p>
                            </div>

                            {/* Corner Accent */}
                            <div className="absolute top-8 right-8 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <Heart size={16} fill="white" />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Trust Indicators */}
                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 bg-white dark:bg-slate-800 p-12 rounded-[3.5rem] border border-slate-100 dark:border-slate-700 shadow-sm">
                    <div className="flex flex-col items-center text-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary">
                            <Star size={28} />
                        </div>
                        <div>
                            <p className="text-lg font-bold text-slate-900 dark:text-white">5-Star Concierge</p>
                            <p className="text-xs text-slate-500">Personalized care from arrival to departure.</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center text-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary">
                            <ShieldCheck size={28} />
                        </div>
                        <div>
                            <p className="text-lg font-bold text-slate-900 dark:text-white">Hospital-Grade Safety</p>
                            <p className="text-xs text-slate-500">Pure environment with HEPA medical filtration.</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-center text-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary">
                            <Sparkles size={28} />
                        </div>
                        <div>
                            <p className="text-lg font-bold text-slate-900 dark:text-white">Bespoke Amenities</p>
                            <p className="text-xs text-slate-500">Netflix, Aromatherapy & Refreshment bar.</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
