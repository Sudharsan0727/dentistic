"use client";

import { motion } from "framer-motion";
import { Sparkles, Linkedin, Instagram, Mail, ArrowUpRight, GraduationCap, Award, HeartPulse } from "lucide-react";
import Image from "next/image";

const team = [
    {
        name: "Dr. Elena Vance",
        role: "Clinical Director",
        specialty: "Cosmetic Dentistry",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800",
        bio: "With over 15 years of experience in restorative aesthetics, Dr. Vance leads our clinical vision with artistic precision.",
        degree: "DDS, Columbia University",
        stats: { cases: "2,400+", years: "15" }
    },
    {
        name: "Dr. Marcus Thorne",
        role: "Senior Surgeon",
        specialty: "Implantology",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800",
        bio: "A pioneer in digital implant workflows, Dr. Thorne focuses on minimally invasive surgical techniques.",
        degree: "MDS, Harvard Dental",
        stats: { cases: "1,800+", years: "12" }
    },
    {
        name: "Dr. Sarah Connor",
        role: "Lead Orthodontist",
        specialty: "Digital Aligners",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800",
        bio: "Specializing in adult orthodontics, Sarah uses AI-driven planning to produce perfectly symmetrical outcomes.",
        degree: "DDS, University of London",
        stats: { cases: "3,100+", years: "10" }
    }
];

export function Team() {
    return (
        <section id="team" className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header Area */}
                <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="inline-block py-1 px-3 rounded-full bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300 text-xs font-bold uppercase tracking-wider mb-4"
                        >
                            <Sparkles size={12} className="inline-block mr-2" /> Clinical Excellence
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                            The Masterminds of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-500">
                                Digital Artistry.
                            </span>
                        </h2>
                    </div>
                    <p className="text-lg text-slate-500 dark:text-slate-400 max-w-sm border-l-2 border-primary/20 pl-6 mb-2">
                        Collectively bridging the gap between medical science and aesthetic perfection.
                    </p>
                </div>

                {/* Team Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {team.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative h-[600px] rounded-[3.5rem] overflow-hidden"
                        >
                            {/* Member Image */}
                            <Image
                                src={member.image}
                                alt={member.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                            />

                            {/* Gradient Overlays */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />
                            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Content Wrapper */}
                            <div className="absolute inset-0 p-10 flex flex-col justify-end">

                                {/* Top Badges (Floating on Hover) */}
                                <div className="absolute top-8 right-8 flex flex-col gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-primary transition-colors cursor-pointer">
                                        <Linkedin size={20} />
                                    </div>
                                    <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-primary transition-colors cursor-pointer">
                                        <Instagram size={20} />
                                    </div>
                                </div>

                                {/* Main Info Card */}
                                <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-4">
                                    <div className="mb-4 flex items-center gap-2">
                                        <span className="px-3 py-1 rounded-lg bg-primary text-white text-[10px] font-black uppercase tracking-widest">
                                            {member.role}
                                        </span>
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                    </div>

                                    <h3 className="text-3xl font-display font-bold text-white mb-2 leading-none">
                                        {member.name}
                                    </h3>
                                    <p className="text-primary-light font-bold text-sm uppercase tracking-widest mb-6 border-b border-white/10 pb-4">
                                        {member.specialty}
                                    </p>

                                    {/* Hover Reveal Content */}
                                    <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                                        <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                                            "{member.bio}"
                                        </p>

                                        <div className="grid grid-cols-2 gap-4 mb-8">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-primary">
                                                    <GraduationCap size={18} />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] text-slate-500 uppercase font-black">Degree</p>
                                                    <p className="text-xs text-white font-bold">{member.degree.split(',')[0]}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-primary">
                                                    <Award size={18} />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] text-slate-500 uppercase font-black">Expertise</p>
                                                    <p className="text-xs text-white font-bold">{member.stats.cases} Cases</p>
                                                </div>
                                            </div>
                                        </div>

                                        <button className="w-full py-4 rounded-2xl bg-white text-slate-900 font-bold hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2 text-sm">
                                            View Professional Portfolio <ArrowUpRight size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Background Icon */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity duration-700">
                                <HeartPulse size={400} strokeWidth={0.5} className="text-white" />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Trust Note */}
                <div className="mt-20 pt-10 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-6">
                        <div className="flex -space-x-3">
                            {[
                                "1494790108377-be9c29b29330",
                                "1507003211169-0a1dd7228f2d",
                                "1500648767791-00dcc994a43e",
                                "1544005313-94ddf0286df2"
                            ].map((id, i) => (
                                <div key={i} className="w-12 h-12 rounded-full border-4 border-white dark:border-slate-900 bg-slate-100 overflow-hidden relative">
                                    <Image
                                        src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=100`}
                                        alt="Colleague"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Supported by 24+ Specialists</p>
                            <p className="text-xs text-slate-400">Our extended network of surgical assistants and technicians.</p>
                        </div>
                    </div>
                    <button className="flex items-center gap-3 text-primary font-bold hover:gap-5 transition-all">
                        Join our award-winning team <ArrowUpRight size={20} />
                    </button>
                </div>

            </div>
        </section>
    );
}
