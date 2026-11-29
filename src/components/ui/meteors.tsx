"use client";

import { motion } from "motion/react";

import { cn } from "@/lib/utils";

const METEOR_SEEDS = [
  { left: "12%", delay: 0.2, duration: 4.5 },
  { left: "28%", delay: 1.4, duration: 5.2 },
  { left: "45%", delay: 0.8, duration: 3.8 },
  { left: "63%", delay: 2.1, duration: 4.8 },
  { left: "78%", delay: 0.5, duration: 5.6 },
  { left: "89%", delay: 1.9, duration: 4.2 },
];

export function Meteors({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {METEOR_SEEDS.map((m, idx) => (
        <motion.span
          key={idx}
          initial={{ x: 0, y: -40, opacity: 0 }}
          animate={{
            x: [-20, -260],
            y: [-40, 320],
            opacity: [0, 0.85, 0],
          }}
          transition={{
            duration: m.duration,
            delay: m.delay,
            repeat: Infinity,
            repeatDelay: 2.5,
            ease: "linear",
          }}
          style={{ left: m.left, top: "0%" }}
          className="absolute h-0.5 w-0.5 rotate-[215deg] rounded-full bg-amber-300 shadow-[0_0_0_1px_#ffffff10] before:absolute before:top-1/2 before:h-[1px] before:w-[56px] before:-translate-y-1/2 before:bg-gradient-to-r before:from-amber-300/80 before:to-transparent"
        />
      ))}
    </div>
  );
}
