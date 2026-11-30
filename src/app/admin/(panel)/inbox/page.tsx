import Link from "next/link";
import { and, desc, eq } from "drizzle-orm";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { submissions } from "@/lib/db/schema";
import { formatHkDateTime } from "@/lib/time";
import { updateSubmissionStatus } from "@/lib/admin/actions";

const typeLabel = { lead: "留资", visit: "预约参观" } as const;
const statusLabel = { new: "未处理", processed: "已处理" } as const;

type Props = { searchParams: Promise<{ type?: string; status?: string }> };

export default async function InboxPage({ searchParams }: Props) {
  const session = await requireSession();
  const query = await searchParams;
  const type = query.type === "lead" || query.type === "visit" ? query.type : undefined;
  const status = query.status === "new" || query.status === "processed" ? query.status : undefined;
  const filters = [];
  if (type) filters.push(eq(submissions.type, type));
  if (status) filters.push(eq(submissions.status, status));
  const rows = await db
    .select()
    .from(submissions)
    .where(filters.length ? and(...filters) : undefined)
    .orderBy(desc(submissions.createdAt));

  const exportHref = `/admin/inbox/export?${new URLSearchParams({
    ...(type ? { type } : {}),
    ...(status ? { status } : {}),
  }).toString()}`;

  return (
    <AdminShell
      path="/admin/inbox"
      username={session.username}
      title="留资与预约"
      lead="同一收件箱。提交时间按香港时间 UTC+8 显示。本期不自动发信，也不自动删除个人资料。"
    >
      <form className="admin-toolbar" method="get">
        <div className="admin-field">
          <label htmlFor="type">类型</label>
          <select id="type" name="type" defaultValue={type ?? ""}>
            <option value="">全部</option>
            <option value="lead">留资</option>
            <option value="visit">预约参观</option>
          </select>
        </div>
        <div className="admin-field">
          <label htmlFor="status">状态</label>
          <select id="status" name="status" defaultValue={status ?? ""}>
            <option value="">全部</option>
            <option value="new">未处理</option>
            <option value="processed">已处理</option>
          </select>
        </div>
        <button className="admin-btn admin-btn-ghost" type="submit">
          筛选
        </button>
        <a className="admin-btn" href={exportHref}>
          导出 CSV
        </a>
      </form>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>提交时间（香港 UTC+8）</th>
              <th>类型</th>
              <th>状态</th>
              <th>语系</th>
              <th>姓名</th>
              <th>来源页</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{formatHkDateTime(row.createdAt)}</td>
                <td>{typeLabel[row.type]}</td>
                <td>
                  <span className={`admin-pill ${row.status === "new" ? "warn" : "ok"}`}>
                    {statusLabel[row.status]}
                  </span>
                </td>
                <td>{row.locale}</td>
                <td>{row.name}</td>
                <td>{row.sourcePage}</td>
                <td>
                  <Link href={`/admin/inbox/${row.id}`}>详情</Link>
                  <form action={updateSubmissionStatus} style={{ display: "inline", marginLeft: 8 }}>
                    <input type="hidden" name="id" value={row.id} />
                    <input
                      type="hidden"
                      name="status"
                      value={row.status === "new" ? "processed" : "new"}
                    />
                    <button className="admin-btn admin-btn-ghost" type="submit">
                      {row.status === "new" ? "标为已处理" : "标为未处理"}
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 ? <p className="admin-muted">暂无提交记录。</p> : null}
      </div>
    </AdminShell>
  );
}
