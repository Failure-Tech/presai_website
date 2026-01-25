"use client";

import Image from "next/image";
import { Link as ScrollLink } from "react-scroll";
import NextLink from "next/link";
import { Copy, Check, ChevronDown, List, Clock, FileText, ArrowRight, Link as LinkIcon, Shield, Activity, Lock, Eye, Cpu } from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { useRouter } from "next/navigation";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// --- Components ---

function Button({ children, className, variant = "primary", ...props }) {
  const variants = {
    primary: "bg-white text-primary hover:bg-gray-200 font-bold",
    secondary: "bg-secondary text-text-primary border border-border-neutral hover:border-status-pending hover:text-status-pending",
    outline: "border border-border-neutral text-text-secondary hover:text-text-primary hover:border-text-primary",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-sm px-6 py-3 text-sm font-medium transition-all duration-200 uppercase tracking-wide focus:outline-none focus:ring-1 focus:ring-offset-1 focus:ring-status-pending disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

function Section({ id, className, children }) {
  return (
    <section id={id} className={cn("py-24 md:py-32 relative overflow-hidden", className)}>
      {children}
    </section>
  );
}

function SectionHeader({ title, description, label, centered = true }) {
  return (
    <div className={cn("mb-16 md:mb-24", centered && "text-center")}>
      {label && <div className="text-status-pending font-mono text-xs uppercase tracking-[0.2em] mb-4">{label}</div>}
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">{title}</h2>
      {description && <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">{description}</p>}
    </div>
  );
}

// --- Main Page ---

export default function Home() {
  const router = useRouter();
  return (
    <main className="min-h-screen bg-primary text-text-primary selection:bg-status-pending selection:text-primary overflow-x-hidden">
      <div className="fixed inset-0 bg-[url('/grid.svg')] opacity-[0.03] pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/90 backdrop-blur-xl border-b border-border-neutral/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div onClick={() => router.push("/")} className="flex items-center gap-2 hover:cursor-pointer">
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
          <div className="hidden md:flex items-center gap-8 text-xs font-mono font-medium uppercase tracking-wider text-text-secondary">
            <ScrollLink to="why" smooth={true} duration={500} className="hover:text-white cursor-pointer transition-colors">The Problem</ScrollLink>
            <ScrollLink to="about" smooth={true} duration={500} className="hover:text-white cursor-pointer transition-colors">Team</ScrollLink>
            <ScrollLink to="demo" smooth={true} duration={500} className="hover:text-white cursor-pointer transition-colors">Capabilities</ScrollLink>
            <NextLink href="/demo" className="hover:text-white cursor-pointer transition-colors text-status-pending">Video Demo</NextLink>
            <NextLink href="/narrative" className="hover:text-white cursor-pointer transition-colors">Narrative</NextLink>
            <ScrollLink to="faq" smooth={true} duration={500} className="hover:text-white cursor-pointer transition-colors">Field Manual</ScrollLink>
          </div>
          <ScrollLink to="waitlist" smooth={true} duration={500}>
            <Button variant="secondary" className="px-4 py-2 text-xs h-9">Get Access</Button>
          </ScrollLink>
        </div>
      </nav>

      {/* Landing Page */}
      <Section id="landing" className="pt-32 pb-12 flex flex-col items-center justify-center min-h-screen relative">
        <div className="absolute inset-0 bg-linear-to-b from-primary via-transparent to-primary z-0 opacity-50" />
        <div className="container mx-auto px-4 z-10 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <span className="inline-block py-1 px-3 rounded-full border border-status-pending/20 bg-status-pending/10 text-status-pending text-xs font-mono uppercase tracking-widest">
              Civil Documentation Infrastructure
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 text-white"
          >
            Hours on Reports.<br />
            <span className="bg-linear-to-r from-status-pending to-white bg-clip-text text-transparent">Seconds on Duty.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto mb-12 font-light"
          >
            Multimodal evidence ingestion for modern law enforcement. Automated. Accurate. Accountable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="relative w-full max-w-7xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center"
          >
            {/* Carousel Images - Same as before but sharp borders */}
            <div className="hidden md:block relative aspect-video grayscale opacity-30 transform scale-90 border border-white/10">
              <Image src="/landing-side-1.png" alt="Patrol Car" fill className="object-cover" />
              <div className="absolute inset-0 bg-primary/40 mix-blend-multiply" />
            </div>
            <div className="relative aspect-video border border-border-neutral border-t-status-pending bg-secondary shadow-2xl shadow-status-pending/10 z-10 group overflow-hidden">
              <Image src="/landing-main.png" alt="Juro Dashboard" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute top-4 left-4 flex gap-2">
                <div className="h-1 w-1 bg-status-pending rounded-full animate-pulse" />
                <div className="h-1 w-1 bg-white/50 rounded-full" />
              </div>
            </div>
            <div className="hidden md:block relative aspect-video grayscale opacity-30 transform scale-90 border border-white/10">
              <Image src="/landing-side-2.png" alt="Command Center" fill className="object-cover" />
              <div className="absolute inset-0 bg-primary/40 mix-blend-multiply" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-20"
          >
            <ScrollLink to="about" smooth={true} duration={500}>
              <div className="flex flex-col items-center gap-4 cursor-pointer group opacity-60 hover:opacity-100 transition-opacity">
                <span className="text-xs font-mono uppercase tracking-[0.3em] text-text-secondary group-hover:text-status-pending">Initialize</span>
                <div className="h-12 w-px bg-linear-to-b from-text-secondary to-transparent" />
              </div>
            </ScrollLink>
          </motion.div>
        </div>
      </Section>

      {/* Why Section - The Core Problem */}
      <Section id="why" className="border-t border-border-neutral/30 bg-secondary/10">
        <div className="container mx-auto px-4">
          <SectionHeader
            label="The Bottleneck"
            title="The Administrative Drag"
            description="Documentation requirements have grown in volume and complexity faster than the systems designed to support them."
          />

          <div className="grid md:grid-cols-2 gap-16 mb-24">
            <div className="space-y-6">
              <div className="relative aspect-4/3 border border-border-neutral/50 grayscale opacity-80 hover:opacity-100 transition-opacity">
                <Image src="/problem-old.png" alt="Manual Reporting" fill className="object-cover" />
                <div className="absolute bottom-4 left-4 px-3 py-1 bg-red-900/80 text-white text-xs font-mono uppercase">Loss: $25k/Officer/Yr</div>
              </div>
              <h3 className="text-2xl font-bold text-white">40% of Shift Time</h3>
              <p className="text-text-secondary leading-relaxed border-l border-border-neutral pl-6">
                Officers spend 30–40% of their shift reviewing footage and drafting reports. That is field time allocated to documentation instead of active response.
              </p>
            </div>
            <div className="space-y-6">
              <div className="relative aspect-4/3 border border-status-pending/30 shadow-lg shadow-status-pending/5">
                <Image src="/problem-new.png" alt="Smart Reporting" fill className="object-cover" />
                <div className="absolute bottom-4 left-4 px-3 py-1 bg-status-pending text-primary text-xs font-mono font-bold uppercase">Restored Capacity</div>
              </div>
              <h3 className="text-2xl font-bold text-white">Infrastructure, Not Bypass</h3>
              <p className="text-text-secondary leading-relaxed border-l border-status-pending pl-6">
                JURO does not skip requirements. It organizes the information already present in video and audio streams into a reviewable workflow.
              </p>
            </div>
          </div>

          {/* Comparison Data Grid */}
          <div className="max-w-5xl mx-auto border border-border-neutral bg-secondary/40 backdrop-blur-sm">
            <div className="grid grid-cols-3 border-b border-border-neutral p-4 bg-tertiary/80">
              <div className="col-span-1 font-mono text-xs uppercase tracking-widest text-text-secondary">Infrastructure</div>
              <div className="col-span-1 font-mono text-xs uppercase tracking-widest text-text-secondary text-right pr-8">Fragmented</div>
              <div className="col-span-1 font-mono text-xs uppercase tracking-widest text-status-pending text-right pr-8">Unified (JURO)</div>
            </div>
            {[
              { feature: "Evidence Ingestion", old: "Manual Review", new: "Multimodal Stream" },
              { feature: "Transcription", old: "Third-Party / Disconnected", new: "Time-Aligned (Whisper)" },
              { feature: "Object Detection", old: "N/A", new: "YOLOv5x6 + Tracking" },
              { feature: "Chain of Custody", old: "High Risk", new: "Cryptographic Hash" },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-3 p-6 border-b border-border-neutral/50 items-center hover:bg-white/2 transition-colors group">
                <div className="col-span-1 font-bold text-white group-hover:text-status-pending transition-colors">{row.feature}</div>
                <div className="col-span-1 text-right pr-8 text-text-secondary font-mono text-sm">{row.old}</div>
                <div className="col-span-1 text-right pr-8 font-bold text-white font-mono text-lg">{row.new}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* About Us */}
      <Section id="about" className="">
        <div className="container mx-auto px-4">
          <SectionHeader
            label="Personnel"
            title="Forged in the Field"
            description="Our team combines deep technical expertise with real-world law enforcement insights."
          />

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Eric Lee", role: "Developer", bg: "Technology \& Ideation", img: "/team-1.png", desc: "Leading the vision for smarter policing technology." },
              { name: "Arnav Maheshwari", role: "Business", bg: "Economics \& Marketing", img: "/team-2.png", desc: "Building the secure infrastructure departments rely on." },
              { name: "Gautham Korrapati", role: "Developer", bg: "Technology \& Vision", img: "/team-3.png", desc: "Ensuring our tools solve actual problems for officers." },
            ].map((member, i) => (
              <div key={i} className="group relative bg-secondary/20 border border-border-neutral p-8 hover:border-status-pending/50 transition-all duration-300">
                <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-status-pending transition-colors" />
                <div className="relative w-20 h-20 mb-6 grayscale group-hover:grayscale-0 transition-all duration-500">
                  <Image src={member.img} alt={member.name} fill className="object-cover rounded-sm" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-status-pending transition-colors">{member.name}</h3>
                <div className="text-text-secondary text-xs uppercase tracking-widest mb-4 font-mono">{member.role} {'//'} {member.bg}</div>
                <p className="text-text-secondary text-sm leading-relaxed border-t border-border-neutral pt-4">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Features - Technical Capabilities */}
      <Section id="demo" className="bg-secondary/10 border-y border-border-neutral">
        <div className="container mx-auto px-4">
          <SectionHeader
            label="System Modules"
            title="Multimodal Synthesis"
            description="A modular processing pipeline that converts raw incident evidence into a unified record."
          />

          <div className="grid md:grid-cols-2 gap-24 mb-32 items-center">
            <div className="order-2 md:order-1 relative aspect-video border border-border-neutral bg-black shadow-2xl">
              <Image src="/feature-1.png" alt="Voice to Text" fill className="object-cover opacity-80" />
              {/* Tech Overlay */}
              <div className="absolute inset-0 border-[0.5px] border-white/10 m-4" />
              <div className="absolute bottom-6 left-6 text-2xl font-mono font-bold text-white">VISUAL_LAYER</div>
            </div>
            <div className="order-1 md:order-2">
              <div className="mb-6 flex items-center gap-4">
                <div className="p-3 bg-status-pending/10 border border-status-pending/20 rounded-sm">
                  <Eye className="w-6 h-6 text-status-pending" />
                </div>
                <div className="h-px flex-1 bg-border-neutral" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Object Detection</h3>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                Custom pipeline (YOLOv5x6 + SmolVLM2) identifies hands, vehicles, and text. Objects are tracked with bounding boxes anchored to frame timestamps.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {["OCR Overlay", "License Plate Rec", "Hand Tracking", "Thermal Mapping"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-text-primary font-mono bg-secondary/50 p-2 border border-border-neutral/30">
                    <div className="w-1.5 h-1.5 bg-status-pending rounded-full" /> {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-24 items-center">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <div className="p-3 bg-status-draft/10 border border-status-draft/20 rounded-sm">
                  <Cpu className="w-6 h-6 text-status-draft" />
                </div>
                <div className="h-px flex-1 bg-border-neutral" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Reasoning Engine</h3>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                Gemini 3 Pro powered interface allows Constrained Reasoning. Officers can query the incident record while maintaining full editorial control.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {["Summarization", "Clarification", "Navigational Query", "Human Verification"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-text-primary font-mono bg-secondary/50 p-2 border border-border-neutral/30">
                    <div className="w-1.5 h-1.5 bg-status-draft rounded-full" /> {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-video border border-border-neutral bg-black shadow-2xl">
              <Image src="/feature-2.png" alt="Reasoning" fill className="object-cover opacity-80" />
              <div className="absolute inset-0 border-[0.5px] border-white/10 m-4" />
              <div className="absolute bottom-6 left-6 text-2xl font-mono font-bold text-white">REASONING_LAYER</div>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <div className="container mx-auto px-4 max-w-4xl">
          <SectionHeader title="Field Manual" description="Operating procedures and responsible use." centered={false} />

          <div className="grid md:grid-cols-2 gap-4">
            {[
              { q: "Does the AI make decisions?", a: "No. Juro does not make enforcement decisions. It requires explicit human review and confirmation for all outputs." },
              { q: "Is my data used for training?", a: "Never. Uploaded footage is prohibited from being used for external model training or resale." },
              { q: "How is evidence secured?", a: "Unique cryptographic hashing at upload creates a verifiable fingerprint. Original files are immutable." },
              { q: "Who controls disclosure?", a: "The agency. All data remains restricted by default and is only disclosed through authorized, privacy-first processes." },
            ].map((item, i) => (
              <div key={i} className="bg-secondary/10 p-8 border border-border-neutral hover:border-text-secondary/50 transition-colors group">
                <h4 className="font-bold text-lg text-white mb-3 group-hover:text-status-pending transition-colors">{item.q}</h4>
                <p className="text-text-secondary text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Waitlist - Sharp Form */}
      <Section id="waitlist" className="relative flex flex-col items-center justify-center border-t border-border-neutral">
        <div className="absolute inset-0 bg-secondary/20" />
        <div className="container mx-auto px-4 z-10 text-center max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter text-white">
            Restore Operational Capacity
          </h2>
          <p className="text-xl text-text-secondary mb-12">
            Join the network of departments treating documentation as civil infrastructure.
          </p>

          <form className="max-w-lg mx-auto relative mb-12 flex gap-0">
            <div className="flex-1 relative">
              <div className="absolute inset-0 border border-border-neutral pointer-events-none" />
              <input
                type="email"
                placeholder="OFFICIAL DEPARTMENT EMAIL"
                className="w-full bg-black/50 border-none px-6 py-4 text-white placeholder:text-text-meta/50 focus:ring-1 focus:ring-status-pending font-mono text-sm"
              />
            </div>
            <button className="bg-white text-primary px-8 py-4 font-bold uppercase tracking-wider text-sm hover:bg-status-pending transition-colors">
              Initiate
            </button>
          </form>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-primary pt-20 pb-10 border-t border-border-neutral">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-20 text-sm">
            <div className="col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 bg-status-pending rounded-sm flex items-center justify-center text-primary font-bold text-xs">J</div>
                <span className="font-bold text-lg tracking-tight text-white">Juro</span>
              </div>
              <p className="text-text-secondary leading-relaxed">
                San Francisco, CA<br />
                Est. 2024
              </p>
            </div>

            <div className="col-span-3 grid grid-cols-3 gap-8">
              <div>
                <h4 className="font-mono text-xs text-text-meta uppercase mb-6 tracking-widest">Protocol</h4>
                <ul className="space-y-4 text-text-secondary">
                  <li className="hover:text-white cursor-pointer">Security</li>
                  <li className="hover:text-white cursor-pointer">Compliance</li>
                  <li className="hover:text-white cursor-pointer">API Docs</li>
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-xs text-text-meta uppercase mb-6 tracking-widest">Agency</h4>
                <ul className="space-y-4 text-text-secondary">
                  <li className="hover:text-white cursor-pointer">About</li>
                  <li className="hover:text-white cursor-pointer">Careers</li>
                  <li className="hover:text-white cursor-pointer">Contact</li>
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-xs text-text-meta uppercase mb-6 tracking-widest">Connect</h4>
                <ul className="space-y-4 text-text-secondary">
                  <li className="hover:text-white cursor-pointer">LinkedIn</li>
                  <li className="hover:text-white cursor-pointer">Twitter / X</li>
                  <li className="hover:text-white cursor-pointer">GitHub</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-border-neutral/30 pt-8 flex justify-between items-center text-xs text-text-meta font-mono">
            <div>© 2026 PRESAI INC. // ALL RIGHTS RESERVED</div>
            <div>SYSTEM STATUS: ONLINE</div>
          </div>
        </div>
      </footer>
    </main>
  );
}
