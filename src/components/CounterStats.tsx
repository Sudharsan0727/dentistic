"use client";

import { motion, useInView, useSpring, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
    {
        value: 75,
        suffix: "+",
        label: "Insurance Covered",
        description: "We partner with major providers to make your care affordable and accessible.",
    },
    {
        value: 2000,
        suffix: "",
        displayFormatter: (v: number) => (v >= 1000 ? `${Math.floor(v / 1000)}K` : v),
        label: "Realized Projects",
        description: "Successful treatments delivered with precision and artistic excellence.",
    },
    {
        value: 22000,
        suffix: "",
        displayFormatter: (v: number) => (v >= 1000 ? `${Math.floor(v / 1000)}K` : v),
        label: "Happy Customers",
        description: "Thousands of smiles transformed and confidence restored across the region.",
    },
    {
        value: 18,
        suffix: "+",
        label: "Experience Doctors",
        description: "A dedicated team of specialists with decades of combined expertise.",
    },
];

const CounterItem = ({ item }: { item: typeof stats[0] }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { damping: 60, stiffness: 100 });
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    useEffect(() => {
        if (isInView) {
            motionValue.set(item.value);
        }
    }, [motionValue, isInView, item.value]);

    useEffect(() => {
        return springValue.on("change", (latest) => {
            if (ref.current) {
                const rounded = Math.floor(latest);
                if (item.displayFormatter) {
                    ref.current.textContent = item.displayFormatter(rounded).toString();
                } else {
                    ref.current.textContent = rounded.toString(); // + item.suffix is handled outside usually or here
                }
            }
        });
    }, [springValue, item]);

    return (
        <div className="flex flex-col items-start p-6">
            <h3 className="text-5xl font-display font-bold text-slate-900 dark:text-white mb-2 flex items-baseline">
                <span ref={ref}>0</span>
                <span>{item.suffix}</span>
            </h3>
            <p className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 h-14 flex items-center">
                {item.label}
            </p>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">
                {item.description}
            </p>
        </div>
    );
};

export function CounterStats() {
    return (
        <section className="py-24 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-800">
                    {stats.map((stat, index) => (
                        <CounterItem key={index} item={stat} />
                    ))}
                </div>
            </div>
        </section>
    );
}
