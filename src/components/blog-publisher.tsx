"use client";

import {
  CheckCircle2Icon,
  DownloadIcon,
  EyeIcon,
  FileTextIcon,
  Loader2Icon,
  LockIcon,
  PenLineIcon,
  UploadCloudIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type DragEvent } from "react";
import Markdown from "react-markdown";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { BACKGROUND_ARTWORKS } from "@/data/backgrounds";
import { cn } from "@/lib/utils";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 100);
}

function parseClientFrontmatter(raw: string) {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!match) {
    return { meta: {} as Record<string, string>, body: raw };
  }

  const metaLines = match[1].split("\n");
  const meta: Record<string, string> = {};
  for (const line of metaLines) {
    const idx = line.indexOf(":");
    if (idx > 0) {
      const key = line.slice(0, idx).trim();
      const val = line
        .slice(idx + 1)
        .trim()
        .replace(/^["']|["']$/g, "");
      meta[key] = val;
    }
  }

  return { meta, body: match[2] };
}

export function BlogPublisher() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Engineering");
  const [image, setImage] = useState(BACKGROUND_ARTWORKS[0].src);
  const [content, setContent] = useState(
    "## Introduction\n\nWrite your thoughts here in **Markdown / MDX**...\n\n```ts\nconsole.log('Hello from my portfolio blog!');\n```\n"
  );
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugEdited) {
      setSlug(slugify(val));
    }
  };

  const ingestFile = async (file: File) => {
    if (!file.name.endsWith(".mdx") && !file.name.endsWith(".md")) {
      toast.error("Please upload a .mdx or .md file");
      return;
    }

    const text = await file.text();
    const { meta, body } = parseClientFrontmatter(text);

    const fileBase = file.name.replace(/\.(mdx|md)$/i, "");
    const nextTitle = meta.title || fileBase.replace(/-/g, " ");

    setTitle(nextTitle);
    setSlug(slugify(fileBase));
    setSlugEdited(true);
    if (meta.description) setDescription(meta.description);
    if (meta.category) setCategory(meta.category);
    if (meta.image) setImage(meta.image);
    setContent(body.trim());

    toast.success(`Loaded "${file.name}" into editor`);
  };

  const handleFileInput = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) await ingestFile(file);
  };

  const handleDrop = async (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) await ingestFile(file);
  };

  const handleDownloadMdx = () => {
    const today = new Date().toISOString().slice(0, 10);
    const safeSlug = slug || slugify(title) || "untitled-post";
    const mdx = `---
title: "${title.replace(/"/g, '\\"')}"
description: "${description.replace(/"/g, '\\"')}"
image: "${image}"
category: "${category}"
createdAt: "${today}"
updatedAt: "${today}"
new: true
---

${content.trim()}
`;

    const blob = new Blob([mdx], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${safeSlug}.mdx`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${safeSlug}.mdx`);
  };

  const handlePublish = async () => {
    const safeSlug = slug || slugify(title);
    if (!title.trim() || !safeSlug || !content.trim()) {
      toast.error("Please fill in Title, Slug, and Content");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          slug: safeSlug,
          description: description.trim(),
          category: category.trim() || "Engineering",
          image,
          content,
          isNew: true,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to publish post");
        return;
      }

      toast.success("Blog post published!");
      router.push(data.url || `/blog/${safeSlug}`);
      router.refresh();
    } catch {
      toast.error("Network error while publishing post");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 p-4">
      {/* Dropzone for .mdx / .md upload */}
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 text-center transition-colors",
          isDragging
            ? "border-info bg-info/10"
            : "border-edge bg-background/60 hover:border-foreground/30 hover:bg-accent/40"
        )}
      >
        <input
          type="file"
          accept=".mdx,.md"
          onChange={handleFileInput}
          className="hidden"
        />
        <UploadCloudIcon className="size-7 text-muted-foreground" />
        <div className="space-y-0.5">
          <p className="text-sm font-medium">
            Drop an <code className="font-mono text-xs">.mdx</code> or{" "}
            <code className="font-mono text-xs">.md</code> file here, or click
            to browse
          </p>
          <p className="text-xs text-muted-foreground">
            Frontmatter (title, description, category, image) is auto-detected
          </p>
        </div>
      </label>

      {/* Metadata fields */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="font-mono text-xs text-muted-foreground">
            Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Building Autonomous AI Agents in 2026"
            className="w-full rounded-lg border border-edge bg-background/80 px-3 py-2 text-sm outline-none focus:border-ring"
          />
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-xs text-muted-foreground">
            URL Slug *
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => {
              setSlugEdited(true);
              setSlug(slugify(e.target.value));
            }}
            placeholder="building-autonomous-ai-agents"
            className="w-full rounded-lg border border-edge bg-background/80 px-3 py-2 font-mono text-sm outline-none focus:border-ring"
          />
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <label className="font-mono text-xs text-muted-foreground">
            Short Description
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Notes on architecture, tool calling, and production reliability."
            className="w-full rounded-lg border border-edge bg-background/80 px-3 py-2 text-sm outline-none focus:border-ring"
          />
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-xs text-muted-foreground">
            Category
          </label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Engineering, AI, Systems..."
            className="w-full rounded-lg border border-edge bg-background/80 px-3 py-2 text-sm outline-none focus:border-ring"
          />
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-xs text-muted-foreground">
            Cover Image URL
          </label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="/images/backgrounds/..."
            className="w-full rounded-lg border border-edge bg-background/80 px-3 py-2 font-mono text-xs outline-none focus:border-ring"
          />
        </div>
      </div>

      {/* Classical Cover Art Quick Picker */}
      <div className="space-y-2">
        <p className="font-mono text-xs text-muted-foreground">
          Or pick a classical halftone cover:
        </p>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {BACKGROUND_ARTWORKS.map((art) => (
            <button
              key={art.id}
              type="button"
              onClick={() => setImage(art.src)}
              title={art.title}
              className={cn(
                "relative h-12 w-20 shrink-0 overflow-hidden rounded-md border transition-all",
                image === art.src
                  ? "border-transparent ring-2 ring-ring"
                  : "border-edge opacity-70 hover:opacity-100"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={art.src}
                alt={art.title}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Write / Preview Switcher */}
      <div className="overflow-hidden rounded-xl border border-edge bg-background/80">
        <div className="flex items-center justify-between border-b border-edge px-3 py-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setTab("write")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                tab === "write"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <PenLineIcon className="size-3.5" />
              <span>Write MDX</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("preview")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                tab === "preview"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <EyeIcon className="size-3.5" />
              <span>Preview</span>
            </button>
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
            <FileTextIcon className="size-3" />
            {content.trim().split(/\s+/).filter(Boolean).length} words
          </span>
        </div>

        {tab === "write" ? (
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={14}
            placeholder="Write your blog post in Markdown or MDX..."
            className="w-full resize-y bg-transparent p-4 font-mono text-sm leading-relaxed outline-none"
          />
        ) : (
          <div className="prose max-w-none p-4 prose-zinc dark:prose-invert">
            <Markdown>{content}</Markdown>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={async () => {
            await fetch("/api/blog/auth", { method: "DELETE" });
            toast.success("Studio locked");
            router.refresh();
          }}
        >
          <LockIcon className="size-4" />
          <span>Lock Studio</span>
        </Button>

        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" variant="outline" onClick={handleDownloadMdx}>
            <DownloadIcon className="size-4" />
            <span>Download .mdx</span>
          </Button>

          <Button type="button" onClick={handlePublish} disabled={isSubmitting}>
            {isSubmitting ? (
              <Loader2Icon className="size-4 animate-spin" />
            ) : (
              <CheckCircle2Icon className="size-4" />
            )}
            <span>{isSubmitting ? "Publishing..." : "Publish Post"}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
