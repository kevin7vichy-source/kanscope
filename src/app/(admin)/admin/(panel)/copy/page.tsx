import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { pageCopies } from "@/lib/db/schema";
import { PAGE_KEYS } from "@/lib/cms/types";
import { locales } from "@/lib/i18n";
import { saveCopyAction } from "@/lib/admin/actions";
import { eq } from "drizzle-orm";

const labels: Record<(typeof PAGE_KEYS)[number], string> = {
  home: "首页",
  services: "公司服务",
  "company-formation": "公司注册",
  "company-secretary": "公司秘书",
  pricing: "套餐对照",
  workspaces: "办公空间",
  "virtual-office": "虚拟办公室",
  coworking: "共享工位",
  "serviced-office": "服务式办公室",
  about: "关于我们",
  contact: "联络",
  visit: "预约参观",
  locations: "中心列表",
  faq: "常见问题",
  insights: "指南",
  privacy: "私隐政策（版式页标题/导语）",
  terms: "使用条款（版式页标题/导语）",
};

const localeLabel = { "zh-HK": "繁体", sc: "简体", en: "English" } as const;

type Props = { searchParams: Promise<{ set?: string }> };

export default async function CopyPage({ searchParams }: Props) {
  const session = await requireSession();
  const set = (await searchParams).set === "official" ? "official" : "test";
  const rows = await db.select().from(pageCopies).where(eq(pageCopies.contentSet, set));
  const lookup = new Map(rows.map((row) => [`${row.pageKey}:${row.locale}`, row]));

  return (
    <AdminShell
      path="/admin/copy"
      username={session.username}
      title="文案"
      lead="三语并列编辑各页主标题与导语。请同时改三种语言。私隐与条款仍为版式占位，第一期不撰写正式法律文本。"
    >
      <div className="admin-toolbar">
        <Link className={`admin-btn ${set === "test" ? "" : "admin-btn-ghost"}`} href="/admin/copy?set=test">
          测试套
        </Link>
        <Link className={`admin-btn ${set === "official" ? "" : "admin-btn-ghost"}`} href="/admin/copy?set=official">
          正式套
        </Link>
      </div>
      <form action={saveCopyAction}>
        <input type="hidden" name="contentSet" value={set} />
        {PAGE_KEYS.map((key) => (
          <div className="admin-card" key={key}>
            <h2>{labels[key]}</h2>
            <div className="admin-grid-3">
              {locales.map((locale) => {
                const row = lookup.get(`${key}:${locale}`);
                return (
                  <div key={locale}>
                    <p className="admin-muted">{localeLabel[locale]}</p>
                    <div className="admin-field">
                      <label htmlFor={`title_${key}_${locale}`}>标题</label>
                      <textarea
                        id={`title_${key}_${locale}`}
                        name={`title_${key}_${locale}`}
                        defaultValue={row?.title ?? ""}
                        rows={key === "home" ? 3 : 2}
                      />
                    </div>
                    <div className="admin-field">
                      <label htmlFor={`lead_${key}_${locale}`}>导语</label>
                      <textarea
                        id={`lead_${key}_${locale}`}
                        name={`lead_${key}_${locale}`}
                        defaultValue={row?.lead ?? ""}
                        rows={5}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        <button className="admin-btn" type="submit">
          保存{set === "test" ? "测试套" : "正式套"}文案
        </button>
      </form>
    </AdminShell>
  );
}

