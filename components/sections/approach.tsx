"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Diagnose",
    description:
      "Deep dive into the problem space. Map where intelligence adds the most leverage, identify what already exists to build on, and define the constraints the system must respect.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Architect the right system — multi-agent, RAG, or hybrid. Not a generic template, but a system shaped by your specific use case, data, and production environment.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Implement, iterate, and ship. From working prototype to production-grade AI infrastructure — tested under real conditions, with safety and observability built in from day one.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
} as const;

export default function Approach() {
  return (
    <section id="approach" className="bg-white py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-[#0A0A0A]/40 text-xs tracking-widest uppercase font-medium mb-4">
            How I Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A] leading-tight tracking-tight max-w-xl">
            A structured approach to building with AI.
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-12"
        >
          {steps.map(({ number, title, description }, i) => (
            <motion.div key={number} variants={itemVariants} className="relative">
              {/* connector line between steps (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-7 left-[calc(100%+1.5rem)] w-12 border-t border-dashed border-[#0A0A0A]/15" />
              )}

              <div className="pb-10 md:pb-0">
                <span className="block text-6xl font-black text-[#0A0A0A]/[0.06] leading-none mb-6 select-none">
                  {number}
                </span>
                <h3 className="text-2xl font-bold text-[#0A0A0A] mb-4">
                  {title}
                </h3>
                <p className="text-[#0A0A0A]/55 text-sm leading-relaxed">
                  {description}
                </p>
              </div>

              {/* divider for mobile */}
              {i < steps.length - 1 && (
                <div className="md:hidden border-b border-dashed border-[#0A0A0A]/10 mb-10" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
