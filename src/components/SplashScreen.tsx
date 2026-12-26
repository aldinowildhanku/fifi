"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 2000); // Durasi disesuaikan sedikit agar logo tampil optimal

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B1220] text-[#F1F5F9] px-6"
        >
          {/* Logo Brand Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="w-24 h-24 sm:w-28 sm:h-28 mb-6 p-2 rounded-full bg-[#1D4ED8]/10 border border-[#60A5FA]/20 flex items-center justify-center"
          >
            <img
              src="/logo.png"
              alt="Nabiila Rahayu Fithriyyah Logo"
              className="w-full h-full object-contain invert brightness-125"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[11px] uppercase tracking-[0.28em] text-[#60A5FA] mb-3"
          >
            Portfolio — 2026
          </motion.p>

          <div className="overflow-hidden pb-2">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight text-center"
            >
              Nabiila Rahayu{" "}
              <span className="italic text-[#60A5FA]">Fithriyyah</span>
            </motion.h1>
          </div>

          <div className="mt-8 w-44 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-full w-full bg-[#60A5FA]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}