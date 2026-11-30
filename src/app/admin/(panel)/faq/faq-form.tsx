"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveFaqAction } from "@/lib/admin/actions";
import { FAQ_TOPICS } from "@/lib/cms/types";

type Initial = {
  id?: number;
  topic?: string;
  contentSet?: "test" | "official";
  published?: boolean;
  sort?: number;
  qZhHk?: string;
  qSc?: string;
  qEn?: string;
  aZhHk?: string;
  aSc?: string;
  aEn?: string;
};

export function FaqForm({ initial = {} }: { initial?: Initial }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function action(formData: FormData) {
    setError(null);
    const result = await saveFaqAction(formData);
    if (result?.error) setError(result.error);
    else {
      router.push("/admin/faq");
      router.refresh();
    }
  }

  return (
    <form action={action} className="admin-card">
      {error ? <p className="admin-error">{error}</p> : null}
      {initial.id ? <input type="hidden" name="id" value={initial.id} /> : null}
      <div className="admin-grid-3">
        <div className="admin-field">
          <label htmlFor="topic">分类</label>
          <select id="topic" name="topic" defaultValue={initial.topic ?? "general"}>
            {FAQ_TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>
        <div className="admin-field">
          <label htmlFor="contentSet">内容套</label>
          <select id="contentSet" name="contentSet" defaultValue={initial.contentSet ?? "test"}>
            <option value="test">测试</option>
            <option value="official">正式</option>
          </select>
        </div>
        <div className="admin-field">
          <label htmlFor="sort">排序</label>
          <input id="sort" name="sort" type="number" defaultValue={initial.sort ?? 0} />
        </div>
      </div>
      <label className="admin-muted">
        <input type="checkbox" name="published" defaultChecked={initial.published ?? true} /> 已发布
      </label>
      <div className="admin-grid-3" style={{ marginTop: 16 }}>
        <Area id="qZhHk" label="问题（繁）" defaultValue={initial.qZhHk} />
        <Area id="qSc" label="问题（简）" defaultValue={initial.qSc} />
        <Area id="qEn" label="问题（英）" defaultValue={initial.qEn} />
        <Area id="aZhHk" label="答复（繁）" defaultValue={initial.aZhHk} rows={6} />
        <Area id="aSc" label="答复（简）" defaultValue={initial.aSc} rows={6} />
        <Area id="aEn" label="答复（英）" defaultValue={initial.aEn} rows={6} />
      </div>
      <button className="admin-btn" type="submit">
        保存
      </button>
    </form>
  );
}

function Area({ id, label, defaultValue, rows = 2 }: { id: string; label: string; defaultValue?: string; rows?: number }) {
  return (
    <div className="admin-field">
      <label htmlFor={id}>{label}</label>
      <textarea id={id} name={id} defaultValue={defaultValue ?? ""} rows={rows} />
    </div>
  );
}
