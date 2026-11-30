import Link from "next/link";
import { desc, sql } from "drizzle-orm";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth/session";
import { getReadiness } from "@/lib/cms/readiness";
import { getAdminSettings } from "@/lib/cms/public";
import { db } from "@/lib/db";
import { submissions } from "@/lib/db/schema";
import { formatHkDateTime } from "@/lib/time";

export default async function AdminHomePage() {
  const session = await requireSession();
  const settings = await getAdminSettings();
  const readiness = await getReadiness();
  const [counts] = await db
    .select({
      total: sql<number>`count(*)::int`,
      fresh: sql<number>`count(*) filter (where ${submissions.status} = 'new')::int`,
      visits: sql<number>`count(*) filter (where ${submissions.type} = 'visit')::int`,
      leads: sql<number>`count(*) filter (where ${submissions.type} = 'lead')::int`,
    })
    .from(submissions);
  const [latest] = await db
    .select({ createdAt: submissions.createdAt })
    .from(submissions)
    .orderBy(desc(submissions.createdAt))
    .limit(1);

  const testMode = settings?.testMode ?? true;

  return (
    <AdminShell
      path="/admin"
      username={session.username}
      title="总览"
      lead="本机测试站的运营入口。尚未上线，也不会自动发信。"
    >
      <div className="admin-metrics">
        <div className="admin-metric">
          <div className="label">未处理提交</div>
          <div className="value">{counts?.fresh ?? 0}</div>
        </div>
        <div className="admin-metric">
          <div className="label">留资 / 预约</div>
          <div className="value">
            {counts?.leads ?? 0} / {counts?.visits ?? 0}
          </div>
        </div>
        <div className="admin-metric">
          <div className="label">最近提交（香港时间 UTC+8）</div>
          <div className="value" style={{ fontSize: "1.05rem" }}>
            {latest ? formatHkDateTime(latest.createdAt) : "暂无"}
          </div>
        </div>
        <div className="admin-metric">
          <div className="label">公众站模式</div>
          <div className="value" style={{ fontSize: "1.15rem" }}>
            {testMode ? "测试资料" : "正式内容"}
          </div>
        </div>
      </div>

      <div className="admin-card">
        <h2>测试开关状态</h2>
        {testMode ? (
          <p>
            公众站目前强制标明测试资料。
            {readiness.ready
              ? "正式必填项已备齐，可在站点配置中确认后关闭测试标记。"
              : "正式必填项尚未备齐，关闭测试标记仍被锁定。"}
          </p>
        ) : (
          <p>公众站已使用正式内容，测试横幅与示例价目标记已关闭。</p>
        )}
        {!readiness.ready ? (
          <ul className="admin-check-list">
            {readiness.missing.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="admin-ok">正式联系方式、价目（或询价）与中心条件已满足。</p>
        )}
        <p>
          <Link className="admin-btn admin-btn-ghost" href="/admin/settings">
            打开站点配置
          </Link>
        </p>
      </div>
    </AdminShell>
  );
}
