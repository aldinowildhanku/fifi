"use client";

import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import { MotionWrapper } from "./MotionWrapper";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-28">
      <MotionWrapper>
        <SectionHeading index="05" title="Skills & Tools" />
      </MotionWrapper>

      <div className="grid md:grid-cols-2 gap-x-14 gap-y-8">
        {portfolioData.skills.map((skill, idx) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="space-y-2.5"
          >
            <div className="flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[15px] font-medium text-[var(--fg)]">
                  {skill.name}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-[var(--muted)]">
                  {skill.category}
                </span>
              </div>
              <span className="text-xs font-mono text-[var(--accent)]">
                {skill.level}%
              </span>
            </div>

            <div className="h-[3px] w-full bg-[var(--track)] rounded-full overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: skill.level / 100 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 1.1,
                  delay: 0.1 + idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ originX: 0 }}
                className="h-full w-full bg-[var(--accent)] rounded-full"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}