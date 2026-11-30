#!/usr/bin/env node
/**
 * Read a password from stdin (no echo when attached to a terminal)
 * and write a scrypt hash to stdout. The password is never printed.
 *
 *   pnpm admin:hash
 *   pnpm admin:hash > .secrets/admin-password-hash
 *
 * Then set ADMIN_PASSWORD_HASH (the hash) or ADMIN_PASSWORD_HASH_FILE
 * in gitignored .env.local. Do not commit the hash or the password.
 */
import { createInterface } from "node:readline";
import { randomBytes, scrypt as scryptCb } from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCb);

async function readPassword() {
  if (process.stdin.isTTY) {
    process.stderr.write("Enter the admin password (input hidden, not echoed):\n");
    return new Promise((resolve, reject) => {
      const stdin = process.stdin;
      const wasRaw = stdin.isRaw;
      const chunks = [];
      stdin.setRawMode?.(true);
      stdin.resume();
      stdin.setEncoding("utf8");
      const onData = (data) => {
        if (data === "\n" || data === "\r" || data === "\u0004") {
          cleanup();
          process.stderr.write("\n");
          resolve(chunks.join("").replace(/\r?\n$/, ""));
          return;
        }
        if (data === "\u0003") {
          cleanup();
          reject(new Error("cancelled"));
          return;
        }
        if (data === "\u007f" || data === "\b") {
          chunks.pop();
          return;
        }
        chunks.push(data);
      };
      const cleanup = () => {
        stdin.off("data", onData);
        stdin.setRawMode?.(wasRaw ?? false);
        stdin.pause();
      };
      stdin.on("data", onData);
    });
  }
  const rl = createInterface({ input: process.stdin });
  let value = "";
  for await (const line of rl) {
    value += line;
  }
  return value.trim();
}

const password = await readPassword();
if (!password) {
  process.stderr.write("No password was provided.\n");
  process.exit(1);
}

const N = 16384;
const r = 8;
const p = 1;
const salt = randomBytes(16);
const hash = await scrypt(password, salt, 32, { N, r, p });
process.stdout.write(
  `scrypt$${N}$${r}$${p}$${salt.toString("base64url")}$${hash.toString("base64url")}\n`,
);
