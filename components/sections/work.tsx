"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const tags = ["Multi-Agent", "RAG", "Clinical AI", "Safety Engine", "Meterbolic"];

export default function Work() {
  return (
    <section id="work" className="bg-[#0A0A0A] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-white/30 text-xs tracking-widest uppercase font-medium mb-4">
            Selected Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight max-w-xl">
            Projects that shipped.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="group rounded-3xl border border-white/10 overflow-hidden hover:border-white/20 transition-colors duration-300"
        >
          {/* image placeholder */}
          <div className="relative h-64 md:h-80 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_40%_50%,rgba(245,247,250,0.08),transparent)]" />
            {/* abstract nodes */}
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <div className="relative w-72 h-48">
                {[
                  { cx: "20%", cy: "50%", r: 3 },
                  { cx: "45%", cy: "25%", r: 4 },
                  { cx: "45%", cy: "75%", r: 3 },
                  { cx: "70%", cy: "50%", r: 5 },
                  { cx: "90%", cy: "30%", r: 3 },
                  { cx: "90%", cy: "70%", r: 3 },
                ].map((c, i) => (
                  <div
                    key={i}
                    className="absolute bg-white rounded-full"
                    style={{
                      left: c.cx,
                      top: c.cy,
                      width: c.r * 2,
                      height: c.r * 2,
                      transform: "translate(-50%, -50%)",
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="absolute bottom-6 left-8">
              <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 text-xs font-medium px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                Prototype — First Client Secured
              </span>
            </div>
          </div>

          {/* content */}
          <div className="p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="flex-1">
                <p className="text-white/35 text-xs font-medium uppercase tracking-widest mb-3">
                  Meterbolic
                </p>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-5 leading-tight">
                  MeO — Agentic Clinical Platform
                </h3>
                <p className="text-white/55 text-sm leading-relaxed max-w-2xl mb-6">
                  A multi-agent metabolic health OS combining RAG-grounded
                  clinical knowledge, personalised guidance, and
                  practitioner-specific digital doubles. I led the architecture
                  and development of the entire AI layer — multi-agent
                  workflows, RAG, safety engine, and persona adapters. The
                  prototype secured Meterbolic&apos;s first client.
                </p>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-white/50 border border-white/15 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex-shrink-0">
                <button className="inline-flex items-center gap-2 text-white/60 border border-white/20 text-sm font-medium px-5 py-2.5 rounded-full hover:text-white hover:border-white/40 transition-all duration-200 group/btn">
                  Case Study
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
