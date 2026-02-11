"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, Smile } from "lucide-react";

export function ParallaxCTA() {
    return (
        <section className="relative py-32 flex items-center justify-center overflow-hidden">
            {/* Fixed Background Image */}
            <div
                className="absolute inset-0 bg-fixed bg-center bg-cover z-0"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000')"
                }}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-slate-900/70 z-10" />

            <div className="relative z-20 max-w-4xl mx-auto px-6 text-center text-white">


                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-6xl font-display font-medium mb-6 leading-tight"
                >
                    Ready to Reveal Your <br />
                    <span className="text-primary-400 font-bold flex items-center justify-center gap-3">
                        Best Smile? <Smile size={48} strokeWidth={2.5} />
                    </span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed"
                >
                    Join the thousands of patients who have transformed their confidence with our expert care. Schedule your consultation today.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <button className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary-600 transition-colors shadow-lg shadow-primary/30 flex items-center gap-2 group">
                        Book Appointment <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </button>

                </motion.div>
            </div>
        </section>
    );
}
