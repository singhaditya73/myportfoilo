import { Slot as SlotPrimitive } from "radix-ui";
import React from "react";

const Slot = SlotPrimitive.Slot;

import { cn } from "@/lib/utils";

function Panel({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="panel"
      className={cn(
        "overflow-hidden rounded-2xl border border-black/10 bg-white/88 shadow-[0_16px_48px_rgba(0,0,0,0.12)] transition-all duration-300",
        "dark:border-white/12 dark:bg-zinc-950/78 dark:shadow-[0_20px_60px_rgba(0,0,0,0.5)]",
        className
      )}
      {...props}
    />
  );
}

function PanelHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="panel-header"
      className={cn("border-b border-edge/70 px-5 py-3.5", className)}
      {...props}
    />
  );
}

function PanelTitle({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"h2"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "h2";

  return (
    <Comp
      data-slot="panel-title"
      className={cn(
        "font-heading text-2xl font-semibold tracking-tight sm:text-3xl",
        className
      )}
      {...props}
    />
  );
}

function PanelContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="panel-body" className={cn("p-5", className)} {...props} />
  );
}

export { Panel, PanelContent, PanelHeader, PanelTitle };
