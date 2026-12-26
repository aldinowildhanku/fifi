"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { portfolioData } from "../data/portfolio";

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-[var(--border)] py-8 mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)]">
        <p>
          © {year} {portfolioData.personal.name}. All rights reserved.
        </p>

        <p className="inline-flex items-center gap-1.5">
          Made with
          <Heart
            size={13}
            className="text-rose-500 fill-rose-500"
            aria-label="love"
          />
          by{" "}
          <a
            href="https://aldinowildhanku.my.id"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[var(--fg)] hover:text-[var(--accent)] underline underline-offset-4 decoration-[var(--border)] hover:decoration-[var(--accent)] transition-colors"
          >
            Aldino
          </a>
        </p>

        <p>{portfolioData.personal.location}</p>
      </div>
    </footer>
  );
}