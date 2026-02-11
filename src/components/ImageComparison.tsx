"use client";

import { motion } from "framer-motion";
import { ReactCompareSlider, ReactCompareSliderImage, ReactCompareSliderHandle } from 'react-compare-slider';
import { ArrowRight, Sparkles, Plus } from "lucide-react";

export function ImageComparison() {
    return (
        <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div className="max-w-5xl">
                        <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 flex items-center gap-2">
                            <Sparkles size={16} /> See The Transformation
                        </span>
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                            Stunning results that showcase the lifechanging impact
                        </h2>
                    </div>

                    <button className="bg-primary hover:bg-primary-600 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg shadow-primary/30 flex items-center gap-2 whitespace-nowrap group">
                        Contact Now <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                    </button>
                </div>

                {/* Comparison Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Case 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative rounded-[2.5rem] overflow-hidden shadow-xl h-[300px] bg-slate-100 dark:bg-slate-900"
                    >
                        <ReactCompareSlider
                            handle={
                                <ReactCompareSliderHandle
                                    buttonStyle={{
                                        backdropFilter: undefined,
                                        background: 'white',
                                        border: 0,
                                        color: '#333',
                                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                                        width: '48px',
                                        height: '48px',
                                    }}
                                    linesStyle={{ opacity: 0.5, backgroundColor: 'white' }}
                                />
                            }
                            itemOne={<ReactCompareSliderImage src="/img/womans-smile-closeup-before.jpg" alt="Before" style={{ objectFit: "cover", objectPosition: "center" }} />}
                            itemTwo={<ReactCompareSliderImage src="/img/womans-smile-closeup-after.jpg" alt="After" style={{ objectFit: "cover", objectPosition: "center" }} />}
                            className="h-full w-full object-cover"
                        />
                    </motion.div>

                    {/* Case 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative rounded-[2.5rem] overflow-hidden shadow-xl h-[300px] bg-slate-100 dark:bg-slate-900"
                    >
                        <ReactCompareSlider
                            handle={
                                <ReactCompareSliderHandle
                                    buttonStyle={{
                                        backdropFilter: undefined,
                                        background: 'white',
                                        border: 0,
                                        color: '#333',
                                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                                        width: '48px',
                                        height: '48px',
                                    }}
                                    linesStyle={{ opacity: 0.5, backgroundColor: 'white' }}
                                />
                            }
                            itemOne={<ReactCompareSliderImage src="/img/boy_before_smile.jpg" alt="Before" style={{ objectFit: "cover", objectPosition: "center" }} />}
                            itemTwo={<ReactCompareSliderImage src="/img/boy_after_smile.jpg" alt="After" style={{ objectFit: "cover", objectPosition: "center" }} />}
                            className="h-full w-full object-cover"
                        />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
