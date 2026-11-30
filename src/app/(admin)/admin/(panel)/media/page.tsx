import { desc } from "drizzle-orm";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { media } from "@/lib/db/schema";
import { deleteMediaAction, updateMediaAction } from "@/lib/admin/actions";
import { formatHkDateTime } from "@/lib/time";
import { MediaUploadForm } from "./upload-form";

export default async function MediaPage() {
  const session = await requireSession();
  const rows = await db.select().from(media).orderBy(desc(media.createdAt));

  return (
    <AdminShell
      path="/admin/media"
      username={session.username}
      title="媒体库"
      lead="图片保存在本机测试环境磁盘。限制 JPEG、PNG、WebP 或 GIF，单张不超过 5MB。没有对象存储。"
    >
      <div className="admin-card">
        <h2>上传</h2>
        <MediaUploadForm />
      </div>
      <div className="admin-media-grid">
        {rows.map((row) => (
          <article className="admin-card admin-media-card" key={row.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/media/${row.id}`} alt={row.alt || row.originalName} />
            <p className="admin-muted">
              #{row.id} · {formatHkDateTime(row.createdAt)}
              <br />
              {row.originalName} · {Math.round(row.sizeBytes / 1024)} KB
            </p>
            <p>
              公众路径：<code>/media/{row.id}</code>
            </p>
            <form action={updateMediaAction}>
              <input type="hidden" name="id" value={row.id} />
              <div className="admin-field">
                <label htmlFor={`alt-${row.id}`}>说明文字（alt）</label>
                <input id={`alt-${row.id}`} name="alt" defaultValue={row.alt} />
              </div>
              <div className="admin-field">
                <label htmlFor={`caption-${row.id}`}>图说</label>
                <input id={`caption-${row.id}`} name="caption" defaultValue={row.caption} />
              </div>
              <div className="admin-field">
                <label htmlFor={`purpose-${row.id}`}>用途</label>
                <input id={`purpose-${row.id}`} name="purpose" defaultValue={row.purpose} />
              </div>
              <button className="admin-btn admin-btn-ghost" type="submit">
                保存说明
              </button>
            </form>
            <form action={deleteMediaAction} style={{ marginTop: 8 }}>
              <input type="hidden" name="id" value={row.id} />
              <button className="admin-btn admin-btn-danger" type="submit">
                删除
              </button>
            </form>
          </article>
        ))}
      </div>
      {rows.length === 0 ? <p className="admin-muted">尚未上传图片。</p> : null}
    </AdminShell>
  );
}
