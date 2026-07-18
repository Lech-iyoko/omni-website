"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const links = [
  {
    platform: "LinkedIn",
    handle: "Alechenu Iyoko",
    description:
      "AI engineering and startup execution — lessons from building agentic systems for real businesses.",
    href: "https://www.linkedin.com/in/alechenu-iyoko-b2b0a8233/",
    badge: "linkedin.com",
  },
  {
    platform: "X",
    handle: "@_lechiyoko",
    description:
      "Brief takes on AI engineering, product development, and industry intelligence — from whatever I'm currently building.",
    href: "https://x.com/_lechiyoko",
    badge: "x.com",
  },
  {
    platform: "Substack",
    handle: "@lechiyoko",
    description:
      "Longer essays on human–machine cognition, machine intelligence augmenting human intelligence, and Africa's technological future.",
    href: "https://substack.com/@lechiyoko",
    badge: "substack.com",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
} as const;

export default function Thinking() {
  return (
    <section id="thinking" className="bg-[#F5F7FA] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-[#0A0A0A]/40 text-xs tracking-widest uppercase font-medium mb-4">
            Thinking
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A] leading-tight tracking-tight max-w-xl">
            Where I share ideas.
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {links.map(({ platform, handle, description, href, badge }) => (
            <motion.a
              key={platform}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group bg-white rounded-2xl p-8 border border-[#0A0A0A]/[0.06] hover:border-[#0A0A0A]/[0.15] hover:shadow-lg hover:shadow-black/5 transition-shadow duration-300 flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[10px] text-[#0A0A0A]/35 font-medium uppercase tracking-widest bg-[#0A0A0A]/[0.04] px-2.5 py-1 rounded-full">
                    {badge}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#0A0A0A]/30 group-hover:text-[#0A0A0A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                </div>
                <h3 className="text-lg font-bold text-[#0A0A0A] mb-1">
                  {platform}
                </h3>
                <p className="text-[#0A0A0A]/40 text-xs font-medium mb-4">
                  {handle}
                </p>
                <p className="text-[#0A0A0A]/55 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
