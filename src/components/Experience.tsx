"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { portfolioData } from "../data/portfolio";

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 60%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="scroll-mt-28 relative"
    >
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Sticky Left Column */}
        <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-[var(--accent)] tracking-widest">
              02
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              2023 — 2026
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--fg)] leading-tight">
            Selected <span className="italic text-[var(--accent)]">Experience</span>
          </h2>
          <p className="text-sm text-[var(--muted)] leading-relaxed max-w-xs">
            Hands-on roles spanning bespoke itinerary planning, on-ground tour
            guiding, and travel operations.
          </p>

          {/* Vertical Scroll Progress Indicator */}
          <div className="hidden lg:block pt-4">
            <div className="w-[2px] h-28 bg-[var(--track)] relative overflow-hidden rounded-full">
              <motion.div
                style={{ scaleY: lineScaleY, originY: 0 }}
                className="w-full h-full bg-[var(--accent)]"
              />
            </div>
          </div>
        </div>

        {/* Scrolling Right Column */}
        <div className="lg:col-span-8 space-y-10">
          {portfolioData.experience.map((job, idx) => (
            <motion.article
              key={`${job.role}-${idx}`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group p-8 md:p-10 rounded-2xl glass-card hover:border-[var(--accent)]/60 transition-colors"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[var(--border)]">
                <div>
                  <span className="text-xs font-mono text-[var(--accent)]">
                    {job.index} / {job.period}
                  </span>
                  <h3 className="font-serif text-3xl text-[var(--fg)] mt-1">
                    {job.role}
                  </h3>
                </div>
                <span className="text-sm font-medium text-[var(--muted)]">
                  {job.company}
                </span>
              </div>

              <ul className="mt-6 space-y-3 text-[15px] text-[var(--fg)]/85 leading-relaxed">
                {job.highlights.map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="text-[var(--accent)] mt-0.5 shrink-0"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}