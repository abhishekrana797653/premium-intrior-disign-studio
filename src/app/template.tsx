"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE_ARCHITECTURAL } from "@/lib/motion";

/**
 * Shared top-to-bottom reveal transition applied automatically across
 * Home (/), Portfolio (/portfolio), and Trust & Google Reviews (/trust-reviews).
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0.25, clipPath: "inset(0% 0% 6% 0%)", y: 12 }}
      animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
      transition={{ duration: 0.72, ease: EASE_ARCHITECTURAL }}
    >
      {children}
    </motion.div>
  );
}
