import { PenSquareIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { BlogIndexClient } from "@/components/blog-index-client";
import { Button } from "@/components/ui/button";
import { getAllPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles, engineering notes, and guides.",
};

export default function Page() {
  const allPosts = getAllPosts();

  return (
    <div className="bg-background/72 backdrop-blur-md dark:bg-zinc-950/68">
      <div className="screen-line-after -mt-px flex items-center justify-between gap-2 px-4 py-3">
        <div className="flex items-baseline gap-2">
          <h1 className="font-heading text-3xl font-semibold">Blog</h1>
          <span className="font-mono text-xs text-muted-foreground">
            ({allPosts.length} posts)
          </span>
        </div>

        <Button size="sm" asChild>
          <Link href="/blog/new">
            <PenSquareIcon className="size-4" />
            <span>Write / Upload</span>
          </Link>
        </Button>
      </div>

      <BlogIndexClient posts={allPosts} />
    </div>
  );
}
