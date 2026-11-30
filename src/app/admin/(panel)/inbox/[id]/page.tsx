import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { submissions } from "@/lib/db/schema";
import { formatHkDate, formatHkDateTime } from "@/lib/time";
import { updateSubmissionStatus } from "@/lib/admin/actions";

const typeLabel = { lead: "留资", visit: "预约参观" } as const;
const statusLabel = { new: "未处理", processed: "已处理" } as const;

type Props = { params: Promise<{ id: string }> };

export default async function InboxDetailPage({ params }: Props) {
  const session = await requireSession();
  const id = Number((await params).id);
  if (!Number.isFinite(id)) notFound();
  const [row] = await db.select().from(submissions).where(eq(submissions.id, id)).limit(1);
  if (!row) notFound();

  const fields: [string, string][] = [
    ["提交时间（香港时间 UTC+8）", formatHkDateTime(row.createdAt)],
    ["类型", typeLabel[row.type]],
    ["状态", statusLabel[row.status]],
    ["语系", row.locale],
    ["来源页", row.sourcePage || "—"],
    ["服务类型", row.services.join("、") || "—"],
    ["姓名", row.name],
    ["电邮", row.email],
    ["电话", row.phone],
    ["意向", row.interest || "—"],
    ["留言", row.message || "—"],
    ["预约日期", formatHkDate(row.visitDate) || "—"],
    ["预约时段", row.timeSlot || "—"],
  ];

  return (
    <AdminShell path="/admin/inbox" username={session.username} title={`提交 #${row.id}`}>
      <p>
        <Link href="/admin/inbox">返回收件箱</Link>
      </p>
      <div className="admin-card">
        <table className="admin-table">
          <tbody>
            {fields.map(([label, value]) => (
              <tr key={label}>
                <th style={{ width: 200 }}>{label}</th>
                <td style={{ whiteSpace: "pre-wrap" }}>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <form action={updateSubmissionStatus} style={{ marginTop: 16 }}>
          <input type="hidden" name="id" value={row.id} />
          <input type="hidden" name="status" value={row.status === "new" ? "processed" : "new"} />
          <button className="admin-btn" type="submit">
            {row.status === "new" ? "标为已处理" : "标为未处理"}
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
