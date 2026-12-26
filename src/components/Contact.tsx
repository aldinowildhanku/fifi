"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { MotionWrapper } from "./MotionWrapper";

export default function Contact() {
  const { email, phoneDisplay, phoneRaw, location } = portfolioData.personal;

  return (
    <section id="contact" className="scroll-mt-28">
      <MotionWrapper>
        <div className="rounded-3xl bg-[#0F1B2D] dark:bg-[#111B2E] border border-transparent dark:border-[var(--border)] text-[#F1F5F9] p-8 md:p-14">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#60A5FA]">
            06 / Contact
          </p>
          <h2 className="font-serif text-3xl md:text-5xl mt-4 max-w-2xl leading-tight text-white">
            Let&apos;s plan your next memorable journey together.
          </h2>

          <div className="mt-10 grid sm:grid-cols-3 gap-6 pt-8 border-t border-white/15">
            <a
              href={`mailto:${email}`}
              className="group flex items-start gap-3"
            >
              <Mail
                size={18}
                className="text-[#60A5FA] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs text-slate-400">Email</p>
                <p className="text-sm text-white group-hover:text-[#60A5FA] transition-colors break-all">
                  {email}
                </p>
              </div>
            </a>

            <a
              href={`https://wa.me/${phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3"
            >
              <Phone
                size={18}
                className="text-[#60A5FA] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs text-slate-400">Phone / WhatsApp</p>
                <p className="text-sm text-white group-hover:text-[#60A5FA] transition-colors">
                  {phoneDisplay}
                </p>
              </div>
            </a>

            <div className="flex items-start gap-3">
              <MapPin
                size={18}
                className="text-[#60A5FA] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs text-slate-400">Based in</p>
                <p className="text-sm text-white">{location}</p>
              </div>
            </div>
          </div>
        </div>
      </MotionWrapper>
    </section>
  );
}