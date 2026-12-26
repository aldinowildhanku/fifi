"use client";

import { Award } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import { MotionWrapper, StaggerGroup, StaggerItem } from "./MotionWrapper";

export default function Certificates() {
  return (
    <section id="certificates" className="scroll-mt-28">
      <MotionWrapper>
        <SectionHeading index="04" title="Certificates" />
      </MotionWrapper>
      <StaggerGroup className="grid md:grid-cols-2 gap-6">
        {portfolioData.certificates.map((cert, idx) => (
          <StaggerItem
            key={idx}
            className="p-8 rounded-2xl glass-card"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-mono text-[var(--muted)]">
                {cert.period}
              </p>
              <Award
                size={18}
                className="text-[var(--accent)]"
                aria-hidden="true"
              />
            </div>
            <h3 className="font-serif text-2xl text-[var(--fg)] mt-3">
              {cert.title}
            </h3>
            <p className="text-xs uppercase tracking-wider text-[var(--accent)] mt-1.5">
              {cert.issuer}
            </p>
            <p className="text-sm text-[var(--muted)] leading-relaxed mt-3">
              {cert.description}
            </p>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}