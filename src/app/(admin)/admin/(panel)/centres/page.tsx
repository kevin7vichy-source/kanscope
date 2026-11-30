import Link from "next/link";
import { asc } from "drizzle-orm";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { centres } from "@/lib/db/schema";
import { deleteCentreAction, toggleCentrePublished } from "@/lib/admin/actions";

export default async function CentresPage() {
  const session = await requireSession();
  const rows = await db.select().from(centres).orderBy(asc(centres.contentSet), asc(centres.sort), asc(centres.id));

  return (
    <AdminShell
      path="/admin/centres"
      username={session.username}
      title="中心"
      lead="测试中心在关闭测试标记前必须全部下架，或改为正式套记录。不要把测试地址写成实际营业地点。"
    >
      <p>
        <Link className="admin-btn" href="/admin/centres/new">
          新增中心
        </Link>
      </p>
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>名称（简体）</th>
              <th>路径</th>
              <th>内容套</th>
              <th>状态</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.nameSc || row.nameZhHk || row.nameEn}</td>
                <td>{row.slug}</td>
                <td>{row.contentSet === "test" ? "测试" : "正式"}</td>
                <td>
                  <span className={`admin-pill ${row.published ? "ok" : ""}`}>
                    {row.published ? "已发布" : "已下架"}
                  </span>
                </td>
                <td>
                  <Link href={`/admin/centres/${row.id}`}>编辑</Link>
                  <form action={toggleCentrePublished} style={{ display: "inline", marginLeft: 8 }}>
                    <input type="hidden" name="id" value={row.id} />
                    <input type="hidden" name="published" value={row.published ? "false" : "true"} />
                    <button className="admin-btn admin-btn-ghost" type="submit">
                      {row.published ? "下架" : "发布"}
                    </button>
                  </form>
                  <form action={deleteCentreAction} style={{ display: "inline", marginLeft: 8 }}>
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
        {rows.length === 0 ? <p className="admin-muted">尚无中心记录。</p> : null}
      </div>
    </AdminShell>
  );
}
