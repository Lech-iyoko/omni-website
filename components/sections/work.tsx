"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type Project = {
  client: string;
  status: string;
  title: string;
  paragraphs: string[];
  tags: string[];
  image: string;
  imageAlt: string;
};

const projects: Project[] = [
  {
    client: "Meterbolic",
    status: "First Clinical Partner Secured",
    title: "MeO — Agentic Clinical Platform",
    paragraphs: [
      "Meterbolic needed an AI layer for their metabolic health practice — one that could guide patients through home testing protocols, surface personalised clinical insights, and give practitioners a between-session view of each patient's progress.",
      "I designed and built the complete AI system: a multi-agent LangGraph pipeline with specialised agents and workflows grounded in clinical knowledge via RAG, a safety engine that escalates to human clinicians on any ambiguous or high-risk input, and voice adaptation for patient-facing and practitioner-facing outputs. The first demo secured Meterbolic's first clinical partner. Now in beta.",
    ],
    tags: [
      "Multi-Agent Workflows",
      "RAG",
      "Wellness AI",
      "Safety Engine",
      "AWS Bedrock",
    ],
    image: "/work/meo-dashboard.png",
    imageAlt:
      "MeO clinical platform — Kraft curve analysis and metabolic biomarker dashboard",
  },
  {
    client: "Meterbolic",
    status: "Running Daily in Production",
    title: "Command Center — Agentic Operations OS",
    paragraphs: [
      "Meterbolic's operations lived across GitHub, Slack, Jira, and Drive — with no single view of what was shipping, what was blocked, or who was waiting on whom. Status lived in people's heads and got reconstructed in meetings.",
      "I built a live operations OS that syncs every source into one command center: an AI-written daily briefing of what shipped, what's blocked, and what was discussed across the company; sprint and workload views by priority, status, and assignee; and an \"Ask the OS\" interface for querying company state in plain English — with a Claude agent terminal wired in to act on it.",
    ],
    tags: [
      "Claude Code",
      "Multi-Source Sync",
      "AI Briefings",
      "Live Dashboards",
      "Agentic Ops",
    ],
    image: "/work/command-center-overview.png",
    imageAlt:
      "Meterbolic Command Center — AI daily briefing, live agent terminal, and engineering activity",
  },
];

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

        <div className="flex flex-col gap-12">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="group rounded-3xl border border-white/10 overflow-hidden hover:border-white/20 transition-colors duration-300"
            >
              {/* screenshot */}
              <div className="relative h-64 md:h-96 bg-[#101014] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1152px) 100vw, 1152px"
                  className="object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-8">
                  <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 text-xs font-medium px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                    {project.status}
                  </span>
                </div>
              </div>

              {/* content */}
              <div className="p-8 md:p-10">
                <p className="text-white/35 text-xs font-medium uppercase tracking-widest mb-3">
                  {project.client}
                </p>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-5 leading-tight">
                  {project.title}
                </h3>
                <div className="flex flex-col gap-4 max-w-3xl mb-6">
                  {project.paragraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-white/55 text-sm leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-white/50 border border-white/15 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
