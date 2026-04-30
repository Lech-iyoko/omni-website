"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0A0A0A] flex items-center overflow-hidden">
      {/* subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* radial glow — shifted left to complement left-aligned headline */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_20%_55%,rgba(245,247,250,0.05),transparent)]" />

      <div className="relative w-full max-w-7xl mx-auto px-6 pt-36 pb-28">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-white/30 text-xs tracking-widest uppercase font-medium mb-12"
        >
          Omni Intelligence
        </motion.p>

        {/* two-column split: headline left, subline right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* left — headline */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.04] tracking-tight">
              Allocate
              <br />
              Intelligence.
              <br />
              <span className="text-white/35">Become AI‑Native.</span>
            </h1>
          </motion.div>

          {/* right — subline + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="lg:pt-3 flex flex-col gap-10"
          >
            <p className="text-white/50 text-base md:text-lg leading-relaxed">
              Most teams come to me when they&apos;re trying to adopt AI but
              don&apos;t know where it should live in their workflows, products,
              or operations. I help companies design and build AI‑native
              systems — deciding where AI should augment humans, where humans
              should augment AI, and how those pieces fit together inside
              real‑world constraints.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#work"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0A0A0A] font-semibold px-7 py-3.5 rounded-full text-sm hover:bg-[#F5F7FA] transition-colors duration-200"
              >
                See My Work
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 text-white/60 border border-white/20 font-medium px-7 py-3.5 rounded-full text-sm hover:text-white hover:border-white/40 transition-all duration-200"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F5F7FA] to-transparent" />
    </section>
  );
}
