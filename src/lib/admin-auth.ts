import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "conybeare_admin_session";
const PAYLOAD = "admin:authorized:v1";

function getAdminSecret(): string | null {
  const password = process.env.ADMIN_PASSWORD?.trim();
  if (!password) return null;
  return password;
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
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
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
