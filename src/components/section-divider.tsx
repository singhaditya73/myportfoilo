"use client";

import { motion } from "motion/react";

interface SectionDividerProps {
  index: string;
  label: string;
}

export function SectionDivider({ index, label }: SectionDividerProps) {
  return (
    <div className="flex items-center gap-4 py-3 select-none">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="h-px flex-1 origin-right bg-gradient-to-r from-transparent to-white/25"
      />
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="rounded-full border border-white/15 bg-zinc-950/75 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-zinc-300 uppercase backdrop-blur-md"
      >
        {index} · {label}
      </motion.span>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="h-px flex-1 origin-left bg-gradient-to-l from-transparent to-white/25"
      />
    </div>
  );
}
