"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0A0A0A] flex items-center justify-center overflow-hidden">
      {/* subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(245,247,250,0.04),transparent)]" />

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-white/40 text-sm tracking-widest uppercase mb-8 font-medium"
        >
          Omni Intelligence
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: "easeOut" }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight text-balance mb-8"
        >
          I Design AI Systems
          <br />
          That Think, Build,
          <br />
          <span className="text-white/50">and Scale.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12"
        >
          AI architecture, multi-agent systems, and intelligent product design —
          from first principles to production.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="#work"
            className="inline-flex items-center gap-2 bg-white text-[#0A0A0A] font-semibold px-7 py-3.5 rounded-full text-sm hover:bg-[#F5F7FA] transition-colors duration-200"
          >
            See My Work
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 text-white/60 border border-white/20 font-medium px-7 py-3.5 rounded-full text-sm hover:text-white hover:border-white/40 transition-all duration-200"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>

      {/* bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F5F7FA] to-transparent" />
    </section>
  );
}
