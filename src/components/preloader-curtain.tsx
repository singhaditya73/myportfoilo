"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export function PreloaderCurtain() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("portfolio_entered")) return;

    setShow(true);
    let current = 0;
    const interval = window.setInterval(() => {
      current += Math.floor(Math.random() * 18) + 12;
      if (current >= 100) {
        setProgress(100);
        clearInterval(interval);
        window.setTimeout(() => {
          setShow(false);
          sessionStorage.setItem("portfolio_entered", "1");
        }, 220);
      } else {
        setProgress(current);
      }
    }, 55);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-zinc-950 p-6 text-white sm:p-10"
        >
          <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
            <span>ADITYA SINGH</span>
            <span>PORTFOLIO · 2026</span>
          </div>

          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-3xl font-bold tracking-tight sm:text-5xl"
            >
              AI Systems &amp; Full-Stack
            </motion.p>
          </div>

          <div className="flex items-end justify-between">
            <span className="font-mono text-xs text-zinc-500">
              LOADING EXPERIENCE
            </span>
            <span className="font-mono text-5xl font-bold tracking-tighter tabular-nums sm:text-7xl">
              {String(progress).padStart(2, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
