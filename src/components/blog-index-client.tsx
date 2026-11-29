"use client";

import dayjs from "dayjs";
import { SearchIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { PostItem } from "@/components/post-item";
import { cn } from "@/lib/utils";
import type { Post } from "@/types/blog";

export function BlogIndexClient({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const p of posts) {
      if (p.metadata.category) set.add(p.metadata.category);
    }
    return ["All", ...Array.from(set)];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts
      .slice()
      .sort((a, b) =>
        dayjs(b.metadata.createdAt).diff(dayjs(a.metadata.createdAt))
      )
      .filter((post) => {
        const matchesCat =
          selectedCategory === "All" ||
          post.metadata.category === selectedCategory;
        const matchesQuery =
          !q ||
          post.metadata.title.toLowerCase().includes(q) ||
          (post.metadata.description || "").toLowerCase().includes(q);
        return matchesCat && matchesQuery;
      });
  }, [posts, query, selectedCategory]);

  return (
    <div className="space-y-4 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full rounded-lg border border-edge bg-background/80 py-2 pr-3 pl-9 text-sm outline-none focus:border-ring"
          />
        </div>

        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "shrink-0 rounded-full px-3 py-1 font-mono text-xs transition-colors",
                selectedCategory === cat
                  ? "bg-foreground text-background"
                  : "border border-edge bg-background/70 text-muted-foreground hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-edge p-10 text-center text-sm text-muted-foreground">
          No blog posts yet. Click <strong>Write / Upload</strong> to publish
          your first article.
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-edge p-10 text-center text-sm text-muted-foreground">
          No posts match your filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filtered.map((post, index) => (
            <PostItem
              key={post.slug}
              post={post}
              shouldPreloadImage={index <= 4}
            />
          ))}
        </div>
      )}
    </div>
  );
}
