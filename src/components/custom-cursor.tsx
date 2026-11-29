"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest(
        "[data-cursor]"
      ) as HTMLElement | null;
      setLabel(cursorTarget?.dataset.cursor || null);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        scale: label ? 1 : 0.65,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.18 }}
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:flex"
    >
      {label ? (
        <div className="rounded-full bg-white px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-zinc-950 shadow-xl">
          {label}
        </div>
      ) : (
        <div className="size-3 rounded-full bg-white/80 mix-blend-difference" />
      )}
    </motion.div>
  );
}
