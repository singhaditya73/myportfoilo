"use client";

import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowDownIcon,
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  MailIcon,
  SparklesIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

import { BrandContextMenu } from "@/components/brand-context-menu";
import { ChanhDaiMark } from "@/components/chanhdai-mark";
import { Magnetic } from "@/components/magnetic";
import { Meteors } from "@/components/ui/meteors";
import { MovingBorderButton } from "@/components/ui/moving-border";
import { Spotlight } from "@/components/ui/spotlight";
import { SimpleTooltip } from "@/components/ui/tooltip";
import { USER } from "@/data/user";
import { ContactModal } from "@/features/profile/components/overview/contact-modal";
import { FlipSentences } from "@/registry/flip-sentences";

import { AgeCounter } from "./age-counter";
import { VerifiedIcon } from "./verified-icon";

export function ProfileCover() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.82]);

  const words =
    `${USER.bio} Crafting LLM systems, real-time intelligent apps, and expressive web interfaces.`.split(
      " "
    );

  return (
    <BrandContextMenu>
      <motion.section
        ref={heroRef}
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-zinc-950/35 p-4 text-white shadow-[0_24px_80px_rgba(0,0,0,0.45)] will-change-transform sm:min-h-[450px] sm:rounded-3xl sm:p-10"
      >
        {/* Aceternity Spotlight & Meteors */}
        <Spotlight
          className="-top-28 -left-16 md:-top-20 md:left-24"
          fill="#60a5fa"
        />
        <Meteors />

        {/* Subtle luminous top-edge hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent"
        />

        {/* Subtle dark gradient ONLY on the left half so the classical artwork on the right stays crystal clear */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-1 bg-gradient-to-r from-zinc-950/88 via-zinc-950/48 to-transparent"
        />

        {/* Top row: Status pill + Brand Mark */}
        <div className="flex items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 font-mono text-xs text-zinc-100 backdrop-blur-md"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span>Available for AI &amp; Full-Stack Roles</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, rotate: -10 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ChanhDaiMark
              id="js-cover-mark"
              className="hidden h-8 w-auto text-white/80 sm:block"
            />
          </motion.div>
        </div>

        {/* Main Hero Identity */}
        <div className="my-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-4"
            >
              {/* Avatar with rotating conic gradient orbit */}
              <motion.div
                whileHover={{ scale: 1.06 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="relative shrink-0 p-[2.5px]"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#3b82f6,#f59e0b,#a855f7,#3b82f6)] opacity-90"
                />
                <Image
                  className="relative size-16 rounded-full object-cover ring-2 ring-zinc-950 select-none sm:size-24"
                  alt={`${USER.displayName}'s avatar`}
                  src={USER.avatar}
                  width={512}
                  height={512}
                  quality={100}
                  priority
                  unoptimized
                />
              </motion.div>

              <div className="min-w-0 space-y-1">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-amber-300 uppercase sm:text-[11px]">
                  <SparklesIcon className="size-3 shrink-0" />
                  <span className="truncate">
                    @{USER.username} · {USER.address}
                  </span>
                </p>
                <h1 className="flex items-center font-heading text-2xl font-bold tracking-tight text-white sm:text-5xl">
                  {USER.displayName}
                  &nbsp;
                  <SimpleTooltip content="Verified">
                    <VerifiedIcon className="size-[0.55em] text-info" />
                  </SimpleTooltip>
                </h1>
              </div>
            </motion.div>

            <div className="space-y-2.5">
              <FlipSentences
                sentences={USER.flipSentences}
                className="font-mono text-sm font-medium text-amber-200/95 sm:text-base"
              />

              {/* Staggered word-by-word kinetic text reveal */}
              <p className="flex flex-wrap gap-x-1.5 gap-y-0.5 text-sm leading-relaxed text-zinc-200/95 sm:text-base">
                {words.map((word, idx) => (
                  <motion.span
                    key={`${word}-${idx}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.15 + idx * 0.025,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </p>
            </div>

            {/* Magnetic Action Pills */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Magnetic>
                <MovingBorderButton as={Link} href="/#projects">
                  <span>Explore Work</span>
                  <ArrowDownRightIcon className="size-4" />
                </MovingBorderButton>
              </Magnetic>

              <Magnetic>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-4.5 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/15 sm:text-sm"
                >
                  <span>Read Blog</span>
                  <ArrowUpRightIcon className="size-4" />
                </Link>
              </Magnetic>

              <Magnetic>
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/15 px-4.5 py-2 text-xs font-medium text-amber-200 backdrop-blur-md transition-colors hover:bg-amber-400/25 sm:text-sm"
                >
                  <MailIcon className="size-3.5" />
                  <span>Connect</span>
                </button>
              </Magnetic>
            </motion.div>
          </div>
        </div>

        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
        />

        {/* Bottom bar: Live Age Counter & Animated Scroll Cue */}
        <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-xs text-zinc-300">
          <span>
            been here for <AgeCounter /> years
          </span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="hidden items-center gap-1.5 text-zinc-400 sm:inline-flex"
          >
            <span>Scroll to explore</span>
            <ArrowDownIcon className="size-3.5" />
          </motion.span>
        </div>
      </motion.section>
    </BrandContextMenu>
  );
}
