import dayjs from "dayjs";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import { SpotlightCard } from "@/components/spotlight-card";
import { cn } from "@/lib/utils";
import type { Post } from "@/types/blog";

export function PostItem({
  post,
  shouldPreloadImage,
}: {
  post: Post;
  shouldPreloadImage?: boolean;
}) {
  const coverSrc =
    post.metadata.image || "/images/backgrounds/HYSfFC0a0AAAXLi.jpeg";
  const wordCount = post.content.trim().split(/\s+/).filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <SpotlightCard className="h-full">
      <Link
        href={`/blog/${post.slug}`}
        data-cursor="READ ↗"
        className={cn("group/post flex h-full flex-col gap-2 p-2.5")}
      >
        <div className="relative overflow-hidden rounded-lg select-none [&_img]:aspect-1200/630">
          <Image
            src={coverSrc}
            alt={post.metadata.title}
            width={1200}
            height={630}
            quality={95}
            priority={shouldPreloadImage}
            unoptimized
            className="h-full w-full object-cover transition-transform duration-500 group-hover/post:scale-105"
          />

          <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-black/10 ring-inset dark:ring-white/10" />

          {post.metadata.new && (
            <span className="absolute top-2 right-2 rounded-md bg-info px-2 py-0.5 font-mono text-xs font-medium text-white shadow-sm">
              New
            </span>
          )}

          {post.metadata.category && (
            <span className="absolute bottom-2 left-2 rounded-md border border-white/15 bg-black/60 px-2 py-0.5 font-mono text-[11px] text-zinc-100 backdrop-blur-md">
              {post.metadata.category}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between gap-2 p-1.5">
          <div className="space-y-1">
            <h3 className="font-heading text-base leading-snug font-semibold text-balance decoration-ring underline-offset-4 group-hover/post:underline sm:text-lg">
              {post.metadata.title}
            </h3>
            {post.metadata.description && (
              <p className="line-clamp-2 text-xs text-muted-foreground sm:text-sm">
                {post.metadata.description}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between pt-1 font-mono text-xs text-muted-foreground">
            <time dateTime={dayjs(post.metadata.createdAt).toISOString()}>
              {dayjs(post.metadata.createdAt).format("DD MMM YYYY")}
            </time>
            <span>{readingMinutes} min read</span>
          </div>
        </div>
      </Link>
    </SpotlightCard>
  );
}
