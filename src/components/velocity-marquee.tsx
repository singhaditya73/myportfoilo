"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef } from "react";

const ITEMS = [
  "RUST",
  "TYPESCRIPT",
  "PYTHON",
  "VOICE AI",
  "RAG SYSTEMS",
  "ELECTRON",
  "NEXT.JS",
  "MCP AGENTS",
  "REAL-TIME WEBRTC",
  "OPEN SOURCE",
];

export function VelocityTicker() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 1.5], {
    clamp: false,
  });

  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * -6 * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;

    moveBy += directionFactor.current * moveBy * Math.abs(vf);

    const next = baseX.get() + moveBy;
    baseX.set(next <= -50 ? 0 : next >= 0 ? -50 : next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="relative overflow-hidden rounded-full border border-white/10 bg-zinc-950/65 py-2.5 backdrop-blur-md select-none">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-zinc-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-zinc-950 to-transparent" />

      <motion.div
        style={{ x }}
        className="flex w-max items-center gap-8 font-mono text-[11px] tracking-[0.22em] whitespace-nowrap text-zinc-400"
      >
        {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-8">
            <span className="transition-colors hover:text-white">{item}</span>
            <span className="size-1 rounded-full bg-amber-400/70" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
