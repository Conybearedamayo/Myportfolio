import crypto from "crypto";
import { cookies, headers } from "next/headers";

const COOKIE_NAME = "conybeare_admin_session";
const PAYLOAD = "admin:authorized:v1";

function getAdminSecret(): string | null {
  const raw = process.env.ADMIN_PASSWORD?.trim();
  if (!raw) return null;
  const cleaned = raw.replace(/^["']|["']$/g, "").trim();
  return cleaned || null;
}

function signToken(secret: string): string {
  return crypto.createHmac("sha256", secret).update(PAYLOAD).digest("hex");
}

export function verifyPassword(input: string): {
  ok: boolean;
  configured: boolean;
} {
  const secret = getAdminSecret();
  if (!secret) {
    return { ok: false, configured: false };
  }
  const a = Buffer.from(input.trim(), "utf8");
  const b = Buffer.from(secret, "utf8");
  if (a.length !== b.length) {
    return { ok: false, configured: true };
  }
  return {
    ok: crypto.timingSafeEqual(a, b),
    configured: true,
  };
}

export async function createAdminSession(): Promise<void> {
  const secret = getAdminSecret();
  if (!secret) return;
  const token = signToken(secret);
  const store = await cookies();
  const hdrs = await headers();
  const proto = hdrs.get("x-forwarded-proto");
  const isHttps = proto === "https" || process.env.VERCEL === "1";

  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 60 * 60 * 12, // 12 hours
  });
}

export async function clearAdminSession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const secret = getAdminSecret();
  if (!secret) return false;
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return false;

  const expected = signToken(secret);
  const a = Buffer.from(token, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function isAdminPasswordConfigured(): boolean {
  return Boolean(getAdminSecret());
}
