import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Resolves the Prisma SQLite datasource cleanly across both local development
 * and read-only serverless environments (e.g., Vercel Lambda where only /tmp is writable).
 */
function resolveDatabaseUrl(): string | undefined {
  const configured = process.env.DATABASE_URL;
  const isVercel = process.env.VERCEL === "1";

  if (!isVercel) {
    return configured;
  }

  // If user configured a remote DB (e.g., Postgres/Turso/libsql), honor it directly.
  if (configured && !configured.startsWith("file:")) {
    return configured;
  }

  const tmpDbPath = "/tmp/ent203.db";
  if (!fs.existsSync(tmpDbPath)) {
    const candidates = [
      path.join(process.cwd(), "prisma", "seed-template.db"),
      path.join(process.cwd(), "prisma", "dev.db"),
    ];
    const source = candidates.find((p) => fs.existsSync(p));
    if (source) {
      fs.copyFileSync(source, tmpDbPath);
    }
  }
  return `file:${tmpDbPath}`;
}

function createPrismaClient(): PrismaClient {
  const resolvedUrl = resolveDatabaseUrl();
  return new PrismaClient({
    ...(resolvedUrl ? { datasources: { db: { url: resolvedUrl } } } : {}),
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
