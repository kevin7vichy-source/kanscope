import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq, lt } from "drizzle-orm";
import { db } from "@/lib/db";
import { admins, sessions } from "@/lib/db/schema";
import { getAdminUsername, SESSION_COOKIE, SESSION_TTL_MS } from "@/lib/auth/config";
import { loadAdminSecret } from "@/lib/auth/config";
import { verifyPassword, hashPassword } from "@/lib/auth/password";

export type AdminSession = {
  adminId: number;
  username: string;
};

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function cookieOptions(expires: Date) {
  return {
    name: SESSION_COOKIE,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  };
}

export async function verifyAdminCredentials(username: string, password: string): Promise<boolean> {
  const expectedUser = getAdminUsername();
  if (username !== expectedUser) return false;
  const secret = loadAdminSecret();
  if (secret.kind === "missing") return false;
  if (secret.kind === "hash") return verifyPassword(password, secret.value);
  // Timing-safe-ish compare via scrypt of the stored plaintext once per process would
  // still keep the file value out of the database. Direct compare uses a hash of both.
  const stored = await hashPassword(secret.value);
  return verifyPassword(password, stored);
}

export async function createSession(username: string): Promise<void> {
  const [admin] = await db
    .insert(admins)
    .values({ username, lastLoginAt: new Date() })
    .onConflictDoUpdate({
      target: admins.username,
      set: { lastLoginAt: new Date() },
    })
    .returning();
  if (!admin) throw new Error("Failed to upsert admin");

  await db.delete(sessions).where(lt(sessions.expiresAt, new Date()));

  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_TTL_MS);
  await db.insert(sessions).values({
    id: hashToken(token),
    adminId: admin.id,
    expiresAt: expires,
  });
  const jar = await cookies();
  jar.set({ ...cookieOptions(expires), value: token });
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    await db.delete(sessions).where(eq(sessions.id, hashToken(token)));
  }
  jar.set({ ...cookieOptions(new Date(0)), value: "" });
}

export async function getSession(): Promise<AdminSession | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const [row] = await db
    .select({
      id: sessions.id,
      expiresAt: sessions.expiresAt,
      adminId: admins.id,
      username: admins.username,
    })
    .from(sessions)
    .innerJoin(admins, eq(sessions.adminId, admins.id))
    .where(eq(sessions.id, hashToken(token)))
    .limit(1);
  if (!row) return null;
  if (row.expiresAt.getTime() <= Date.now()) {
    await db.delete(sessions).where(eq(sessions.id, row.id));
    return null;
  }
  return { adminId: row.adminId, username: row.username };
}

export async function requireSession(): Promise<AdminSession> {
  const session = await getSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}
