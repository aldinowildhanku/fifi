"use client";

import { GraduationCap } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import { MotionWrapper, StaggerGroup, StaggerItem } from "./MotionWrapper";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-28">
      <MotionWrapper>
        <SectionHeading index="03" title="Education" />
      </MotionWrapper>
      <StaggerGroup className="grid md:grid-cols-2 gap-6">
        {portfolioData.education.map((edu, idx) => (
          <StaggerItem
            key={idx}
            className="p-8 rounded-2xl glass-card"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-mono text-[var(--muted)]">
                {edu.period}
              </p>
              <GraduationCap
                size={18}
                className="text-[var(--accent)]"
                aria-hidden="true"
              />
            </div>
            <h3 className="font-serif text-2xl text-[var(--fg)] mt-3">
              {edu.degree}
            </h3>
            <p className="text-sm text-[var(--muted)] mt-1">{edu.institution}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}