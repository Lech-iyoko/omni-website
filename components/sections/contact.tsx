"use client";

import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  }

  const inputCls =
    "w-full bg-white/[0.05] border border-white/15 rounded-xl px-4 py-3.5 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors duration-200";

  return (
    <section id="contact" className="bg-[#0A0A0A] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-white/30 text-xs tracking-widest uppercase font-medium mb-4">
            Contact
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight max-w-xl">
            Let&apos;s build something together.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* left — form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            {status === "success" ? (
              <div className="flex flex-col items-start gap-4 py-8">
                <div className="w-12 h-12 bg-emerald-500/15 rounded-full flex items-center justify-center">
                  <span className="text-emerald-400 text-xl">✓</span>
                </div>
                <h3 className="text-white text-xl font-semibold">Message sent</h3>
                <p className="text-white/50 text-sm">
                  Thanks for reaching out — I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-white/40 text-sm hover:text-white transition-colors mt-2"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className={inputCls}
                />
                <input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={inputCls}
                />
                <textarea
                  placeholder="What are you building?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  className={`${inputCls} resize-none`}
                />
                {status === "error" && (
                  <p className="text-red-400 text-xs">{errorMsg}</p>
                )}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center gap-2 self-start bg-white text-[#0A0A0A] font-semibold px-7 py-3.5 rounded-full text-sm hover:bg-[#F5F7FA] transition-colors duration-200 disabled:opacity-50"
                >
                  {status === "loading" ? "Sending…" : "Send Message"}
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </motion.div>

          {/* right — direct links */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Prefer to reach out directly? Email me or connect on LinkedIn.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:iyokolech@gmail.com"
                className="group flex items-center justify-between border border-white/10 rounded-xl px-5 py-4 hover:border-white/25 hover:bg-white/[0.03] transition-all duration-200"
              >
                <div>
                  <p className="text-white/35 text-[10px] uppercase tracking-widest font-medium mb-1">
                    Email
                  </p>
                  <p className="text-white text-sm font-medium">
                    iyokolech@gmail.com
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
              <a
                href="https://www.linkedin.com/in/alechenu-iyoko-b2b0a8233/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-white/10 rounded-xl px-5 py-4 hover:border-white/25 hover:bg-white/[0.03] transition-all duration-200"
              >
                <div>
                  <p className="text-white/35 text-[10px] uppercase tracking-widest font-medium mb-1">
                    LinkedIn
                  </p>
                  <p className="text-white text-sm font-medium">
                    Alechenu Iyoko
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
