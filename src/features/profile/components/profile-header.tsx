"use client";

import { motion } from "motion/react";
import Image from "next/image";

import { SimpleTooltip } from "@/components/ui/tooltip";
import { USER } from "@/data/user";
import { FlipSentences } from "@/registry/flip-sentences";
import { cn } from "@/lib/utils";

import { AgeCounter } from "./age-counter";
import { VerifiedIcon } from "./verified-icon";

export function ProfileHeader() {
  return (
    <div className="screen-line-after flex border-x border-edge bg-background/78 backdrop-blur-md dark:bg-zinc-950/72">
      <div className="shrink-0 border-r border-edge p-1.5 sm:p-2">
        <motion.div
          whileHover={{ scale: 1.04, rotate: -1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative"
        >
          <div className="absolute -inset-0.5 rounded-full bg-gradient-to-tr from-blue-500/60 via-amber-400/50 to-purple-500/60 opacity-75 blur-[3px]" />
          <Image
            className="relative size-28 rounded-full object-cover ring-2 ring-background select-none sm:size-36"
            alt={`${USER.displayName}'s avatar`}
            src={USER.avatar}
            width={512}
            height={512}
            quality={100}
            priority
            unoptimized
          />
        </motion.div>
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div
          className={cn(
            "flex grow items-center justify-between px-4 py-2",
            "bg-size-[10px_10px] [--pattern-foreground:var(--color-edge)]/56 sm:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)]"
          )}
        >
          <FlipSentences
            sentences={USER.flipSentences}
            className="font-mono text-xs font-medium text-muted-foreground sm:text-sm"
          />
          <span className="hidden font-mono text-[11px] text-muted-foreground/70 select-none sm:inline">
            @{USER.username}
          </span>
        </div>

        <div className="border-t border-edge">
          <motion.h1
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="flex items-center px-4 py-1.5 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {USER.displayName}
            &nbsp;
            <SimpleTooltip content="Verified">
              <VerifiedIcon className="size-[0.6em] text-info" />
            </SimpleTooltip>
          </motion.h1>

          <div className="flex min-h-11 items-center justify-between border-t border-edge px-4 py-2">
            <p className="font-mono text-xs text-muted-foreground sm:text-sm">
              been here for <AgeCounter /> years
            </p>
            <span className="font-mono text-[11px] text-muted-foreground">
              {USER.address}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
