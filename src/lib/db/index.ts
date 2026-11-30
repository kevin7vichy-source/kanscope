import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@/lib/db/schema";

const globalForDb = globalThis as unknown as {
  pg?: ReturnType<typeof postgres>;
};

export function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) {
    throw new Error("DATABASE_URL is not set. Run pnpm db:up or copy .env.example to .env.local.");
  }
  return url;
}

function getClient() {
  if (!globalForDb.pg) {
    globalForDb.pg = postgres(getDatabaseUrl(), {
      max: 8,
      idle_timeout: 20,
      connect_timeout: 10,
    });
  }
  return globalForDb.pg;
}

export function getDb() {
  return drizzle(getClient(), { schema });
}

export const db = new Proxy({} as ReturnType<typeof getDb>, {
  get(_target, prop, receiver) {
    const instance = getDb();
    const value = Reflect.get(instance, prop, receiver);
    return typeof value === "function" ? value.bind(instance) : value;
  },
});
