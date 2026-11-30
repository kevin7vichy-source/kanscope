import Link from "next/link";
import { asc } from "drizzle-orm";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { insights } from "@/lib/db/schema";
import { deleteInsightAction, toggleInsightPublished } from "@/lib/admin/actions";

export default async function InsightsListPage() {
  const session = await requireSession();
  const rows = await db.select().from(insights).orderBy(asc(insights.sort), asc(insights.id));

  return (
    <AdminShell path="/admin/insights" username={session.username} title="指南" lead="测试文章可编辑或下架。正式刊物请在有材料后写入正式套。">
      <p>
        <Link className="admin-btn" href="/admin/insights/new">
          新增指南
        </Link>
      </p>
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>标题（简体）</th>
              <th>路径</th>
              <th>内容套</th>
              <th>日期</th>
              <th>状态</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.titleSc || row.titleZhHk || row.titleEn}</td>
                <td>{row.slug}</td>
                <td>{row.contentSet === "test" ? "测试" : "正式"}</td>
                <td>{row.publishedOn ?? ""}</td>
                <td>
                  <span className={`admin-pill ${row.published ? "ok" : ""}`}>{row.published ? "已发布" : "已下架"}</span>
                </td>
                <td>
                  <Link href={`/admin/insights/${row.id}`}>编辑</Link>
                  <form action={toggleInsightPublished} style={{ display: "inline", marginLeft: 8 }}>
                    <input type="hidden" name="id" value={row.id} />
                    <input type="hidden" name="published" value={row.published ? "false" : "true"} />
                    <button className="admin-btn admin-btn-ghost" type="submit">
                      {row.published ? "下架" : "发布"}
                    </button>
                  </form>
                  <form action={deleteInsightAction} style={{ display: "inline", marginLeft: 8 }}>
                    <input type="hidden" name="id" value={row.id} />
                    <button className="admin-btn admin-btn-danger" type="submit">
                      删除
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
