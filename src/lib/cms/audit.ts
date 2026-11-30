import { db } from "@/lib/db";
import { auditLogs } from "@/lib/db/schema";

export async function writeAudit(input: {
  username: string;
  action: string;
  target?: string;
  detail?: string;
}) {
  await db.insert(auditLogs).values({
    username: input.username,
    action: input.action,
    target: input.target ?? "",
    detail: input.detail ?? "",
  });
}
