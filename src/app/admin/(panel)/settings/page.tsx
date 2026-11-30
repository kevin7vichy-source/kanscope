import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth/session";
import { getAdminSettings } from "@/lib/cms/public";
import { getReadiness } from "@/lib/cms/readiness";
import { db } from "@/lib/db";
import { prices } from "@/lib/db/schema";
import { PRICE_KEYS } from "@/lib/cms/types";
import { SettingsForm } from "./settings-form";
import { savePricesAction } from "@/lib/admin/actions";

const priceLabels: Record<(typeof PRICE_KEYS)[number], string> = {
  formation: "公司注册",
  secretary: "公司秘书",
  bundled: "组合套餐",
  virtual: "虚拟办公室",
  cowork: "共享工位",
  serviced: "服务式办公室",
  meeting: "会议室（每小时）",
};

export default async function SettingsPage() {
  const session = await requireSession();
  const settings = await getAdminSettings();
  const readiness = await getReadiness();
  const priceRows = await db.select().from(prices);
  const bySet = {
    test: new Map(priceRows.filter((row) => row.contentSet === "test").map((row) => [row.key, row])),
    official: new Map(priceRows.filter((row) => row.contentSet === "official").map((row) => [row.key, row])),
  };

  if (!settings) {
    return (
      <AdminShell path="/admin/settings" username={session.username} title="站点配置">
        <p className="admin-error">尚未初始化站点配置，请先运行 pnpm db:up。</p>
      </AdminShell>
    );
  }

  return (
    <AdminShell
      path="/admin/settings"
      username={session.username}
      title="站点配置"
      lead="分别维护测试套与正式套。正式字段在提供前保持为空。WhatsApp 留空时不会生成 wa.me 链接。牌照号 TC010670 留在代码中，本期不改。"
    >
      <SettingsForm settings={settings} readiness={readiness} />

      <form action={savePricesAction} style={{ marginTop: 36 }}>
        <div className="admin-card">
          <h2>价目（测试套 / 正式套）</h2>
          <p className="admin-muted">测试套金额用于示例价目。正式套请在有正式材料后再填，或在上方改为全站询价。</p>
          <table className="admin-table">
            <thead>
              <tr>
                <th>项目</th>
                <th>测试金额</th>
                <th>测试单位（繁/简/英）</th>
                <th>正式金额</th>
                <th>正式单位（繁/简/英）</th>
              </tr>
            </thead>
            <tbody>
              {PRICE_KEYS.map((key) => {
                const test = bySet.test.get(key);
                const official = bySet.official.get(key);
                return (
                  <tr key={key}>
                    <td>{priceLabels[key]}</td>
                    <td>
                      <input name={`amount_test_${key}`} defaultValue={test?.amount ?? ""} />
                    </td>
                    <td>
                      <input name={`unitZhHk_test_${key}`} defaultValue={test?.unitZhHk ?? ""} placeholder="繁" />
                      <input name={`unitSc_test_${key}`} defaultValue={test?.unitSc ?? ""} placeholder="简" />
                      <input name={`unitEn_test_${key}`} defaultValue={test?.unitEn ?? ""} placeholder="EN" />
                    </td>
                    <td>
                      <input name={`amount_official_${key}`} defaultValue={official?.amount ?? ""} />
                    </td>
                    <td>
                      <input name={`unitZhHk_official_${key}`} defaultValue={official?.unitZhHk ?? ""} placeholder="繁" />
                      <input name={`unitSc_official_${key}`} defaultValue={official?.unitSc ?? ""} placeholder="简" />
                      <input name={`unitEn_official_${key}`} defaultValue={official?.unitEn ?? ""} placeholder="EN" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <button className="admin-btn" type="submit" style={{ marginTop: 16 }}>
            保存价目
          </button>
        </div>
      </form>
    </AdminShell>
  );
}
