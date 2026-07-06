"use client";

import { motion, useScroll } from "framer-motion";

/** Thin scroll-progress bar. Animates scaleX (GPU) rather than width. */
export default function ProgressBar() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 top-0 z-[120] h-[3px] w-full origin-left bg-accent shadow-[0_0_12px_var(--accent)]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
