"use client";

import { motion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { CommandMenu } from "@/components/command-menu";
import { MobileNav } from "@/components/mobile-nav";
import { NavItemGitHub } from "@/components/nav-item-github";
import { MAIN_NAV } from "@/config/site";
import { cn } from "@/lib/utils";

import { BrandContextMenu } from "./brand-context-menu";
import { SiteHeaderMark } from "./site-header-mark";

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Razor-thin scroll progress bar at the very top edge */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-blue-500 via-amber-400 to-purple-500"
      />

      {/* Spacer so content never sits under the floating pill */}
      <div className="h-20" />

      <header className="pointer-events-none fixed inset-x-0 top-3.5 z-50 flex justify-center px-3">
        <motion.div
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "pointer-events-auto flex h-12 w-full max-w-4xl items-center justify-between gap-2 rounded-full px-2.5 sm:gap-3 sm:px-4",
            "border border-black/10 bg-white/80 shadow-[0_10px_35px_rgba(0,0,0,0.18)] backdrop-blur-xl",
            "dark:border-white/15 dark:bg-zinc-950/75 dark:shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
          )}
        >
          {/* Left: Brand Mark */}
          <BrandContextMenu>
            <Link
              href="/"
              aria-label="Home"
              className="flex shrink-0 items-center gap-2 rounded-full px-1.5 py-1 transition-opacity hover:opacity-80 [&_svg]:h-6 [&_svg]:w-6"
            >
              <SiteHeaderMark />
            </Link>
          </BrandContextMenu>

          {/* Center: Floating Pill Nav */}
          <nav
            aria-label="Primary"
            className="hidden min-w-0 items-center gap-1 sm:flex"
          >
            {MAIN_NAV.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href.startsWith("/#")
                    ? false
                    : item.href === "/blog"
                      ? pathname === "/blog" ||
                        (pathname.startsWith("/blog/") &&
                          pathname !== "/blog/new")
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative shrink-0 rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors",
                    isActive
                      ? "text-white dark:text-zinc-950"
                      : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="header-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-zinc-950 dark:bg-white"
                    />
                  )}
                  <span className="relative z-10">{item.title}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Utilities */}
          <div className="flex shrink-0 items-center gap-1.5">
            <CommandMenu />
            <NavItemGitHub />
            <MobileNav className="sm:hidden" items={MAIN_NAV} />
          </div>
        </motion.div>
      </header>
    </>
  );
}
