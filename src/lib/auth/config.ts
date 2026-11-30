import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export const SESSION_COOKIE = "ks_admin_session";
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function getAdminUsername(): string {
  const value = process.env.ADMIN_USERNAME?.trim();
  return value && value.length > 0 ? value : "admin";
}

function readOptionalFile(pathValue: string | undefined): string {
  if (!pathValue) return "";
  const path = resolve(process.cwd(), pathValue);
  try {
    return readFileSync(path, "utf8").trim();
  } catch {
    return "";
  }
}

/** Returns a scrypt hash, or a plaintext password from a gitignored file. Never logs the value. */
export function loadAdminSecret(): { kind: "hash" | "password" | "missing"; value: string } {
  const hashEnv = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (hashEnv) return { kind: "hash", value: hashEnv };

  const hashFile = readOptionalFile(process.env.ADMIN_PASSWORD_HASH_FILE);
  if (hashFile) return { kind: "hash", value: hashFile };

  const passwordFile = readOptionalFile(process.env.ADMIN_PASSWORD_FILE);
  if (passwordFile) return { kind: "password", value: passwordFile };

  return { kind: "missing", value: "" };
}

export function isAdminAuthConfigured(): boolean {
  return loadAdminSecret().kind !== "missing";
}
