import { ArrowRightIcon, PenSquareIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

import { PostItem } from "@/components/post-item";
import { StaggerGrid } from "@/components/stagger-grid";
import { Button } from "@/components/ui/button";
import { getAllPosts } from "@/data/blog";

import { Panel, PanelHeader, PanelTitle } from "./panel";

export function Blog() {
  const allPosts = getAllPosts();

  return (
    <Panel id="blog">
      <PanelHeader className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <PanelTitle>Blog</PanelTitle>
          <span className="font-mono text-xs text-muted-foreground">
            ({allPosts.length})
          </span>
        </div>

        <Button variant="outline" size="sm" asChild>
          <Link href="/blog/new">
            <PenSquareIcon className="size-3.5" />
            <span>Write / Upload</span>
          </Link>
        </Button>
      </PanelHeader>

      <div className="relative p-4">
        {allPosts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/15 bg-zinc-950/40 px-4 py-10 text-center">
            <p className="font-mono text-xs text-muted-foreground sm:text-sm">
              No blog posts yet — articles will appear here once published.
            </p>
          </div>
        ) : (
          <StaggerGrid>
            {allPosts.slice(0, 4).map((post) => (
              <PostItem key={post.slug} post={post} />
            ))}
          </StaggerGrid>
        )}
      </div>

      <div className="screen-line-before flex flex-wrap items-center justify-center gap-3 py-3">
        <Button variant="secondary" asChild>
          <Link href="/blog">
            <span>All Posts</span>
            <ArrowRightIcon />
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/blog/new">
            <PenSquareIcon className="size-4" />
            <span>Upload .mdx</span>
          </Link>
        </Button>
      </div>
    </Panel>
  );
}
