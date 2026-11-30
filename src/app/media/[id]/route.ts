import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { join } from "node:path";
import { Readable } from "node:stream";
import { eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/db";
import { media } from "@/lib/db/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function uploadDir() {
  return process.env.UPLOAD_DIR?.trim() || join(process.cwd(), "data/uploads");
}

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const id = Number((await context.params).id);
  if (!Number.isFinite(id)) {
    return new NextResponse("Not found", { status: 404 });
  }
  const [row] = await db.select().from(media).where(eq(media.id, id)).limit(1);
  if (!row) return new NextResponse("Not found", { status: 404 });
  const filePath = join(uploadDir(), row.filename);
  try {
    await stat(filePath);
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
  const stream = createReadStream(filePath);
  return new NextResponse(Readable.toWeb(stream) as unknown as BodyInit, {
    headers: {
      "Content-Type": row.mime,
      "Content-Length": String(row.sizeBytes),
      "Cache-Control": "public, max-age=86400",
    },
  });
}
