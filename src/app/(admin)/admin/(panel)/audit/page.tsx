import { desc } from "drizzle-orm";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { auditLogs } from "@/lib/db/schema";
import { formatHkDateTime } from "@/lib/time";

export default async function AuditPage() {
  const session = await requireSession();
  const rows = await db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(200);

  return (
    <AdminShell
      path="/admin/audit"
      username={session.username}
      title="操作日志"
      lead="记录谁在何时改了配置、开关、文案或媒体。时间按香港时间 UTC+8 显示。"
    >
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>时间（香港 UTC+8）</th>
              <th>管理员</th>
              <th>操作</th>
              <th>对象</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{formatHkDateTime(row.createdAt)}</td>
                <td>{row.username}</td>
                <td>{row.action}</td>
                <td>{row.target}</td>
                <td>{row.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 ? <p className="admin-muted">暂无日志。</p> : null}
      </div>
    </AdminShell>
  );
}
