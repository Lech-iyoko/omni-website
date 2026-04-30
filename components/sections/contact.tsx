"use client";

import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

type FormStatus = "idle" | "loading" | "success" | "error";

const goodFit = [
  "Startups building AI-native products and need architecture, not just code",
  "SMEs whose teams use AI tools but workflows haven't meaningfully changed",
  "Founders with AI ideas but no clear roadmap or system design",
  "Companies wanting to automate operations but unsure where to start",
];

const howWeConnect = [
  "Reply within 24 hours",
  "Direct access — no middlemen",
  "Ask real questions, fast",
];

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
        {/* header */}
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
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight max-w-2xl mb-5">
            Ready to become AI‑native?
          </h2>
          <p className="text-white/45 text-base md:text-lg leading-relaxed max-w-xl">
            Let&apos;s design where intelligence should live in your
            organisation. I work with a small number of clients at a time —
            the first conversation is always free.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20">
          {/* left — good fit + how we connect */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-12"
          >
            {/* good fit */}
            <div>
              <p className="text-white/30 text-xs tracking-widest uppercase font-medium mb-5">
                Good fit if you are...
              </p>
              <ul className="flex flex-col gap-3.5">
                {goodFit.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-[7px] w-1 h-1 rounded-full bg-white/30 flex-shrink-0" />
                    <span className="text-white/55 text-sm leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* how we connect */}
            <div>
              <p className="text-white/30 text-xs tracking-widest uppercase font-medium mb-5">
                How do we connect?
              </p>
              <div className="flex flex-col gap-2.5">
                {howWeConnect.map((label) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 border border-white/10 rounded-xl px-5 py-3.5"
                  >
                    <span className="text-white/25 text-sm select-none">→</span>
                    <span className="text-white/65 text-sm">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* right — form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            {status === "success" ? (
              <div className="flex flex-col items-start gap-4 py-8">
                <div className="w-12 h-12 bg-emerald-500/15 rounded-full flex items-center justify-center">
                  <span className="text-emerald-400 text-xl">✓</span>
                </div>
                <h3 className="text-white text-xl font-semibold">
                  Message sent
                </h3>
                <p className="text-white/50 text-sm">
                  Thanks for reaching out — I&apos;ll be in touch within 24
                  hours.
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
                  rows={6}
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
        </div>
      </div>
    </section>
  );
}
