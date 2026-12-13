import crypto from "node:crypto";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

export const SESSION_COOKIE_NAME = "ent203_session";

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET || process.env.APP_SESSION_SECRET;
  if (secret && secret.length >= 16) return secret;
  // Deterministic local fallback only for dev/test when env var is omitted
  return "ent203-local-dev-session-secret-change-in-production";
}

export interface SessionPayload {
  userId: string;
  role: "LEARNER" | "ADMIN";
  exp: number;
}

export function signSessionToken(payload: SessionPayload): string {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): SessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(data)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as SessionPayload;
    if (!parsed.userId || !parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function setSessionCookie(userId: string, role: "LEARNER" | "ADMIN") {
  const cookieStore = await cookies();
  const token = signSessionToken({
    userId,
    role,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  });
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && process.env.ALLOW_INSECURE_LOCAL_COOKIE !== "true",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

/**
 * Returns the authenticated user from HttpOnly session cookie.
 * For zero-friction personal study on learner routes, falls back to the seeded default learner account
 * ONLY when `requireExplicitSession` is false (never grants ADMIN privileges!).
 */
export async function getCurrentUser(options?: { requireExplicitSession?: boolean }) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const payload = verifySessionToken(token);

  if (payload) {
    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (user) return user;
  }

  if (options?.requireExplicitSession) {
    return null;
  }

  // Fallback to default personal learner account (strictly LEARNER role)
  return prisma.user.findFirst({
    where: { role: "LEARNER" },
    orderBy: { createdAt: "asc" },
  });
}

/**
 * Strict Admin guard — MUST have a valid signed session cookie belonging to a DB user with role === "ADMIN".
 */
export async function requireAdmin() {
  const user = await getCurrentUser({ requireExplicitSession: true });
  if (!user || user.role !== "ADMIN") {
    return null;
  }
  return user;
}
