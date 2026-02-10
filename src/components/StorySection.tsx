"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

type StorySectionProps = {
  id: string;
  title?: string;
  children?: ReactNode;
  className?: string;
};

export function StorySection({
  id,
  title,
  children,
  className,
}: StorySectionProps) {
  return (
    <section id={id} className={`h-screen w-full ${className ?? ""}`}>
      <motion.div
        className="h-full px-6 py-16 flex flex-col justify-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.5, once: true }}
        transition={{ duration: 0.6 }}
      >
        {title ? (
          <h2 className="text-4xl font-semibold mb-6">{title}</h2>
        ) : null}
        <div className="text-lg leading-relaxed">{children}</div>
      </motion.div>
    </section>
  );
}
