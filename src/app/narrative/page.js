"use client";

import Link from "next/link";
import { ArrowLeft, Target, Award, Users, Globe, Lock, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function NarrativePage() {
    const router = useRouter();
    return (
        <main className="min-h-screen bg-primary text-text-primary flex flex-col selection:bg-status-draft selection:text-primary">
            <div className="fixed inset-0 bg-[url('/grid.svg')] opacity-[0.03] pointer-events-none" />

            {/* Navigation */}
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed top-0 left-0 right-0 z-50 bg-primary/90 backdrop-blur-xl border-b border-border-neutral/50"
            >
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 group text-text-secondary hover:text-text-primary transition-colors">
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span className="font-medium font-mono text-xs uppercase tracking-wider">Return to Base</span>
                    </Link>
                    <div onClick={() => router.push("/")} className="flex items-center gap-2">
                        {/* <div className="w-8 h-8 bg-status-draft text-primary rounded-sm flex items-center justify-center font-bold font-mono">J</div> */}
                        <Image 
                            src="/juro_logo.svg"
                            className="text-primary rounded-sm flex font-bold font-mono"
                            width={64}
                            height={64}
                            alt="LOGO"
                        />
                        <span className="font-bold text-xl tracking-tight">Juro<span className="text-status-draft">.</span></span>
                    </div>
                </div>
            </motion.nav>

            <section className="flex-1 pt-32 pb-20 px-4 flex flex-col items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-6xl w-full mx-auto mb-12"
                >
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-border-neutral/50 pb-6 mb-8">
                        <div>
                            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-2">THE NARRATIVE</h1>
                            <p className="font-mono text-sm uppercase tracking-widest text-text-secondary">Problem // Solution // Ethics</p>
                        </div>
                        <div className="hidden md:flex gap-4">
                            <span className="px-3 py-1 border border-border-neutral text-xs font-mono text-text-secondary uppercase">240M+ Incidents/Yr</span>
                        </div>
                    </div>
                </motion.div>

                {/* Video Wrapper */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, ease: "easeOut" }}
                    className="w-full max-w-6xl aspect-video bg-black border border-border-neutral border-t-status-draft/50 relative shadow-2xl shadow-black/50 mb-16 group"
                >
                    {/* Corner Accents (Amber) */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-status-draft z-20" />
                    <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-status-draft z-20" />
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-status-draft z-20" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-status-draft z-20" />

                    <iframe
                        width="100%"
                        height="100%"
                        src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=Gz-sB1o1v2w3x4y5"
                        title="Juro Narrative"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="absolute inset-0 opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                    ></iframe>
                </motion.div>

                {/* Info Grid - Updated with Docs Content */}
                <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-4 gap-6">

                    {/* Tall Box - The Scale */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="md:col-span-1 bg-secondary/20 border border-border-neutral p-6 flex flex-col hover:bg-secondary/30 transition-colors">
                        <div className="mb-auto">
                            <AlertTriangle className="w-8 h-8 text-status-draft mb-6" />
                            <h3 className="text-lg font-bold text-white mb-2">The Scale</h3>
                            <p className="text-sm text-text-secondary leading-relaxed">
                                240 million 911 calls annually. Every incident generates mandatory documentation. This volume has outpaced the administrative infrastructure designed to support it.
                            </p>
                        </div>
                        <div className="mt-8 pt-4 border-t border-border-neutral/30">
                            <div className="text-xs font-mono text-text-meta uppercase tracking-wider">Shift Allocation</div>
                            <div className="text-xl font-bold text-white">30–40% Admin</div>
                        </div>
                    </motion.div>

                    {/* Wide Box - The Economic Cost */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="md:col-span-2 bg-secondary/20 border border-border-neutral p-8 hover:border-status-draft/30 transition-colors">
                        <div className="flex items-start justify-between mb-6">
                            <h3 className="text-2xl font-bold text-white">The Cost of Fragmentation</h3>
                            <Target className="w-6 h-6 text-status-draft" />
                        </div>
                        <div className="space-y-6">
                            <p className="text-text-secondary leading-relaxed border-l-2 border-status-draft pl-4">
                                In the Southeast alone, ~$25,000 of field time per officer/year is diverted to paperwork. With 173,870 officers, the capacity loss is staggering.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-tertiary/50 border border-border-neutral">
                                    <h4 className="font-bold text-white mb-1">Infrastructure</h4>
                                    <p className="text-xs text-text-secondary">We treat documentation as civil infrastructure. Not a bypass, but a robust pipeline.</p>
                                </div>
                                <div className="p-4 bg-tertiary/50 border border-border-neutral">
                                    <h4 className="font-bold text-white mb-1">Restoring Capacity</h4>
                                    <p className="text-xs text-text-secondary">Our goal is to organize present information so officers can return to the field.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Tall Box - Responsible AI */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="md:col-span-1 bg-secondary/20 border border-border-neutral p-6 flex flex-col hover:bg-secondary/30 transition-colors">
                        <div className="mb-auto">
                            <Lock className="w-8 h-8 text-status-draft mb-6" />
                            <h3 className="text-lg font-bold text-white mb-2">Guardrails</h3>
                            <p className="text-sm text-text-secondary leading-relaxed">
                                Data is restricted by default. Agency-controlled environments. No secondary data usage.
                            </p>
                        </div>
                        <div className="mt-8 pt-4 border-t border-border-neutral/30">
                            <div className="text-xs font-mono text-text-meta uppercase tracking-wider">Model Training</div>
                            <div className="text-xl font-bold text-white">PROHIBITED</div>
                        </div>
                    </motion.div>

                    {/* Full Width - Why Juro */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="md:col-span-4 bg-linear-to-r from-primary to-secondary border border-border-neutral p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-text-secondary transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-status-draft/10 rounded-full flex items-center justify-center border border-status-draft/20">
                                <Globe className="w-6 h-6 text-status-draft" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">Infrastructure for Accountability</h3>
                                <p className="text-sm text-text-secondary">Multimodal evidence ingestion for transparency and speed. </p>
                            </div>
                        </div>
                        <div className="flex gap-8 text-center px-8 border-l border-border-neutral/30">
                            <div>
                                <div className="text-sm text-white font-bold">Privacy First</div>
                                <div className="text-xs text-text-meta">Disclosure Model</div>
                            </div>
                            <div>
                                <div className="text-sm text-white font-bold">Verifiable</div>
                                <div className="text-xs text-text-meta">Audit Trail</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}