"use client";

import { motion } from "framer-motion";
import { Star, Quote, MessageSquareHeart, Sparkles } from "lucide-react";

const reviews = [
    {
        name: "James Anderson",
        role: "Cosmetic Dentistry",
        text: "The technology here is mind-blowing. They showed me my future smile in 3D before even starting. The result? Better than the preview!",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
        rating: 5,
        color: "bg-blue-50/50 dark:bg-blue-900/10"
    },
    {
        name: "Elena Rossi",
        role: "Dental Implants",
        text: "I traveled from out of state just for this clinic. Their reputation is well-deserved. The team made me feel incredibly safe.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
        rating: 5,
        color: "bg-cyan-50/50 dark:bg-cyan-900/10"
    },
    {
        name: "Robert Wilson",
        role: "Orthodontics",
        text: "Six months on and my progress is ahead of schedule. The clear aligners are invisible and the digital tracking is a game-changer.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
        rating: 5,
        color: "bg-indigo-50/50 dark:bg-indigo-900/10"
    },
    {
        name: "Sophia Chen",
        role: "Emergency Care",
        text: "They saw me on a Sunday night when I had a cracked tooth. Immediate relief and a permanent fix within hours. Truly lifesavers!",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
        rating: 5,
        color: "bg-sky-50/50 dark:bg-sky-900/10"
    },
];

// Duplicate for seamless loop
const allReviews = [...reviews, ...reviews, ...reviews];

export function Testimonials() {
    return (
        <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden relative">

            {/* Background Atmosphere */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,168,241,0.03)_0%,transparent_70%)] pointer-events-none" />

            <div className="relative z-10">

                {/* Header Container */}
                <div className="max-w-7xl mx-auto px-6 mb-20">
                    <div className="text-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-6"
                        >
                            <Sparkles size={14} /> Real Patient Experiences
                        </motion.div>
                        <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                            Trusted by thousands of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600 italic">Happy Smiles.</span>
                        </h2>
                    </div>
                </div>

                {/* Auto-Scrolling Ticker Row 1 */}
                <div className="flex overflow-hidden group select-none relative">
                    {/* Gradient Fades for edges */}
                    <div className="absolute left-0 top-0 w-40 h-full bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-20 pointer-events-none" />
                    <div className="absolute right-0 top-0 w-40 h-full bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-20 pointer-events-none" />

                    <motion.div
                        className="flex gap-8 py-4 whitespace-nowrap"
                        animate={{ x: [0, -1920] }}
                        transition={{
                            duration: 40,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    >
                        {allReviews.map((review, idx) => (
                            <div
                                key={idx}
                                className={`flex-shrink-0 w-[400px] h-[220px] p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none ${review.color} hover:-translate-y-2 transition-transform duration-300 pointer-events-auto`}
                            >
                                <div className="flex flex-col h-full">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-white dark:ring-slate-700 shadow-md">
                                                <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-900 dark:text-white leading-none mb-1">{review.name}</h4>
                                                <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{review.role}</p>
                                            </div>
                                        </div>
                                        <Quote size={20} className="text-primary/20" />
                                    </div>

                                    <div className="flex gap-0.5 mb-4">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <Star key={i} size={12} fill="currentColor" className="text-amber-500" />
                                        ))}
                                    </div>

                                    <p className="text-slate-600 dark:text-slate-300 text-sm italic whitespace-normal line-clamp-3 leading-relaxed">
                                        "{review.text}"
                                    </p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Auto-Scrolling Ticker Row 2 (Optional - Opposite Direction) */}
                <div className="flex overflow-hidden group select-none relative mt-8 pb-12">
                    <motion.div
                        className="flex gap-8 py-4 whitespace-nowrap"
                        animate={{ x: [-1920, 0] }}
                        transition={{
                            duration: 50,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    >
                        {allReviews.map((review, idx) => (
                            <div
                                key={`row2-${idx}`}
                                className={`flex-shrink-0 w-[400px] h-[220px] p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none bg-white dark:bg-slate-900 hover:-translate-y-2 transition-transform duration-300 pointer-events-auto opacity-80 hover:opacity-100`}
                            >
                                <div className="flex flex-col h-full">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-white dark:ring-slate-700 shadow-md">
                                                <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-900 dark:text-white leading-none mb-1">{review.name}</h4>
                                                <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{review.role}</p>
                                            </div>
                                        </div>
                                        <Quote size={20} className="text-primary/20" />
                                    </div>

                                    <div className="flex gap-0.5 mb-4">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <Star key={i} size={12} fill="currentColor" className="text-amber-500" />
                                        ))}
                                    </div>

                                    <p className="text-slate-600 dark:text-slate-300 text-sm italic whitespace-normal line-clamp-3 leading-relaxed">
                                        "{review.text}"
                                    </p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Bottom Trust Badge */}
                <div className="mt-12 flex justify-center items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                    <div className="flex items-center gap-2 font-bold text-slate-400">
                        <Star size={18} fill="currentColor" /> 4.9/5 Average Rating
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                    <div className="flex items-center gap-2 font-bold text-slate-400">
                        <MessageSquareHeart size={18} fill="currentColor" /> 5,000+ Happy Patients
                    </div>
                </div>

            </div>
        </section>
    );
}
