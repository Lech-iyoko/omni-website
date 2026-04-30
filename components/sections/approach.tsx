"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const steps = [
  {
    number: "01",
    label: "STEP 1",
    title: "Diagnose",
    subtitle: "Map where intelligence should live.",
    description:
      "We audit your existing workflows, tools, and data to uncover inefficiencies and opportunities for intelligence allocation. Every system is mapped for clarity — nothing assumed.",
    bullets: [
      "Workflow & constraint mapping",
      "AI opportunity identification",
      "Stakeholder alignment",
      "Roadmap scoping",
    ],
  },
  {
    number: "02",
    label: "STEP 2",
    title: "Design",
    subtitle: "Architect the right system for your constraints.",
    description:
      "We design the intelligence layer — deciding which tasks AI owns, which humans own, and how they hand off. Architecture is specific to your data, team, and production environment.",
    bullets: [
      "System & agent architecture",
      "Human-AI boundary definition",
      "Data & integration mapping",
      "Safety & fallback design",
    ],
  },
  {
    number: "03",
    label: "STEP 3",
    title: "Build",
    subtitle: "Ship working intelligence, not just demos.",
    description:
      "We build, test, and iterate toward production. Prototypes that become real systems — with observability, safety rails, and the ability to improve over time built in from day one.",
    bullets: [
      "Prototype to production",
      "Observability & monitoring",
      "Iterative deployment",
      "Team enablement",
    ],
  },
];

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

export default function Approach() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(0);

  function goTo(index: number) {
    setDirection(index > active ? 1 : -1);
    setActive(index);
  }

  const step = steps[active];

  return (
    <section id="approach" className="bg-white py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-[#0A0A0A]/40 text-xs tracking-widest uppercase font-medium mb-4">
            How I Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A] leading-tight tracking-tight max-w-xl">
            A structured approach to building with AI.
          </h2>
        </motion.div>

        {/* stepper card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-2xl border border-[#0A0A0A]/10 overflow-hidden"
        >
          {/* tab bar */}
          <div className="grid grid-cols-3">
            {steps.map((s, i) => (
              <button
                key={s.number}
                onClick={() => goTo(i)}
                className={`py-4 text-[10px] sm:text-xs font-semibold tracking-widest uppercase transition-colors duration-200 border-r border-[#0A0A0A]/10 last:border-r-0 focus:outline-none ${
                  active === i
                    ? "bg-[#0A0A0A] text-white"
                    : "bg-[#F5F7FA] text-[#0A0A0A]/40 hover:text-[#0A0A0A]/70 hover:bg-[#EAEAEC]"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* content panel */}
          <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] min-h-[340px] bg-[#111111]">
            {/* left — visual + dots */}
            <div className="flex flex-col items-center justify-center gap-6 p-10 border-b md:border-b-0 md:border-r border-white/[0.07] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: direction > 0 ? 48 : -48 }}
                  animate={{ opacity: 1, x: 0, transition: { duration: 0.38, ease: EASE } }}
                  exit={{ opacity: 0, x: direction > 0 ? -48 : 48, transition: { duration: 0.22, ease: EASE } }}
                  className="flex items-center justify-center"
                >
                  <div className="w-28 h-28 rounded-full border border-white/15 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center">
                      <span className="text-white/60 font-light text-2xl tracking-wider font-mono">
                        {step.number}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* dot navigation */}
              <div className="flex gap-2 items-center">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`rounded-full transition-all duration-300 focus:outline-none ${
                      active === i
                        ? "w-5 h-1.5 bg-white"
                        : "w-1.5 h-1.5 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* right — text content */}
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: direction > 0 ? 48 : -48 }}
                  animate={{ opacity: 1, x: 0, transition: { duration: 0.38, ease: EASE } }}
                  exit={{ opacity: 0, x: direction > 0 ? -48 : 48, transition: { duration: 0.22, ease: EASE } }}
                  className="p-10 flex flex-col justify-center h-full"
                >
                  <p className="text-white/25 text-xs font-mono mb-3 tracking-wider">
                    {step.number}
                  </p>
                  <h3 className="text-white text-3xl font-bold mb-2 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-white/45 text-sm italic mb-5">
                    {step.subtitle}
                  </p>
                  <p className="text-white/55 text-sm leading-relaxed mb-7">
                    {step.description}
                  </p>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                    {step.bullets.map((b) => (
                      <div key={b} className="flex items-center gap-2.5">
                        <span className="w-1 h-1 rounded-full bg-white/35 flex-shrink-0" />
                        <span className="text-white/50 text-xs">{b}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
