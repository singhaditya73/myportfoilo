"use client";

import { motion } from "motion/react";

import { cn } from "@/lib/utils";

interface BorderBeamProps {
  className?: string;
  duration?: number;
}

export function BorderBeam({ className, duration = 8 }: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]",
        className
      )}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_300deg,rgba(96,165,250,0.65)_330deg,rgba(251,191,36,0.75)_350deg,transparent_360deg)] opacity-60"
      />
      <div className="absolute inset-[1px] rounded-[inherit] bg-transparent" />
    </div>
  );
}
