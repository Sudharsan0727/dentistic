"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Check, Clock, MapPin, Mail, Instagram, Facebook, Twitter, ChevronDown, ShieldCheck, Zap, HeartPulse, Microscope, Smile, Stethoscope, ArrowRight, User, Phone, Info, Star, Calendar, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services", hasMegaMenu: true },
    { name: "About", href: "#about" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
];

const simpleServices = [
    { name: "Cosmetic Makeovers", icon: Smile, desc: "Aesthetic smile design" },
    { name: "Digital Orthodontics", icon: Zap, desc: "Invisalign & Aligner" },
    { name: "Dental Implants", icon: Microscope, desc: "Permanent solutions" },
    { name: "Pediatric Care", icon: HeartPulse, desc: "Gentle dental starts" },
    { name: "Emergency Relief", icon: Phone, desc: "24/7 Priority support" },
    { name: "Safety Standards", icon: ShieldCheck, desc: "Certified hygiene" }
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Prevent scrolling when drawer is open
    useEffect(() => {
        if (isDrawerOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isDrawerOpen]);

    return (
        <>
            <nav
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6",
                    isScrolled ? "py-4" : "py-6"
                )}
            >
                <div
                    className={cn(
                        "max-w-7xl mx-auto flex items-center justify-between px-8 py-3 rounded-2xl transition-all duration-500",
                        isScrolled
                            ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-xl"
                            : "bg-transparent shadow-none"
                    )}
                >
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
                            <Sparkles className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
                            Denti<span className="text-primary">Care</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-4">
                        {navLinks.map((link) => (
                            <div
                                key={link.name}
                                className="relative"
                                onMouseEnter={() => link.hasMegaMenu && setActiveMenu(link.name)}
                                onMouseLeave={() => link.hasMegaMenu && setActiveMenu(null)}
                            >
                                <Link
                                    href={link.href}
                                    className={cn(
                                        "px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-1.5",
                                        activeMenu === link.name ? "text-primary bg-primary/5" : "text-slate-600 dark:text-slate-300 hover:text-primary"
                                    )}
                                >
                                    {link.name}
                                    {link.hasMegaMenu && (
                                        <ChevronDown size={14} className={cn("transition-transform", activeMenu === link.name && "rotate-180")} />
                                    )}
                                </Link>

                                {/* Simple Compact Mega Menu */}
                                {link.hasMegaMenu && (
                                    <AnimatePresence>
                                        {activeMenu === link.name && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 10 }}
                                                className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] mt-2 pt-2"
                                            >
                                                <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-[0_30px_60px_rgba(0,0,0,0.12)] border border-slate-100 dark:border-slate-800 p-6 grid grid-cols-2 gap-4">
                                                    {simpleServices.map((service, i) => (
                                                        <Link
                                                            key={i}
                                                            href="#services"
                                                            className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group/item border border-transparent hover:border-primary/10"
                                                        >
                                                            <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                                                <service.icon size={20} />
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-bold text-slate-900 dark:text-white transition-colors group-hover/item:text-primary">{service.name}</p>
                                                                <p className="text-[10px] text-slate-500 font-medium">{service.desc}</p>
                                                            </div>
                                                        </Link>
                                                    ))}

                                                    {/* Compact Bottom Bar */}
                                                    <div className="col-span-2 mt-2 pt-4 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between px-2">
                                                        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                            <Clock size={12} /> Mon-Fri 08:00 - 18:00
                                                        </div>
                                                        <Link href="#contact" className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">
                                                            Quick Booking →
                                                        </Link>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Sidebar Trigger */}
                    <button
                        className="p-2 hover:bg-primary/10 rounded-xl transition-all group flex items-center gap-2"
                        onClick={() => setIsDrawerOpen(true)}
                    >
                        <div className="flex flex-col gap-1 items-end">
                            <div className="w-6 h-[2px] bg-primary rounded-full transition-all group-hover:w-8" />
                            <div className="w-4 h-[2px] bg-slate-900 dark:bg-white rounded-full transition-all group-hover:w-6" />
                            <div className="w-8 h-[2px] bg-primary rounded-full transition-all group-hover:w-4" />
                        </div>
                    </button>
                </div>
            </nav>

            {/* Side Drawer Sidebar */}
            <AnimatePresence>
                {isDrawerOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsDrawerOpen(false)}
                            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60]"
                        />

                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-full w-full max-w-[400px] bg-white dark:bg-slate-900 z-[70] shadow-2xl overflow-y-auto"
                        >
                            <div className="p-10 flex flex-col h-full min-h-screen">
                                {/* Header / Logo */}
                                <div className="flex items-center justify-between mb-12 pb-6 border-b border-slate-100 dark:border-slate-800">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                                            <Sparkles className="text-white w-6 h-6" />
                                        </div>
                                        <span className="text-2xl font-display font-bold text-slate-900 dark:text-white">DentiCare</span>
                                    </div>
                                    <button
                                        onClick={() => setIsDrawerOpen(false)}
                                        className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                {/* Services Section */}
                                <div className="mb-6">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-4">Our Specialties</h4>
                                    <div className="grid grid-cols-1 gap-1">
                                        {simpleServices.map((service, i) => (
                                            <Link
                                                key={i}
                                                href="#services"
                                                onClick={() => setIsDrawerOpen(false)}
                                                className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                                            >
                                                <div className="w-7 h-7 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
                                                    <service.icon size={14} />
                                                </div>
                                                <span className="text-[13px] font-bold text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">{service.name}</span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>

                                {/* Contact Details */}
                                <div className="mb-6">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-4">Contact Us</h4>
                                    <div className="space-y-3">
                                        <div className="flex items-start gap-4">
                                            <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                                                <Clock size={16} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-900 dark:text-white">Working Hours</p>
                                                <p className="text-[11px] text-slate-500">Mon - Fri: 08:00 - 18:00</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                                                <MapPin size={16} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-900 dark:text-white">Our Clinic</p>
                                                <p className="text-[11px] text-slate-500 leading-relaxed">123 Clinical Plaza, San Francisco</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* About Us Section */}
                                <div className="mb-8">
                                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-4">The Atelier</h4>
                                    <p className="text-sm md:text-base font-medium text-slate-700 dark:text-slate-300 leading-relaxed italic border-l-2 border-primary/20 pl-4 py-1">
                                        "At DentiCare, we blend medical precision with aesthetic artistry to redefine the patient experience. Your smile is our signature masterpiece."
                                    </p>
                                </div>

                                {/* Enquiry Button / CTA */}
                                <div className="mt-auto pt-6 flex flex-col gap-4">
                                    <Link
                                        href="#contact"
                                        onClick={() => setIsDrawerOpen(false)}
                                        className="w-full bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
                                    >
                                        <MessageSquare size={18} /> Send Quick Enquiry
                                    </Link>
                                    <div className="flex justify-center gap-4">
                                        {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                            <a key={i} href="#" className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-all">
                                                <Icon size={18} />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
