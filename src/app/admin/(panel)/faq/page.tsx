import Link from "next/link";
import { asc } from "drizzle-orm";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { faqs } from "@/lib/db/schema";
import { deleteFaqAction, toggleFaqPublished } from "@/lib/admin/actions";

export default async function FaqListPage() {
  const session = await requireSession();
  const rows = await db.select().from(faqs).orderBy(asc(faqs.topic), asc(faqs.sort), asc(faqs.id));

  return (
    <AdminShell path="/admin/faq" username={session.username} title="常见问题" lead="可编辑、下架，或在有正式材料后写入正式套。">
      <p>
        <Link className="admin-btn" href="/admin/faq/new">
          新增问题
        </Link>
      </p>
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>分类</th>
              <th>问题（简体）</th>
              <th>内容套</th>
              <th>状态</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.topic}</td>
                <td>{row.qSc || row.qZhHk || row.qEn}</td>
                <td>{row.contentSet === "test" ? "测试" : "正式"}</td>
                <td>
                  <span className={`admin-pill ${row.published ? "ok" : ""}`}>{row.published ? "已发布" : "已下架"}</span>
                </td>
                <td>
                  <Link href={`/admin/faq/${row.id}`}>编辑</Link>
                  <form action={toggleFaqPublished} style={{ display: "inline", marginLeft: 8 }}>
                    <input type="hidden" name="id" value={row.id} />
                    <input type="hidden" name="published" value={row.published ? "false" : "true"} />
                    <button className="admin-btn admin-btn-ghost" type="submit">
                      {row.published ? "下架" : "发布"}
                    </button>
                  </form>
                  <form action={deleteFaqAction} style={{ display: "inline", marginLeft: 8 }}>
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
