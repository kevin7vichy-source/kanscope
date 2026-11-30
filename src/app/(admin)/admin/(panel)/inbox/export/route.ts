import { and, desc, eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";
import { getSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { submissions } from "@/lib/db/schema";
import { formatHkDate, formatHkDateTime } from "@/lib/time";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function csvCell(value: string): string {
  if (/[",\n\r]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const type = request.nextUrl.searchParams.get("type");
  const status = request.nextUrl.searchParams.get("status");
  const filters = [];
  if (type === "lead" || type === "visit") filters.push(eq(submissions.type, type));
  if (status === "new" || status === "processed") filters.push(eq(submissions.status, status));

  const rows = await db
    .select()
    .from(submissions)
    .where(filters.length ? and(...filters) : undefined)
    .orderBy(desc(submissions.createdAt));

  const header = [
    "提交时间（香港时间 UTC+8）",
    "类型",
    "状态",
    "语系",
    "来源页",
    "服务类型",
    "姓名",
    "电邮",
    "电话",
    "意向",
    "留言",
    "预约日期",
    "预约时段",
  ];
  const typeLabel: Record<string, string> = { lead: "留资", visit: "预约参观" };
  const statusLabel: Record<string, string> = { new: "未处理", processed: "已处理" };
  const lines = [
    header.map(csvCell).join(","),
    ...rows.map((row) =>
      [
        formatHkDateTime(row.createdAt),
        typeLabel[row.type] ?? row.type,
        statusLabel[row.status] ?? row.status,
        row.locale,
        row.sourcePage,
        row.services.join("|"),
        row.name,
        row.email,
        row.phone,
        row.interest,
        row.message,
        formatHkDate(row.visitDate),
        row.timeSlot,
      ]
        .map((value) => csvCell(String(value ?? "")))
        .join(","),
    ),
  ];
  const body = `\uFEFF${lines.join("\r\n")}\r\n`;
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="kanscope-inbox.csv"',
      "Cache-Control": "no-store",
    },
  });
}
