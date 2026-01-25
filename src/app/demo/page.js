"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Cpu, Shield, Zap, Database, CheckCircle, Eye, Activity } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function DemoPage() {
    const router = useRouter();
    return (
        <main className="min-h-screen bg-primary text-text-primary flex flex-col selection:bg-status-pending selection:text-primary">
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
                        {/* <div className="w-8 h-8 bg-status-pending text-primary rounded-sm flex items-center justify-center font-bold font-mono">J</div> */}
                        <Image 
                            src="/juro_logo.svg"
                            className="text-primary rounded-sm flex font-bold font-mono"
                            width={64}
                            height={64}
                            alt="LOGO"
                        />
                        <span className="font-bold text-xl tracking-tight">Juro<span className="text-status-pending">.</span></span>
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
                            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-2">SYSTEM ARCHITECTURE</h1>
                            <p className="font-mono text-sm uppercase tracking-widest text-status-pending">Modules: Vision // Audio // Reasoning</p>
                        </div>
                        <p className="text-text-secondary max-w-sm text-right hidden md:block text-sm">
                            Multimodal evidence ingestion pipeline with human-in-the-loop verification.
                        </p>
                    </div>
                </motion.div>

                {/* Video Wrapper */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, ease: "easeOut" }}
                    className="w-full max-w-6xl aspect-video bg-black border border-border-neutral border-t-status-pending/50 relative shadow-2xl shadow-black/50 mb-16 group"
                >
                    {/* Corner Accents */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-status-pending z-20" />
                    <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-status-pending z-20" />
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-status-pending z-20" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-status-pending z-20" />

                    <video
                        width="100%"
                        height="100%"
                        controls
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                    >
                        <source src="/videos/demo-video.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </motion.div>

                {/* Info Grid - Updated with Docs Content */}
                <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Visual Layer */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-secondary/20 border border-border-neutral p-6 hover:border-status-pending/30 transition-colors">
                        <div className="flex items-center gap-3 mb-4">
                            <Eye className="w-5 h-5 text-status-pending" />
                            <h3 className="font-mono text-xs uppercase tracking-widest text-text-meta">Visual Layer</h3>
                        </div>
                        <p className="text-sm font-bold text-white mb-2">YOLOv5x6 + SmolVLM2</p>
                        <p className="text-sm text-text-secondary leading-relaxed">
                            Custom object-detection pipeline tracks hands, vehicles, and text (OCR) across frames. Features synthetic thermal contrast via OpenCV INFERNO mapping for low-light situational awareness.
                        </p>
                    </motion.div>

                    {/* Audio Layer */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-secondary/20 border border-border-neutral p-6 hover:border-status-pending/30 transition-colors">
                        <div className="flex items-center gap-3 mb-4">
                            <Activity className="w-5 h-5 text-status-pending" />
                            <h3 className="font-mono text-xs uppercase tracking-widest text-text-meta">Audio Core</h3>
                        </div>
                        <p className="text-sm font-bold text-white mb-2">OpenAI Whisper Models</p>
                        <p className="text-sm text-text-secondary leading-relaxed">
                            High-fidelity transcription aligned temporally with video footage. Allows officers to scrub video by navigating speech text, synchronizing radio and body-cam audio streams.
                        </p>
                    </motion.div>

                    {/* Reasoning Layer */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="bg-secondary/20 border border-border-neutral p-6 hover:border-status-pending/30 transition-colors">
                        <div className="flex items-center gap-3 mb-4">
                            <Cpu className="w-5 h-5 text-status-pending" />
                            <h3 className="font-mono text-xs uppercase tracking-widest text-text-meta">Reasoning Engine</h3>
                        </div>
                        <p className="text-sm font-bold text-white mb-2">Gemini 3 Pro</p>
                        <p className="text-sm text-text-secondary leading-relaxed">
                            Constrained reasoning layer for querying incident records. Zero autonomous decision making—output is limited to summarization and navigation based strictly on present evidence.
                        </p>
                    </motion.div>

                    {/* Wide Technical Box - Security */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="md:col-span-2 bg-secondary/20 border border-border-neutral p-8 hover:border-text-secondary/50 transition-colors relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Shield className="w-24 h-24" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-status-pending" />
                            <span>Evidence Integrity & Security</span>
                        </h3>
                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <h4 className="font-mono text-xs text-text-meta uppercase mb-2">Chain of Custody</h4>
                                <p className="text-sm text-text-secondary mb-2">
                                    Cryptographic hashing at upload creates a verifiable fingerprint. Raw footage is immutable—system outputs are stored as linked artifacts, never overwriting the source.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-mono text-xs text-text-meta uppercase mb-2">Privacy Glare</h4>
                                <p className="text-sm text-text-secondary">
                                    Redaction regions are tracked persistently. Data is restricted by default to agency-controlled environments. NO external model training on department data.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Human in the Loop Box */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="bg-linear-to-br from-secondary/40 to-primary border border-border-neutral p-6 flex flex-col justify-between">
                        <div>
                            <h3 className="font-mono text-xs uppercase tracking-widest text-status-pending mb-4">Philosophy</h3>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="w-2 h-2 rounded-full bg-status-pending animate-pulse" />
                                <span className="text-sm font-bold text-white">Human-in-the-Loop</span>
                            </div>
                            <div className="text-sm text-text-secondary leading-relaxed">
                                &quot;JURO treats documentation as essential civil infrastructure. It organizes information already present; it does not make enforcement decisions.&quot;
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}