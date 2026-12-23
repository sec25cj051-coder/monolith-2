import "express-async-errors";
import { env } from "./config/env";
import { createApp } from "./app";
import { prisma } from "./config/db";

validateEnv();

const app = createApp();

const server = app.listen(env.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`CareTrail backend listening on port ${env.PORT} (${env.NODE_ENV})`);
});

process.on("unhandledRejection", (err: unknown) => {
  // eslint-disable-next-line no-console
  console.error("Unhandled rejection:", err);
  process.exit(1);
});

process.on("SIGTERM", async () => {
  await prisma.$disconnect();
  server.close();
});

function validateEnv() {
  const missing: string[] = [];
  if (!env.DATABASE_URL) missing.push("DATABASE_URL");
  if (!env.JWT_SECRET || env.JWT_SECRET.length < 16) missing.push("JWT_SECRET (>=16 chars)");
  if (missing.length) {
    // eslint-disable-next-line no-console
    console.error(`Missing required env: ${missing.join(", ")}`);
    process.exit(1);
  }
}
