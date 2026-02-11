"use client";

import { motion } from "framer-motion";
import { Plane, Hotel, MessageSquare, ShieldCheck, Sparkles, MapPin, Globe, CreditCard } from "lucide-react";

const conciergeServices = [
    {
        title: "Exclusive Travel Support",
        detail: "For our international patients, we coordinate seamless airport transfers and luxury chauffeur services directly to our clinic.",
        icon: Plane
    },
    {
        title: "Hotel Partnerships",
        detail: "Enjoy preferred rates at San Francisco's most prestigious 5-star hotels, located within minutes of the DentiCare Atelier.",
        icon: Hotel
    },
    {
        title: "Multilingual Care",
        detail: "Our patient coordinators speak multiple languages to ensure every clinical detail is communicated with absolute clarity.",
        icon: Globe
    },
    {
        title: "Priority Financing",
        detail: "Bespoke payment plans and international insurance coordination for a stress-free administrative experience.",
        icon: CreditCard
    }
];

export function Concierge() {
    return (
        <section className="py-24 bg-slate-900 overflow-hidden relative">
            {/* Background Texture/Accent */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

                    {/* Left: Editorial Content Block */}
                    <div className="lg:col-span-5 space-y-10">
                        <div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="inline-block py-1 px-3 rounded-full bg-white/5 text-primary-light border border-white/10 text-xs font-bold uppercase tracking-wider mb-6"
                            >
                                <Sparkles size={12} className="inline-block mr-2 text-primary" /> Global Patient Care
                            </motion.div>
                            <h2 className="text-4xl md:text-6xl font-display font-medium text-white mb-8 leading-tight">
                                Your Journey to <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-400 italic font-light">Bespoke Perfection.</span>
                            </h2>
                            <p className="text-lg text-slate-400 leading-relaxed font-medium">
                                At DentiCare, we believe clinical excellence should be matched by an effortless logistical experience. We curate every detail of your visit, especially for those traveling from across the globe.
                            </p>
                        </div>

                        {/* High-Impact Stat/Trust Box */}
                        <div className="p-8 rounded-[2.5rem] bg-white text-slate-900 shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                                <MapPin size={80} />
                            </div>
                            <h4 className="text-3xl font-display font-bold mb-2">35%</h4>
                            <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6">Of our patients travel internationally</p>
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 overflow-hidden">
                                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="avatar" />
                                    </div>
                                ))}
                                <div className="w-8 h-8 rounded-full border-2 border-white bg-primary text-white text-[10px] flex items-center justify-center font-bold">
                                    +5k
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Feature Mosaic */}
                    <div className="lg:col-span-7">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {conciergeServices.map((service, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="p-8 rounded-[3rem] bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 hover:border-primary/50 transition-all duration-500 group"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 mb-8">
                                        <service.icon size={28} />
                                    </div>
                                    <h5 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{service.title}</h5>
                                    <p className="text-sm text-slate-400 leading-relaxed font-medium">
                                        {service.detail}
                                    </p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Bottom CTA bar */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="mt-8 p-1 rounded-[3rem] bg-gradient-to-r from-primary/20 via-sky-500/20 to-transparent border border-white/5 flex items-center justify-between pl-8 pr-2 py-2"
                        >
                            <span className="text-xs font-bold text-slate-300 uppercase tracking-widest hidden md:inline">Ready to plan your clinical visit?</span>
                            <button className="bg-white text-slate-900 px-8 py-4 rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-primary hover:text-white transition-all">
                                Connect with a Coordinator
                            </button>
                        </motion.div>
                    </div>

                </div>

            </div>
        </section>
    );
}
