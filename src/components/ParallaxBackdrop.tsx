"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxBackdrop() {
  const { scrollYProgress } = useScroll();
  const yTop = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const yMid = useTransform(scrollYProgress, [0, 1], ["0%", "-24%"]);
  const yBot = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
    >
      <motion.div
        style={{ y: yTop }}
        className="absolute -top-32 -left-24 w-[32rem] h-[32rem] rounded-full bg-blue-500/20 dark:bg-blue-500/18 blur-[120px]"
      />
      <motion.div
        style={{ y: yMid }}
        className="absolute top-[38%] -right-28 w-[34rem] h-[34rem] rounded-full bg-sky-400/20 dark:bg-sky-500/14 blur-[130px]"
      />
      <motion.div
        style={{ y: yBot }}
        className="absolute bottom-[-8rem] left-[22%] w-[28rem] h-[28rem] rounded-full bg-indigo-400/15 dark:bg-indigo-500/15 blur-[120px]"
      />
    </div>
  );
}