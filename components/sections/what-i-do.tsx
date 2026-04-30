"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Layers, TrendingUp } from "lucide-react";

const pillars = [
  {
    icon: BrainCircuit,
    title: "AI Systems Architecture",
    description:
      "Designing multi-agent workflows, RAG pipelines, and AI-native product systems that go from prototype to production — built for real-world constraints.",
  },
  {
    icon: Layers,
    title: "Product Intelligence",
    description:
      "Embedding intelligence into products through LLMs, knowledge systems, and autonomous agents that adapt, personalise, and improve over time.",
  },
  {
    icon: TrendingUp,
    title: "Business Strategy",
    description:
      "Translating AI capability into business value — scoping the right system for the right problem, with a clear path from proof-of-concept to production ROI.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
} as const;

export default function WhatIDo() {
  return (
    <section id="what-i-do" className="bg-[#F5F7FA] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-[#0A0A0A]/40 text-xs tracking-widest uppercase font-medium mb-4">
            What I Do
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A] leading-tight tracking-tight max-w-xl">
            Three ways I bring AI into production.
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {pillars.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white rounded-2xl p-8 border border-[#0A0A0A]/[0.06] hover:border-[#0A0A0A]/[0.12] hover:shadow-lg hover:shadow-black/5 transition-shadow duration-300 cursor-default"
            >
              <div className="w-11 h-11 bg-[#0A0A0A]/[0.05] rounded-xl flex items-center justify-center mb-6">
                <Icon className="w-5 h-5 text-[#0A0A0A]" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-[#0A0A0A] mb-3 leading-snug">
                {title}
              </h3>
              <p className="text-[#0A0A0A]/55 text-sm leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
