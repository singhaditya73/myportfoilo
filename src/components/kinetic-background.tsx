"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useState } from "react";

import { BACKGROUND_ARTWORKS } from "@/data/backgrounds";

export function KineticBackground() {
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll();

  // Smooth pointer parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 40, damping: 24, mass: 0.8 });
  const smoothY = useSpring(mouseY, { stiffness: 40, damping: 24, mass: 0.8 });

  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  // Sync active artwork with scroll position
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const total = BACKGROUND_ARTWORKS.length;
      const mapped = Math.min(total - 1, Math.floor(latest * total));
      setActiveIndex(mapped);
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  // Track pointer movement globally for subtle depth parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const currentArtwork =
    BACKGROUND_ARTWORKS[activeIndex] ?? BACKGROUND_ARTWORKS[0];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-zinc-950 select-none"
    >
      {/* Razor-sharp cross-dissolving 4K halftone artworks */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentArtwork.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1.01 }}
          exit={{ opacity: 0, scale: 1.0 }}
          transition={{
            opacity: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
          }}
          style={{
            x: parallaxX,
            y: parallaxY,
          }}
          className="absolute -inset-5 will-change-transform"
        >
          <motion.div
            animate={{
              scale: [1.0, 1.045, 1.0],
              x: ["0%", "-1%", "0%"],
              y: ["0%", "-0.6%", "0%"],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-full"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentArtwork.src}
              alt=""
              className="h-full w-full object-cover object-center opacity-90 contrast-105 saturate-110"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Light, directional contrast scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(9,9,11,0.22) 0%, rgba(9,9,11,0.52) 72%, rgba(9,9,11,0.78) 100%)",
        }}
      />

      {/* Hue-matched ambient edge aura */}
      <motion.div
        animate={{
          background: `radial-gradient(55% 45% at 15% 15%, ${currentArtwork.glow}, transparent 70%)`,
        }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 mix-blend-screen"
      />
    </div>
  );
}
