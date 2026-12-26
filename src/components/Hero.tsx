"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "../data/portfolio";

export default function Hero() {
  const { phoneRaw, location } = portfolioData.personal;
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax halus khusus untuk foto lingkaran saat user scroll ke bawah
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      ref={containerRef}
      className="max-w-7xl mx-auto px-6 md:px-12 pt-14 pb-24 md:pt-20 md:pb-32"
    >
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Editorial Headline */}
        <div className="lg:col-span-7 space-y-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.22em] text-[var(--accent)] font-medium"
          >
            {location} — Est. 2023
          </motion.p>

          {/* pb-4 -mb-4 mencegah ekor huruf 'y' terpotong oleh overflow-hidden */}
          <div className="overflow-hidden pb-4 -mb-4">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[1.12] tracking-tight text-[var(--fg)]"
            >
              Nabiila Rahayu{" "}
              <span className="italic font-normal text-[var(--accent)]">
                Fithriyyah
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="text-base md:text-lg text-[var(--muted)] max-w-xl leading-relaxed"
          >
            Freelance Tour Planner, BNSP-Certified Tour Guide, and Travel
            Operations Specialist. Crafting warm, unhurried journeys built
            around genuine human connection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="flex flex-wrap items-center gap-6 pt-2"
          >
            <a
              href={`https://wa.me/${phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Plan a Trip via WhatsApp
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href="#experience"
              className="text-sm font-medium text-[var(--muted)] hover:text-[var(--fg)] transition-colors border-b border-transparent hover:border-[var(--accent)] pb-0.5"
            >
              Selected Experience
            </a>
          </motion.div>
        </div>

        {/* Right: Circular Portrait + Rotating Dashed Orbit Ring */}
        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col items-center lg:items-end"
        >
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[22rem] md:h-[22rem] flex items-center justify-center">
            {/* Rotating dashed outer ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-[var(--accent)]/40"
            />

            {/* Subtle floating circle portrait */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[88%] h-[88%] rounded-full overflow-hidden border-4 border-[var(--surface)] shadow-xl shadow-[#142130]/10 dark:shadow-black/40 bg-[var(--border)]"
            >
              <img
                src="/nabiila.jpeg"
                alt="Nabiila Rahayu Fithriyyah — Tour Planner and Guide"
                className="w-full h-full object-cover object-top"
              />
            </motion.div>
          </div>

          <div className="w-72 sm:w-80 md:w-[22rem] flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mt-5">
            <span>Portrait — Malang</span>
            <span>BNSP Certified</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}