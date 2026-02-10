"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

type RevealTextProps = {
  children: ReactNode;
  className?: string;
};

export function RevealText({ children, className }: RevealTextProps) {
  return (
    <span className={`relative inline-block ${className ?? ""}`}>
      {/* El texto real */}
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.6, once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10 inline-block"
      >
        {children}
      </motion.span>

      {/* “Wipe”/máscara que se desplaza */}
      <motion.span
        aria-hidden
        initial={{ scaleX: 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={{ amount: 0.6, once: true }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="absolute inset-0 origin-left z-20 bg-black/10 rounded-md"
      />
    </span>
  );
}
