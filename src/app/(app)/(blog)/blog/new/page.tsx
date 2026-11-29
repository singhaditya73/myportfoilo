import { ArrowLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { BlogPasswordGate } from "@/components/blog-password-gate";
import { BlogPublisher } from "@/components/blog-publisher";
import { Button } from "@/components/ui/button";
import { isBlogAuthenticated } from "@/lib/blog-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Write / Upload Blog Post",
  description: "Create or upload a new MDX blog post to the portfolio.",
};

export default async function NewBlogPostPage() {
  const isAuthed = await isBlogAuthenticated();

  return (
    <div className="bg-background/72 backdrop-blur-md dark:bg-zinc-950/68">
      <div className="screen-line-after -mt-px flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <div>
          <h1 className="font-heading text-xl font-semibold sm:text-3xl">
            Publish a Blog Post
          </h1>
          <p className="text-xs text-muted-foreground sm:text-sm">
            {isAuthed
              ? "Upload an existing .mdx file or write a new article below."
              : "Protected author studio."}
          </p>
        </div>

        <Button variant="ghost" size="sm" asChild>
          <Link href="/blog">
            <ArrowLeftIcon className="size-4" />
            <span>Back to Blog</span>
          </Link>
        </Button>
      </div>

      {isAuthed ? <BlogPublisher /> : <BlogPasswordGate />}
    </div>
  );
}
