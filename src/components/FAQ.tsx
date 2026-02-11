"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle, MessageCircle, Sparkles, ArrowRight, CheckCircle2, Phone, Ghost, User, Stethoscope } from "lucide-react";
import { useState } from "react";

const faqCategories = [
    {
        id: "general",
        name: "General Care",
        icon: Stethoscope,
        faqs: [
            { question: "How often for check-ups?", answer: "Every 6 months is the golden rule for maintaining a healthy smile and catching issues early." },
            { question: "Are X-rays safe?", answer: "Yes, our digital radiography reduces radiation by 90% compared to traditional films." },
            { question: "What is professional cleaning?", answer: "It's a deep clean that removes plaque and tartar that regular brushing can't reach, preventing gum disease." },
            { question: "How to brush correctly?", answer: "Brush twice daily for two minutes using a soft-bristled brush and fluoride toothpaste at a 45-degree angle to the gums." },
        ]
    },
    {
        id: "emergency",
        name: "Emergencies",
        icon: HelpCircle,
        faqs: [
            { question: "Persistent tooth pain?", answer: "Call us immediately. We prioritize pain relief with same-day emergency appointments." },
            { question: "Broken tooth?", answer: "Rinse with warm water and see us as soon as possible. We can often save the tooth if treated quickly." },
            { question: "Lost a filling?", answer: "Keep the area clean and avoid chewing on that side. Contact us to have it replaced to prevent sensitivity." },
            { question: "Bleeding gums?", answer: "Occasional bleeding may occur, but persistent bleeding is a sign of gingivitis. Schedule an evaluation soon." },
        ]
    },
    {
        id: "billing",
        name: "Financing",
        icon: Ghost,
        faqs: [
            { question: "Insurance accepted?", answer: "We work with most major PPO providers and offer direct billing for your convenience." },
            { question: "Payment plans?", answer: "We offer flexible monthly financing through CareCredit and our own internal interest-free plans." },
            { question: "Cost of consultation?", answer: "We offer competitive rates for initial evaluations, and many preventive services are covered 100% by insurance." },
            { question: "Membership plans?", answer: "For patients without insurance, we offer a private membership plan that includes cleanings and discounts on treatments." },
        ]
    }
];

// Re-using a specific financial icon
function CreditCardIcon(props: any) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" />
        </svg>
    )
}

export function FAQ() {
    const [activeTab, setActiveTab] = useState(0);
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section id="faq" className="py-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
            {/* Floating Animated Icons */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 left-[10%] text-primary/20 dark:text-primary/10"
            >
                <Sparkles size={40} />
            </motion.div>
            <motion.div
                animate={{ y: [0, 25, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-40 right-[15%] text-sky-400/20 dark:text-sky-400/10"
            >
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
            </motion.div>
            <motion.div
                animate={{ y: [0, -30, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-32 left-[20%] text-cyan-400/20 dark:text-cyan-400/10"
            >
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12h6M9 16h6M10 20h4a2 2 0 002-2V6a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    <path d="M6 8v8M18 8v8" />
                </svg>
            </motion.div>
            <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute top-60 right-[8%] text-primary/20 dark:text-primary/10"
            >
                <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C9.24 2 7 4.24 7 7c0 1.66.83 3.12 2.09 4.01-.02.33-.09.66-.09 1 0 2.76 2.24 5 5 5s5-2.24 5-5c0-.34-.07-.67-.09-1C20.17 10.12 21 8.66 21 7c0-2.76-2.24-5-5-5-1.03 0-1.99.32-2.78.85C12.99 2.32 12.03 2 12 2zm0 2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm4 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z" />
                </svg>
            </motion.div>

            <div className="max-w-6xl mx-auto px-6 relative z-10">

                {/* Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-6"
                    >
                        <Sparkles size={14} /> Knowledge Hub
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6">
                        Clarity for <span className="text-primary italic">Every Question.</span>
                    </h2>
                </div>

                {/* Luxury Segmented Control - "NOT IN LENGTH" */}
                <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 p-4">

                    {/* Navigation Bar */}
                    <div className="flex flex-wrap items-center justify-center gap-4 mb-8 pb-8 border-b border-slate-50 dark:border-slate-800">
                        {faqCategories.map((cat, index) => (
                            <button
                                key={cat.id}
                                onClick={() => {
                                    setActiveTab(index);
                                    setActiveIndex(0);
                                }}
                                className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-bold transition-all duration-300 ${activeTab === index
                                    ? "bg-primary text-white shadow-xl shadow-primary/20 scale-105"
                                    : "bg-slate-50 dark:bg-slate-800/50 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                                    }`}
                            >
                                {index === 2 ? <CreditCardIcon size={18} /> : <cat.icon size={18} />}
                                <span>{cat.name}</span>
                            </button>
                        ))}
                    </div>

                    {/* Content Area - Split Dashboard - Fixed Height Style */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch min-h-[400px]">

                        {/* Questions List (Left) */}
                        <div className="lg:col-span-5 space-y-3">
                            {faqCategories[activeTab].faqs.map((faq, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveIndex(index)}
                                    className={`w-full group text-left p-6 rounded-3xl transition-all duration-300 relative flex items-center justify-between ${activeIndex === index
                                        ? "bg-slate-900 text-white shadow-xl"
                                        : "bg-slate-50 dark:bg-slate-800/50 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                                        }`}
                                >
                                    <span className="font-bold pr-8">{faq.question}</span>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${activeIndex === index ? "bg-primary text-white" : "bg-white dark:bg-slate-700 text-slate-300"
                                        }`}>
                                        <Plus size={16} className={activeIndex === index ? "rotate-45" : ""} />
                                    </div>

                                    {activeIndex === index && (
                                        <motion.div
                                            layoutId="activePointer"
                                            className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-slate-900 rotate-45 hidden lg:block"
                                        />
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Immersive Answer Area (Right) */}
                        <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-800/30 rounded-[2.5rem] p-10 flex flex-col justify-center relative overflow-hidden">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={`${activeTab}-${activeIndex}`}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.4 }}
                                    className="relative z-10"
                                >
                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                                            <CheckCircle2 size={24} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Verified Resolution</p>
                                            <p className="text-xs font-bold text-slate-400">DentiCare Safety Standard</p>
                                        </div>
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-display font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                                        {faqCategories[activeTab].faqs[activeIndex].question}
                                    </h3>

                                    <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium italic">
                                        "{faqCategories[activeTab].faqs[activeIndex].answer}"
                                    </p>

                                    <div className="mt-12 flex items-center gap-8">
                                        <button className="flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-xl font-bold shadow-xl hover:bg-primary dark:hover:bg-primary hover:text-white transition-all">
                                            Book Consultation <ArrowRight size={18} />
                                        </button>
                                        <button className="text-slate-400 hover:text-primary transition-colors text-sm font-bold flex items-center gap-2 group">
                                            Ask our Team <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
                                        </button>
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            {/* Background decoration */}
                            <div className="absolute top-0 right-0 p-10 opacity-[0.03] pointer-events-none">
                                <HelpCircle size={300} strokeWidth={1} />
                            </div>
                        </div>

                    </div>
                </div>

                {/* Bottom Badges */}
                <div className="mt-12 flex flex-wrap justify-center items-center gap-10">
                    <div className="flex items-center gap-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                        <User size={20} className="text-primary" />
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">AHA Certified Resource</span>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-slate-300" />
                    <div className="flex items-center gap-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                        <MessageCircle size={20} className="text-primary" />
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">24/7 Patient Support</span>
                    </div>
                </div>

            </div>
        </section>
    );
}
