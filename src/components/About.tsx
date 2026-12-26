"use client";

import { portfolioData } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import { MotionWrapper } from "./MotionWrapper";

export default function About() {
  return (
    <section id="about" className="scroll-mt-28">
      <MotionWrapper>
        <SectionHeading index="01" title="About" />
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <p className="md:col-span-8 text-lg md:text-xl leading-relaxed text-[var(--fg)]/90 font-normal">
            {portfolioData.personal.summary}
          </p>
          <aside className="md:col-span-4 space-y-5 text-sm border-l border-[var(--border)] pl-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-[var(--muted)]">
                Based in
              </p>
              <p className="text-[var(--fg)] mt-1 font-medium">
                {portfolioData.personal.location}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[var(--muted)]">
                Languages
              </p>
              <div className="mt-1 space-y-1">
                {portfolioData.languages.map((lang) => (
                  <p key={lang.name} className="text-[var(--fg)]">
                    {lang.name}{" "}
                    <span className="text-[var(--muted)]">— {lang.level}</span>
                  </p>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </MotionWrapper>
    </section>
  );
}