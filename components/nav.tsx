"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link
          href="/"
          className="text-white font-semibold tracking-tight text-sm"
        >
          Alechenu Iyoko
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-white/60">
          {[
            { label: "Work", href: "#work" },
            { label: "Approach", href: "#approach" },
            { label: "Thinking", href: "#thinking" },
            { label: "Contact", href: "#contact" },
          ].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="hover:text-white transition-colors duration-200"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
