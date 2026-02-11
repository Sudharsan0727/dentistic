"use client";

import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone, Sparkles, Facebook, Instagram, Twitter, Linkedin, ArrowRight, MessageSquare, Shield, Activity, Globe } from "lucide-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white dark:bg-slate-950 pt-24 pb-12 overflow-hidden border-t border-slate-100 dark:border-slate-900">
            <div className="max-w-7xl mx-auto px-6">

                {/* Top Quick Actions Bar */}
                <div className="flex flex-wrap items-center justify-between gap-8 mb-24 p-8 md:p-12 rounded-[3.5rem] bg-slate-900 dark:bg-slate-900 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,rgba(0,168,241,0.2)_0%,transparent_50%)]" />

                    <div className="relative z-10">
                        <h4 className="text-2xl md:text-3xl font-display font-bold mb-2">Experience the DentiCare <span className="text-primary italic">Standard.</span></h4>
                        <p className="text-slate-400 text-sm">International clinical excellence, localized for your comfort.</p>
                    </div>

                    <div className="relative z-10 flex flex-wrap gap-4">
                        <button className="px-8 py-4 rounded-2xl bg-primary hover:bg-primary-dark text-white font-bold transition-all flex items-center gap-2 shadow-xl shadow-primary/20">
                            Book Now <ArrowRight size={18} />
                        </button>
                        <button className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold transition-all flex items-center gap-2">
                            <MessageSquare size={18} /> Live Support
                        </button>
                    </div>
                </div>

                {/* Main Content: The Editorial Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">

                    {/* Brand Pillar */}
                    <div className="lg:col-span-4">
                        <div className="flex items-center gap-3 mb-10">
                            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
                                <Sparkles className="text-white w-6 h-6" />
                            </div>
                            <span className="text-3xl font-display font-bold text-slate-900 dark:text-white">
                                DentiCare<span className="text-primary">.</span>
                            </span>
                        </div>
                        <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm mb-12">
                            A boutique clinical collective dedicated to the intersection of oral health and aesthetic symmetry.
                        </p>

                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-4 text-slate-900 dark:text-white font-bold text-sm">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Now Accepting New Patients
                            </div>
                            <div className="flex items-center gap-4 text-slate-400 font-bold text-sm">
                                <Shield size={16} className="text-primary" /> Certified HIPAA Secure Practice
                            </div>
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <div className="lg:col-span-5 grid grid-cols-2 gap-12">
                        <div>
                            <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 dark:text-slate-700 mb-8">Navigation</h5>
                            <ul className="space-y-4">
                                {["Our Concept", "Clinical Case Studies", "Pricing & Plans", "Insurance Guide", "Privacy Network"].map(item => (
                                    <li key={item}>
                                        <a href="#" className="group flex items-center gap-3 text-slate-600 dark:text-slate-400 hover:text-primary transition-colors font-medium">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary scale-0 group-hover:scale-100 transition-transform" />
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 dark:text-slate-700 mb-8">Specialties</h5>
                            <ul className="space-y-4">
                                {["Advanced Implants", "Digital Smile Design", "Sleep Apnea Therapy", "Orthodontic Aligners", "Pediatric Elite"].map(item => (
                                    <li key={item}>
                                        <a href="#" className="group flex items-center gap-3 text-slate-600 dark:text-slate-400 hover:text-primary transition-colors font-medium">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary scale-0 group-hover:scale-100 transition-transform" />
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Contact & Hours */}
                    <div className="lg:col-span-3">
                        <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 dark:text-slate-700 mb-8">Clinic Desk</h5>

                        <div className="space-y-8">
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Address</span>
                                <p className="text-slate-900 dark:text-white font-bold leading-relaxed">
                                    123 Medical Center Way<br />
                                    San Francisco, CA 94103
                                </p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Inquiries</span>
                                <p className="text-slate-900 dark:text-white font-bold">+1 (555) 0123 4567</p>
                                <p className="text-primary font-bold">hello@denticare.com</p>
                            </div>
                            <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
                                <div className="flex items-center gap-3 text-slate-400 text-sm font-bold">
                                    <Globe size={16} /> International Support
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Final Signature Bar */}
                <div className="pt-12 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-8">

                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mt-1">© {currentYear} DentiCare Studio</p>
                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-100 dark:border-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                            <Activity size={12} className="text-primary" /> System Online
                        </div>
                        <div className="w-px h-6 bg-slate-100 dark:bg-slate-800 hidden md:block" />
                        <span className="text-xs font-bold text-slate-500 hover:text-primary transition-colors cursor-pointer">Accessibility Guide</span>
                    </div>

                </div>
            </div>
        </footer>
    );
}
