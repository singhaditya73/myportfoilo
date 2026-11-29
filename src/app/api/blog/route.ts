import fs from "fs";
import matter from "gray-matter";
import { NextResponse } from "next/server";
import path from "path";
import { z } from "zod";

import { isBlogAuthenticated } from "@/lib/blog-auth";

const publishSchema = z.object({
  title: z.string().min(1, "Title is required").max(160),
  slug: z
    .string()
    .min(1, "Slug is required")
    .max(120)
    .regex(
      /^[a-z0-9-]+$/,
      "Slug must be lowercase letters, numbers, and hyphens"
    ),
  description: z.string().max(400).optional().default(""),
  category: z.string().max(60).optional().default("Engineering"),
  image: z
    .string()
    .optional()
    .default("/images/backgrounds/HYSe6DuaYAA0ECT.jpeg"),
  content: z.string().min(1, "Content is required"),
  isNew: z.boolean().optional().default(true),
});

export async function POST(request: Request) {
  try {
    const authed = await isBlogAuthenticated();
    if (!authed) {
      return NextResponse.json(
        { error: "Unauthorized: valid blog password required" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = publishSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid blog post payload",
        },
        { status: 400 }
      );
    }

    const { title, slug, description, category, image, content, isNew } =
      parsed.data;

    const today = new Date().toISOString().slice(0, 10);
    const frontmatter = {
      title,
      description,
      image,
      category,
      createdAt: today,
      updatedAt: today,
      new: isNew,
    };

    const mdxSource = matter.stringify(content.trim() + "\n", frontmatter);
    const blogDir = path.join(process.cwd(), "src", "content", "blog");
    const targetPath = path.join(blogDir, `${slug}.mdx`);

    if (!fs.existsSync(blogDir)) {
      fs.mkdirSync(blogDir, { recursive: true });
    }

    fs.writeFileSync(targetPath, mdxSource, "utf-8");

    return NextResponse.json({
      ok: true,
      slug,
      url: `/blog/${slug}`,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to save blog post";
    return NextResponse.json(
      {
        error:
          "Could not write to filesystem (if deployed on a read-only host, use Download .mdx instead). " +
          message,
      },
      { status: 500 }
    );
  }
}
