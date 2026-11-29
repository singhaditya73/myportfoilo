import crypto from "crypto";
import { cookies } from "next/headers";

export const BLOG_AUTH_COOKIE = "blog_auth_token";

// SHA-256 digest of the blog publishing password (plaintext is never stored)
const PASSWORD_SHA256_HEX =
  "c194c917657a4752e3710305ad700cdae791411ba70b6bd200e50e3e48891985";

function getSigningSecret(): string {
  return process.env.BLOG_SESSION_SECRET || PASSWORD_SHA256_HEX;
}

export function verifyBlogPassword(candidate: string): boolean {
  if (!candidate) return false;
  const candidateHash = crypto
    .createHash("sha256")
    .update(candidate, "utf8")
    .digest();
  const expectedHash = Buffer.from(PASSWORD_SHA256_HEX, "hex");
  if (candidateHash.length !== expectedHash.length) return false;
  return crypto.timingSafeEqual(candidateHash, expectedHash);
}

export function createBlogSessionToken(): string {
  const expiresAt = Date.now() + 1000 * 60 * 60 * 24; // 24 hours
  const payload = String(expiresAt);
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifyBlogSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [payload, sigHex] = parts;
  const expiresAt = Number(payload);
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return false;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest();
  const providedSig = Buffer.from(sigHex, "hex");

  if (expectedSig.length !== providedSig.length) return false;
  return crypto.timingSafeEqual(expectedSig, providedSig);
}

export async function isBlogAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(BLOG_AUTH_COOKIE)?.value;
  return verifyBlogSessionToken(token);
}
