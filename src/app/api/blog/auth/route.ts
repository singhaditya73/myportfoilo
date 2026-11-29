import { NextResponse } from "next/server";

import {
  BLOG_AUTH_COOKIE,
  createBlogSessionToken,
  verifyBlogPassword,
} from "@/lib/blog-auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const password = typeof body?.password === "string" ? body.password : "";

    if (!verifyBlogPassword(password)) {
      return NextResponse.json(
        { error: "Incorrect password" },
        { status: 401 }
      );
    }

    const token = createBlogSessionToken();
    const response = NextResponse.json({ ok: true });

    response.cookies.set({
      name: BLOG_AUTH_COOKIE,
      value: token,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(BLOG_AUTH_COOKIE);
  return response;
}
