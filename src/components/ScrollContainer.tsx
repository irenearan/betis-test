"use client";

import type { ReactNode } from "react";
import { motion, useScroll } from "motion/react";

type ScrollContainerProps = {
  children: ReactNode;
};

export function ScrollContainer({ children }: ScrollContainerProps) {
  const { scrollYProgress } = useScroll();

  return (
    <>
      {/* Barra de progreso (debug útil) */}
      <motion.div
        className="fixed left-0 top-0 h-1 w-full origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      <main>{children}</main>
    </>
  );
}
