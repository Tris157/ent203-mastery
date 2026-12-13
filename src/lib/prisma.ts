import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Resolves the Prisma SQLite datasource cleanly across both local development
 * and read-only serverless environments (Vercel Lambda where only /tmp is writable).
 */
function resolveDatabaseUrl(): string {
  const raw = process.env.DATABASE_URL?.trim().replace(/^["']|["']$/g, "");
  const isVercel = process.env.VERCEL === "1" || Boolean(process.env.VERCEL_ENV);

  if (isVercel) {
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

  if (raw && raw.startsWith("file:")) {
    return raw;
  }

  return "file:./dev.db";
}

function createPrismaClient(): PrismaClient {
  const resolvedUrl = resolveDatabaseUrl();
  return new PrismaClient({
    datasources: { db: { url: resolvedUrl } },
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
